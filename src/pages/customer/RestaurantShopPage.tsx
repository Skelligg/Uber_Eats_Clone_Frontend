import { useParams, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchRestaurantDishes } from "../../services/customer/RestaurantProjectionService";
import { Box, Typography, CircularProgress } from "@mui/material";
import type { PublishedDish } from "../../model/customer/PublishedDish.ts";
import DishCard from "../../components/customer/DishCard";
import RestaurantHeader from "../../components/customer/RestaurantHeader";

import { BasketProvider } from "../../context/BasketContext";

export default function RestaurantShopPage() {
    const { id } = useParams<{ id: string }>();
    const location = useLocation();
    const { name, pictureUrl } = (location.state || {}) as {
        name?: string;
        pictureUrl?: string;
    };

    const { data: dishes, isLoading, error } = useQuery<PublishedDish[]>({
        queryKey: ["restaurantDishes", id],
        queryFn: () => fetchRestaurantDishes(id!),
        enabled: !!id,
    });

    if (isLoading)
        return (
            <Box sx={{ display: "flex", justifyContent: "center", my: 6 }}>
                <CircularProgress />
            </Box>
        );

    if (error)
        return <Typography color="error">Failed to load dishes</Typography>;

    return (
        <BasketProvider restaurantId={id!}>
        <Box sx={{ px: 3, py: 6, maxWidth: 1200, mx: "auto" }}>`
            <RestaurantHeader name={name || "Restaurant"} pictureUrl={pictureUrl} />

            <Typography variant="h5" fontWeight={600} mb={3}>
                Menu
            </Typography>

            <Box
                sx={{
                    display: "grid",
                    gap: 3,
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, 1fr)",
                        md: "repeat(3, 1fr)",
                    },
                }}
            >
                {dishes?.map((dish) => (
                    <DishCard key={dish.dishId} dish={dish} />
                ))}
            </Box>
        </Box>
        </BasketProvider>
    );
}
