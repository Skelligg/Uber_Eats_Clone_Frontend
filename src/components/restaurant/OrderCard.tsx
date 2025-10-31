import { Card, CardContent, CardActions, Typography, Chip, Stack, Button, Divider, Box } from "@mui/material";
import type { Order } from "../../model/restaurant/Order";

interface OrderCardProps {
    order: Order;
    onAccept: () => void;
    onReject: () => void;
    onReady: () => void;
}

export default function OrderCard({ order, onAccept, onReject, onReady }: OrderCardProps) {
    const isAwaiting = order.status === "PLACED";
    const isAccepted = order.status === "ACCEPTED" || order.status === "PREPARING";
    const isRejected = order.status === "REJECTED";


    return (
        <Card
            sx={{
                mb: 2,
                borderRadius: 2,
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
            }}
        >
            <CardContent>
                <Typography variant="subtitle1" fontWeight="bold">
                    Order #{order.orderId.slice(0, 8)}
                </Typography>

                <Chip
                    label={order.status.replaceAll("_", " ")}
                    color={
                        order.status === "READY_FOR_PICKUP"
                            ? "success"
                            : order.status === "REJECTED"
                                ? "error"
                                : "default"
                    }
                    sx={{
                        mt: 1,
                        backgroundColor:
                            order.status === "ACCEPTED"
                                ? "#e0f2f1"
                                : order.status === "AWAITING_DECISION"
                                    ? "#f5f5f5"
                                    : undefined,
                        color:
                            order.status === "ACCEPTED"
                                ? "green"
                                : order.status === "AWAITING_DECISION"
                                    ? "gray"
                                    : undefined,
                    }}
                />

                {isRejected && order.rejectionReason && (
                    <Typography
                        variant="body2"
                        color="error"
                        sx={{ mt: 1, fontStyle: "italic" }}
                    >
                        Reason: {order.rejectionReason}
                    </Typography>
                )}

                <Typography variant="caption" display="block" mt={1} color="text.secondary">
                    Placed at: {new Date(order.placedAt).toLocaleString()}
                </Typography>

                <Divider sx={{ my: 1 }} />

                <Box sx={{ mt: 1 }}>
                    {order.lines.map((line) => (

                        <Box
                            key={line.dishId}
                            sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}
                        >
                            <Typography>
                                {line.dishName} × {line.quantity}
                            </Typography>

                        </Box>
                    ))}
                </Box>

                <Divider sx={{ mt: 1 }} />

                <Typography variant="subtitle2" sx={{ mt: 1 }}>
                    Total: €{order.totalPrice.toFixed(2)}
                </Typography>
            </CardContent>

            <CardActions sx={{ justifyContent: "flex-end", pb: 2, pr: 2 }}>
                {isAwaiting && (
                    <Stack direction="row" spacing={1}>
                        <Button
                            variant="contained"
                            color="success"
                            size="small"
                            onClick={onAccept}
                        >
                            Accept
                        </Button>
                        <Button
                            variant="outlined"
                            color="error"
                            size="small"
                            onClick={onReject}
                        >
                            Reject
                        </Button>
                    </Stack>
                )}
                {isAccepted && (
                    <Button
                        variant="contained"
                        color="success"
                        size="small"
                        onClick={onReady}
                    >
                        Mark Ready for Pickup
                    </Button>
                )}
            </CardActions>
        </Card>
    );
}
