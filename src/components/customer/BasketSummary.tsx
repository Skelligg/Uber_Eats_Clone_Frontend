import { Box, Typography, Divider } from "@mui/material";

export default function BasketSummary({ items, totalPrice }: any) {
    return (
        <Box>
            <Typography variant="subtitle1" gutterBottom>
    Order Summary
    </Typography>
    {items.map((item: any) => (
        <Box key={item.dish.dishId} sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
        <Typography>{item.dish.name} × {item.quantity}</Typography>
    <Typography>€{(item.dish.price * item.quantity).toFixed(2)}</Typography>
    </Box>
    ))}
    <Divider sx={{ my: 1 }} />
    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
    Total: €{totalPrice.toFixed(2)}
    </Typography>
    </Box>
);
}
