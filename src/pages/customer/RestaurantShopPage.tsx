import { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchRestaurantDishes } from "../../services/customer/RestaurantProjectionService";
import { Box, Stack, Typography, CircularProgress } from "@mui/material";
import type { PublishedDish } from "../../model/customer/PublishedDish.ts";
import DishProjectionCard from "../../components/customer/DishProjectionCard.tsx";
import RestaurantHeader from "../../components/customer/RestaurantHeader";
import { useBasket } from "../../context/BasketContext";

import DishTypeFilter from "../../components/customer/DishTypeFilter";
import TagFilter from "../../components/customer/TagFilter";
import PriceSort from "../../components/customer/PriceSort";

export default function RestaurantShopPage() {
    const { id } = useParams<{ id: string }>();
    const location = useLocation();
    const { name, pictureUrl, cuisineType } = (location.state || {}) as {
        name?: string;
        pictureUrl?: string;
        cuisineType: string;
    };

    const { clear, restaurantId } = useBasket();

    const [selectedDishType, setSelectedDishType] = useState<string | null>(null);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [sortOrder, setSortOrder] = useState<"asc" | "desc" | null>(null);

    useEffect(() => {
        if (restaurantId && restaurantId !== id) {
            clear();
        }
    }, [id]);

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

    if (error) return <Typography color="error">Failed to load dishes</Typography>;

    // Filter & sort
    let filteredDishes = dishes || [];

    if (selectedDishType) {
        filteredDishes = filteredDishes.filter(
            (d) => d.dishType.toUpperCase() === selectedDishType.toUpperCase()
        );
    }

    if (selectedTags.length > 0) {
        filteredDishes = filteredDishes.filter((d) => {
            const dishTags = (d.tags || "")
                .split(",")
                .map((t) => t.trim().toUpperCase());
            // Exclude dishes that contain any of the selected tags
            return !selectedTags.some((tag) => dishTags.includes(tag.toUpperCase()));
        });
    }

    if (sortOrder) {
        filteredDishes.sort((a, b) =>
            sortOrder === "asc" ? a.price - b.price : b.price - a.price
        );
    }

    return (
        <Box sx={{ px: 3, py: 6, maxWidth: 1200, mx: "auto" }}>
            <RestaurantHeader
                name={name || "Restaurant"}
                pictureUrl={pictureUrl}
                cuisineType={cuisineType}
            />

            {/* First row: Menu title left, DishType filter right */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h5" fontWeight={600}>
                    Menu
                </Typography>
                <DishTypeFilter
                    selectedType={selectedDishType}
                    setSelectedType={setSelectedDishType}
                />
            </Stack>

            {/* Second row: PriceSort left, TagFilter right */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                <PriceSort sortOrder={sortOrder} setSortOrder={setSortOrder} />
                <TagFilter selectedTags={selectedTags} setSelectedTags={setSelectedTags} />
            </Stack>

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
                {filteredDishes.map((dish) => (
                    <DishProjectionCard key={dish.dishId} dish={dish} />
                ))}
            </Box>
        </Box>

    );
}
