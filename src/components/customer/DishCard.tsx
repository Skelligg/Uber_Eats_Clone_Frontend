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

interface DishCardProps {
    dish: PublishedDish;
}

export default function DishCard({ dish }: DishCardProps) {
    const [quantity, setQuantity] = useState(1);
    const { addItem } = useBasket();

    const handleAdd = () => addItem(dish, quantity);

    return (
        <Card sx={{ borderRadius: 2, overflow: "hidden" }}>
            {dish.pictureUrl && (
                <CardMedia
                    component="img"
                    height={160}
                    image={dish.pictureUrl}
                    alt={dish.name}
                />
            )}
            <CardContent>
                <Typography variant="h6">{dish.name}</Typography>
                <Typography color="text.secondary" sx={{ mb: 1 }}>
                    {dish.dishType} • €{dish.price}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                    {dish.description}
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" mb={2}>
                    {(dish.tags ? dish.tags.split(",") : []).map((tag) => (
                        <Chip key={tag} label={tag} size="small" />
                    ))}
                </Stack>

                {/* Quantity + Add Button */}
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <IconButton
                            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                            size="small"
                        >
                            <RemoveIcon />
                        </IconButton>
                        <Typography>{quantity}</Typography>
                        <IconButton
                            onClick={() => setQuantity((q) => Math.min(19, q + 1))}
                            size="small"
                        >
                            <AddIcon />
                        </IconButton>
                    </Stack>
                    <IconButton
                        color="primary"
                        onClick={handleAdd}
                        sx={{ bgcolor: "primary.main", color: "white", "&:hover": { bgcolor: "primary.dark" } }}
                    >
                        <AddIcon />
                    </IconButton>
                </Stack>
            </CardContent>
        </Card>
    );
}
