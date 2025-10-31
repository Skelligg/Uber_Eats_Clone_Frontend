import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchRestaurants } from "../../services/customer/RestaurantProjectionService.ts";
import type { RestaurantProjection } from "../../model/customer/RestaurantProjection.ts";
import { Box, Typography, CircularProgress } from "@mui/material";
import RestaurantCard from "../../components/customer/RestaurantCard";
import RestaurantFilter from "../../components/customer/RestaurantFilterDialog.tsx";

export default function RestaurantMapPage() {
    const [selectedPriceRange, setSelectedPriceRange] = useState("");
    const [selectedCuisine, setSelectedCuisine] = useState<string>("");

    const { data, isLoading, error } = useQuery({
        queryKey: ["restaurants", selectedCuisine, selectedPriceRange],
        queryFn: async () =>
            fetchRestaurants({
                cuisineType: selectedCuisine || undefined,
                priceRange: selectedPriceRange || undefined,
            }),
    });

    function isRestaurantOpen(restaurant: RestaurantProjection): boolean {
        const now = new Date();
        const DAYS = ['MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY'];
        const currentDay = DAYS[(now.getDay() + 6) % 7]; // Monday = 0
        const currentTime = now.getHours() * 60 + now.getMinutes();

        const [openHour, openMinute] = restaurant.openingTime.split(":").map(Number);
        const [closeHour, closeMinute] = restaurant.closingTime.split(":").map(Number);
        const openingTimeMinutes = openHour * 60 + openMinute;
        const closingTimeMinutes = closeHour * 60 + closeMinute;

        const isOpenToday = restaurant.openDays.map(d => d.toUpperCase()).includes(currentDay);

        if (!isOpenToday) return false;

        if (closingTimeMinutes > openingTimeMinutes) {
            return currentTime >= openingTimeMinutes && currentTime <= closingTimeMinutes;
        } else {
            return currentTime >= openingTimeMinutes || currentTime <= closingTimeMinutes;
        }
    }


    return (
        <Box
            sx={{
                minHeight: "100vh",
                bgcolor: "background.default",
                py: 6,
                display: "flex",
                justifyContent: "center",
            }}
        >
            <Box sx={{ width: "100%", maxWidth: 1200, px: 3 }}>
                {/* Header */}
                <Typography variant="h5" fontWeight={600} mb={3}>
                    Nearby Restaurants
                </Typography>

                <RestaurantFilter
                    selectedCuisine={selectedCuisine}
                    onChangeCuisine={setSelectedCuisine}
                    selectedPriceRange={selectedPriceRange}
                    onChangePriceRange={setSelectedPriceRange}
                />

                {isLoading && (
                    <Box sx={{ display: "flex", justifyContent: "center", my: 6 }}>
                        <CircularProgress />
                    </Box>
                )}
                {error && (
                    <Typography color="error" sx={{ mb: 2 }}>
                        Failed to load restaurants
                    </Typography>
                )}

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
                    {data
                        ?.slice()
                        .sort((a, b) => {
                            const aOpen = isRestaurantOpen(a);
                            const bOpen = isRestaurantOpen(b);
                            if (aOpen && !bOpen) return -1;
                            if (!aOpen && bOpen) return 1;
                            return 0;
                        })
                        .map((r: RestaurantProjection) => (
                            <RestaurantCard key={r.restaurantId} restaurant={r} />
                        ))}

                </Box>
            </Box>
        </Box>
    );
}
