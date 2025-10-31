import {
    Card,
    CardContent,
    CardMedia,
    Typography,
    Stack,
    Chip,
    IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useState } from "react";
import type { PublishedDish } from "../../model/customer/PublishedDish";
import { useBasket } from "../../context/BasketContext";

interface DishProjectionCardProps {
    dish: PublishedDish;
}

export default function DishProjectionCard({ dish }: DishProjectionCardProps) {
    const [quantity, setQuantity] = useState(1);
    const { addItem } = useBasket();

    const handleAdd = () => addItem(dish, quantity);
    const isOutOfStock = dish.dishState === "OUT_OF_STOCK";

    return (
        <Card sx={{ borderRadius: 2, overflow: "hidden", position: "relative" }}>
            {dish.pictureUrl && (
                <CardMedia
                    component="img"
                    height={160}
                    image={dish.pictureUrl}
                    alt={dish.name}
                    sx={{ filter: isOutOfStock ? "grayscale(0.5)" : "none", opacity: isOutOfStock ? 0.8 : 1 }}
                />
            )}

            {isOutOfStock && (
                <Chip
                    label="Out of Stock"
                    color="error"
                    size="small"
                    sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        fontWeight: 600,
                    }}
                />
            )}

            <CardContent>
                <Typography variant="h6">{dish.name}</Typography>
                <Typography color="text.secondary" sx={{ mb: 1 }}>
                    {dish.dishType} • €{Number(dish.price).toFixed(2)}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                    {dish.description}
                </Typography>

                <Stack direction="row" spacing={1} flexWrap="wrap" mb={2}>
                    {(dish.tags ? dish.tags.split(",") : []).map((tag) => (
                        <Chip key={tag.toUpperCase()} label={tag.toUpperCase()} size="small" />
                    ))}
                </Stack>

                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <IconButton
                            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                            size="small"
                            disabled={isOutOfStock}
                        >
                            <RemoveIcon />
                        </IconButton>
                        <Typography>{quantity}</Typography>
                        <IconButton
                            onClick={() => setQuantity((q) => Math.min(19, q + 1))}
                            size="small"
                            disabled={isOutOfStock}
                        >
                            <AddIcon />
                        </IconButton>
                    </Stack>

                    <IconButton
                        color="primary"
                        onClick={handleAdd}
                        disabled={isOutOfStock}
                        sx={{
                            bgcolor: isOutOfStock ? "grey.400" : "primary.main",
                            color: "white",
                            "&:hover": { bgcolor: isOutOfStock ? "grey.500" : "primary.dark" },
                        }}
                    >
                        <AddIcon />
                    </IconButton>

                </Stack>
            </CardContent>
        </Card>
    );
}
