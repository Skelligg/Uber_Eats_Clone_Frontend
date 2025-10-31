import { useNavigate } from "react-router-dom";
import type { RestaurantProjection } from "../../model/customer/RestaurantProjection";
import { Card, CardMedia, CardContent, Typography, Box } from "@mui/material";

interface Props {
    restaurant: RestaurantProjection;
}

export default function RestaurantCard({ restaurant }: Props) {
    const navigate = useNavigate();

    const now = new Date();
    const currentDay = now.toLocaleDateString("en-US", { weekday: "long" }) as string;
    const currentTime = now.getHours() * 60 + now.getMinutes(); // minutes since midnight

    // Convert opening and closing time to minutes
    const [openHour, openMinute] = restaurant.openingTime.split(":").map(Number);
    const [closeHour, closeMinute] = restaurant.closingTime.split(":").map(Number);
    const openingTimeMinutes = openHour * 60 + openMinute;
    const closingTimeMinutes = closeHour * 60 + closeMinute;

    // Determine if restaurant is open today
    const isOpenToday = restaurant.openDays.includes(currentDay as any);

    // Handle overnight closing (e.g., 23:00–02:00)
    let isCurrentlyOpen = false;
    if (isOpenToday) {
        if (closingTimeMinutes > openingTimeMinutes) {
            // Normal closing
            isCurrentlyOpen = currentTime >= openingTimeMinutes && currentTime <= closingTimeMinutes;
        } else {
            // Overnight closing
            isCurrentlyOpen =
                currentTime >= openingTimeMinutes || currentTime <= closingTimeMinutes;
        }
    }

    return (
        <Card
            onClick={() => {
                if (!isCurrentlyOpen) return; // prevent navigation if closed
                navigate(`/restaurants/${restaurant.restaurantId}`, {
                    state: {
                        name: restaurant.name,
                        pictureUrl: restaurant.pictures?.[0] ?? null,
                        cuisineType: restaurant.cuisineType
                    },
                });
            }}
            sx={{
                cursor: isCurrentlyOpen ? "pointer" : "default",
                "&:hover": { boxShadow: isCurrentlyOpen ? 6 : undefined },
                position: "relative"
            }}
        >
            <CardMedia
                component="img"
                height="160"
                image={restaurant.pictures?.[0] || "https://via.placeholder.com/300"}
                alt={restaurant.name}
            />
            <CardContent>
                <Typography variant="h6" fontWeight={600}>
                    {restaurant.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {restaurant.cuisineType.charAt(0).toUpperCase() + restaurant.cuisineType.slice(1)}
                </Typography>
            </CardContent>

            {!isCurrentlyOpen && (
                <Box
                    sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        bgcolor: "error.main",
                        color: "white",
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 1,
                        fontSize: 12,
                        fontWeight: 600,
                    }}
                >
                    Closed
                </Box>
            )}
        </Card>
    );
}
