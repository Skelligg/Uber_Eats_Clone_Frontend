import { useForm } from "react-hook-form";
import {  Button, Box, Typography, Paper, Divider } from "@mui/material";
import { useBasket } from "../../context/BasketContext";
import { createOrder, createPaymentSession } from "../../services/customer/CustomerOrderService";
import type { CreateOrderRequest } from "../../model/customer/orderRequest/OrderRequest";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import CheckoutInput from "../../components/customer/CheckoutInput";
import BasketSummary from "../../components/customer/BasketSummary.tsx";
import type { OrderDto } from "../../model/customer/orderDto/OrderDto";


interface CheckoutForm {
    customerName: string;
    customerEmail: string;
    street: string;
    number: string;
    postalCode: string;
    city: string;
    country: string;
}

export default function CheckoutPage() {
    const { items, totalPrice, clear, restaurantId } = useBasket();
    const navigate = useNavigate();

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<CheckoutForm>({
        defaultValues: {
            customerName: "",
            customerEmail: "",
            street: "",
            number: "",
            postalCode: "",
            city: "",
            country: "",
        },
    });

    if (!restaurantId) {
        // optional: redirect if somehow basket is empty or invalid
        navigate("/");
        return null;
    }

    const onSubmit = async (form: CheckoutForm) => {
        if (items.length === 0) return;

        const lines = items.map((i) => ({
            dishId: i.dish.dishId,
            dishName: i.dish.name,
            quantity: i.quantity,
            unitPrice: i.dish.price,
            linePrice: i.dish.price * i.quantity,
        }));

        const request: CreateOrderRequest = {
            restaurantId,
            lines,
            totalPrice,
            customerName: form.customerName,
            customerEmail: form.customerEmail,
            deliveryAddress: {
                street: form.street,
                number: form.number,
                postalCode: form.postalCode,
                city: form.city,
                country: form.country,
            },
            placedAt: dayjs().toISOString(),
        };

        try {
            // Create order
            const order: OrderDto = await createOrder(request);

            // Clear local basket
            clear();

            // Call payment session endpoint
            const paymentSession = await createPaymentSession(order.orderId);

            // Redirect to Stripe checkout
            window.location.href = paymentSession.checkoutUrl;
        } catch (err) {
            console.error("Failed to create order or redirect to payment:", err);
            alert("Something went wrong while creating your order. Please try again.");
        }
    };

    return (
        <Box sx={{ maxWidth: 600, mx: "auto", mt: 4, mb: 6 }}>
            <Paper sx={{ p: 3 }}>
                <Typography variant="h5" gutterBottom>
                    Checkout
                </Typography>

                <BasketSummary items={items} totalPrice={totalPrice} />

                <Divider sx={{ my: 2 }} />

                <form onSubmit={handleSubmit(onSubmit)}>
                    <CheckoutInput
                        control={control}
                        name="customerName"
                        label="Full Name"
                        error={errors.customerName}
                        rules={{ required: "Name is required" }}
                    />

                    <CheckoutInput
                        control={control}
                        name="customerEmail"
                        label="Email"
                        error={errors.customerEmail}
                        rules={{
                            required: "Email is required",
                            pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email address" },
                        }}
                    />

                    <CheckoutInput
                        control={control}
                        name="street"
                        label="Street"
                        error={errors.street}
                        rules={{ required: "Street is required" }}
                    />

                    <CheckoutInput
                        control={control}
                        name="number"
                        label="Number"
                        error={errors.number}
                        rules={{ required: "Number is required" }}
                    />

                    <CheckoutInput
                        control={control}
                        name="postalCode"
                        label="Postal Code"
                        error={errors.postalCode}
                        rules={{ required: "Postal code is required" }}
                    />

                    <CheckoutInput
                        control={control}
                        name="city"
                        label="City"
                        error={errors.city}
                        rules={{ required: "City is required" }}
                    />

                    <CheckoutInput
                        control={control}
                        name="country"
                        label="Country"
                        error={errors.country}
                        rules={{ required: "Country is required" }}
                    />

                    <Typography variant="subtitle1" sx={{ mt: 2 }}>
                        Total: €{totalPrice.toFixed(2)}
                    </Typography>

                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mt: 2 }}
                        disabled={items.length === 0}
                    >
                        Place Order
                    </Button>
                </form>
            </Paper>
        </Box>
    );
}
