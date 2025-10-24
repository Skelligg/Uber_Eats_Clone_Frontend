import { Box, Typography, Card, CardContent } from "@mui/material";

export default function OrderList() {
    const mockOrders = [
        { id: 101, status: "Awaiting Decision", time: "12:30" },
        { id: 102, status: "Preparing", time: "12:45" },
    ];

    return (
        <Box>
            <Typography variant="h6" mb={2}>
                Orders
            </Typography>

            {mockOrders.map((order) => (
                <Card key={order.id} sx={{ mb: 2 }}>
                    <CardContent>
                        <Typography>Order #{order.id}</Typography>
                        <Typography color="text.secondary">{order.status}</Typography>
                        <Typography variant="caption" color="text.secondary">
                            {order.time}
                        </Typography>
                    </CardContent>
                </Card>
            ))}
        </Box>
    );
}
