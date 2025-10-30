import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Box, Typography, CircularProgress, Paper, Divider, Button } from "@mui/material";
import { getOrder, verifyPayment } from "../../services/customer/CustomerOrderService.ts";
import type { OrderPaidDto } from "../../model/customer/orderDto/OrderPaidDto";

export default function PaymentSuccessPage() {
    const location = useLocation();
    const query = new URLSearchParams(location.search);
    const orderId = query.get("orderId");
    const navigate = useNavigate();

    const [order, setOrder] = useState<OrderPaidDto | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!orderId) {
            setError("Invalid payment redirect.");
            setLoading(false);
            return;
        }

        const fetchPaymentStatus = async () => {
            try {
                // 1️⃣ Get order, which includes sessionId
                const orderData = await getOrder(orderId);

                if (!orderData.paymentSessionId) {
                    setError("Payment session ID not found.");
                    setLoading(false);
                    return;
                }

                // 2️⃣ Verify payment using sessionId from orderData
                const verified = await verifyPayment(orderId, orderData.paymentSessionId);

                setOrder(verified);
            } catch (err) {
                console.error(err);
                setError("Failed to verify payment. Please contact support.");
            } finally {
                setLoading(false);
            }
        };

        fetchPaymentStatus();
    }, [orderId]);


    if (loading)
        return (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
                <CircularProgress />
            </Box>
        );

    if (error)
        return (
            <Typography color="error" sx={{ mt: 6, textAlign: "center" }}>
                {error}
            </Typography>
        );

    if (!order) return null;

    return (
        <Box sx={{ maxWidth: 600, mx: "auto", mt: 4, mb: 6 }}>
            <Paper sx={{ p: 3 }}>
                <Typography variant="h5" gutterBottom>
                    Payment Successful
                </Typography>

                <Typography variant="subtitle1" gutterBottom>
                    Thank you {order.customerName}! Your order has been confirmed.
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Typography variant="h6">Order Details</Typography>
                {order.lines.map((line) => (
                    <Box key={line.dishId} sx={{ display: "flex", justifyContent: "space-between", my: 1 }}>
                        <Typography>{line.dishName} × {line.quantity}</Typography>
                        <Typography>€{line.linePrice.toFixed(2)}</Typography>
                    </Box>
                ))}

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle1">Total: €{order.totalPrice.toFixed(2)}</Typography>
                <Typography variant="body2">
                    Delivery to: {order.deliveryAddress.street} {order.deliveryAddress.number}, {order.deliveryAddress.city}, {order.deliveryAddress.postalCode}, {order.deliveryAddress.country}
                </Typography>

                <Typography variant="body2">Email: {order.customerEmail}</Typography>
                <Typography variant="body2">Order placed at: {new Date(order.placedAt).toLocaleString()}</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>Status: {order.orderStatus}</Typography>

                <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={() => navigate(`/track-order?orderId=${order.orderId}`)}
                >
                    Track My Order
                </Button>
            </Paper>
        </Box>
    );
}
