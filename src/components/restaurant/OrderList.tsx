import { useState } from "react";
import {
    Box,
    Typography,
    Button,
    CircularProgress,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Divider,
} from "@mui/material";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    fetchOrders,
    acceptOrder,
    rejectOrder,
    markOrderReadyForPickup,
} from "../../services/restaurant/OrderService";
import type { Order } from "../../model/restaurant/Order";
import OrderCard from "./OrderCard";

interface OrderListProps {
    restaurantId: string;
}

export default function OrderList({ restaurantId }: OrderListProps) {
    const queryClient = useQueryClient();
    const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
    const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
    const [rejectReason, setRejectReason] = useState("");

    const { data: orders, isLoading, error } = useQuery<Order[]>({
        queryKey: ["orders", restaurantId],
        queryFn: () => fetchOrders(restaurantId),
        enabled: !!restaurantId,
    });

    const acceptMutation = useMutation({
        mutationFn: (orderId: string) => acceptOrder(orderId),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["orders", restaurantId] }),
    });

    const readyMutation = useMutation({
        mutationFn: (orderId: string) => markOrderReadyForPickup(orderId),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["orders", restaurantId] }),
    });

    const rejectMutation = useMutation({
        mutationFn: ({ orderId, reason }: { orderId: string; reason: string }) =>
            rejectOrder(orderId, reason),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["orders", restaurantId] });
            setRejectDialogOpen(false);
            setRejectReason("");
            setSelectedOrderId(null);
        },
    });

    const handleReject = (orderId: string) => {
        setSelectedOrderId(orderId);
        setRejectDialogOpen(true);
    };

    const confirmReject = () => {
        if (!selectedOrderId || !rejectReason.trim()) return;
        rejectMutation.mutate({ orderId: selectedOrderId, reason: rejectReason });
    };

    if (!restaurantId) return <Typography>Loading restaurant...</Typography>;
    if (isLoading) return <CircularProgress />;
    if (error) return <Typography color="error">Error loading orders</Typography>;

    // Split into active and past orders
    const activeOrders = orders?.filter(
        (o) => o.status !== "REJECTED" && o.status !== "READY"
    );
    const pastOrders = orders?.filter(
        (o) => o.status === "REJECTED" || o.status === "READY"
    );

    return (
        <Box>
            <Typography variant="h6" mb={2}>
                Orders
            </Typography>

            {activeOrders && activeOrders?.length > 0 && (
                <Box mb={4}>
                    <Typography variant="subtitle1" mb={1}>
                        Active Orders
                    </Typography>
                    {activeOrders.map((order) => (
                        <OrderCard
                            key={order.orderId}
                            order={order}
                            onAccept={() => acceptMutation.mutate(order.orderId)}
                            onReject={() => handleReject(order.orderId)}
                            onReady={() => readyMutation.mutate(order.orderId)}
                        />
                    ))}
                </Box>
            )}

            {pastOrders && pastOrders?.length > 0 && (
                <Box>
                    <Divider sx={{ mb: 2 }} />
                    <Typography variant="subtitle1" mb={1}>
                        Past Orders
                    </Typography>
                    {pastOrders.map((order) => (
                        <OrderCard
                            key={order.orderId}
                            order={order}
                            onAccept={() => acceptMutation.mutate(order.orderId)}
                            onReject={() => handleReject(order.orderId)}
                            onReady={() => readyMutation.mutate(order.orderId)}
                        />
                    ))}
                </Box>
            )}

            {orders?.length === 0 && (
                <Typography color="text.secondary">No orders yet.</Typography>
            )}

            {/* Reject Reason Dialog */}
            <Dialog open={rejectDialogOpen} onClose={() => setRejectDialogOpen(false)}>
                <DialogTitle>Reject Order</DialogTitle>
                <DialogContent>
                    <TextField
                        label="Reason for rejection"
                        fullWidth
                        multiline
                        rows={3}
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setRejectDialogOpen(false)}>Cancel</Button>
                    <Button
                        variant="contained"
                        color="error"
                        disabled={!rejectReason.trim()}
                        onClick={confirmReject}
                    >
                        Reject Order
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
