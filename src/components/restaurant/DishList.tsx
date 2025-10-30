import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    Box,
    Typography,
    Button,
    Stack,
    CircularProgress,
} from "@mui/material";
import { fetchDishes, markDishOutOfStock, markDishAvailable } from "../../services/restaurant/DishService";
import type { Dish } from "../../model/restaurant/Dish";
import { useState } from "react";
import AddDishForm from "./AddDishForm";
import DishOptionsButton from "./DishOptionsButton.tsx";
import DishCard from "./DishCard.tsx";

interface DishListProps {
    restaurantId: string;
}

export default function DishList({ restaurantId }: DishListProps) {
    const queryClient = useQueryClient();

    const { data: dishes, isLoading, error } = useQuery<Dish[]>({
        queryKey: ["dishes", restaurantId],
        queryFn: () => fetchDishes(restaurantId!),
        enabled: !!restaurantId,
    });

    const [openForm, setOpenForm] = useState(false);

    const toggleStockMutation = useMutation({
        mutationFn: async (dish: Dish) => {
            if (dish.state === "OUT_OF_STOCK") {
                return await markDishAvailable(restaurantId, dish.dishId);
            } else {
                return await markDishOutOfStock(restaurantId, dish.dishId);
            }
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["dishes", restaurantId] }),
    });

    const handleToggleStock = (dish: Dish) => {
        toggleStockMutation.mutate(dish);
    };

    if (!restaurantId) return <Typography>Loading restaurant...</Typography>;
    if (isLoading) return <CircularProgress />;
    if (error) return <Typography color="error">Error loading dishes</Typography>;

    return (
        <Box>
            <Stack direction="row" justifyContent="space-between" mb={2}>
                <Typography variant="h6">Your Dishes</Typography>
                <Stack direction="row" spacing={1}>
                    <Button variant="contained" onClick={() => setOpenForm(true)}>
                        Add Dish
                    </Button>
                    <DishOptionsButton restaurantId={restaurantId} />
                </Stack>
            </Stack>

            <AddDishForm open={openForm} onClose={() => setOpenForm(false)} restaurantId={restaurantId} />

            {dishes?.map((dish) => (
                <DishCard
                    key={dish.dishId}
                    dish={dish}
                    restaurantId={restaurantId}
                    onToggleStock={handleToggleStock}
                />
            ))}
        </Box>
    );
}
