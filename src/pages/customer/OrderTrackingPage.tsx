import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Box, Typography, Paper, Divider, LinearProgress, Button } from "@mui/material";
import { getOrder } from "../../services/customer/CustomerOrderService.ts";
import type { OrderDto } from "../../model/customer/orderDto/OrderDto";

const BASE_ORDER_STATUS = ['PLACED', 'ACCEPTED', 'READY', 'PICKED_UP', 'DELIVERED'];

const StatusProgress = ({
                            currentIndex,
                            total,
                            isRejected = false,
                        }: { currentIndex: number; total: number; isRejected?: boolean }) => {
    const value = ((currentIndex + 1) / total) * 100;

    return (
        <LinearProgress
            variant="determinate"
            value={value}
            sx={{
                height: 12,
                borderRadius: 6,
                ...(isRejected && { backgroundColor: '#ffebee', '& .MuiLinearProgress-bar': { backgroundColor: '#d32f2f' } }),
            }}
        />
    );
};

export default function OrderTrackingPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const query = new URLSearchParams(location.search);
    const orderId = query.get("orderId");

    const [order, setOrder] = useState<OrderDto | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!orderId) {
            setError("No order specified.");
            setLoading(false);
            return;
        }

        const fetchOrder = async () => {
            try {
                const data = await getOrder(orderId);
                setOrder(data);
            } catch (err) {
                console.error(err);
                setError("Failed to fetch order details.");
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
        const interval = setInterval(fetchOrder, 10000);
        return () => clearInterval(interval);
    }, [orderId]);

    if (loading)
        return (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
                <Typography>Loading order...</Typography>
            </Box>
        );

    if (error)
        return (
            <Typography color="error" sx={{ mt: 6, textAlign: "center" }}>
                {error}
            </Typography>
        );

    if (!order) return null;

    const statusArray = [...BASE_ORDER_STATUS];
    let isRejected = false;

    if (order.orderStatus === "REJECTED") {
        const rejectedIndex = statusArray.indexOf("ACCEPTED");
        if (rejectedIndex !== -1) statusArray[rejectedIndex] = "REJECTED";
        isRejected = true;
    }

    const currentStatusIndex = statusArray.findIndex((s) => s === order.orderStatus);

    return (
        <Box sx={{ maxWidth: 700, mx: "auto", mt: 4, mb: 6 }}>
            <Paper sx={{ p: 3 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                    <Typography variant="h5">Track Your Order</Typography>
                    <Button
                        variant="outlined"
                        color="primary"
                        onClick={() => navigate("/browse")}
                        size="small"
                    >
                        Go Home
                    </Button>
                </Box>

                <Typography variant="subtitle1" gutterBottom>
                    Order ID: {order.orderId}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Typography variant="h6" gutterBottom>
                    Progress
                </Typography>

                <StatusProgress currentIndex={currentStatusIndex} total={statusArray.length} isRejected={isRejected} />

                <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1, mb: 3 }}>
                    {statusArray.map((status, idx) => (
                        <Typography
                            key={status}
                            variant="body2"
                            color={
                                order.orderStatus === "REJECTED" && status === "REJECTED"
                                    ? "error"
                                    : idx <= currentStatusIndex
                                        ? "primary"
                                        : "text.secondary"
                            }
                            sx={{
                                fontWeight: idx === currentStatusIndex ? 600 : 400,
                                textAlign: "center",
                                width: `${100 / statusArray.length}%`,
                            }}
                        >
                            {status.replaceAll("_", " ")}
                        </Typography>
                    ))}
                </Box>

                {order.orderStatus === "REJECTED" && order.rejectionReason && (
                    <Box sx={{ mb: 2 }}>
                        <Typography color="error" variant="body2">
                            Reason for rejection: {order.rejectionReason}
                        </Typography>
                    </Box>
                )}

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
                <Typography variant="body2" sx={{ mt: 1 }}>
                    Current Status: {order.orderStatus.replaceAll("_", " ")}
                </Typography>
            </Paper>
        </Box>
    );
}
