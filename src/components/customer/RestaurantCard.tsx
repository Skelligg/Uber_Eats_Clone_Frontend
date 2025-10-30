// inside RestaurantCard.tsx
import { useNavigate } from "react-router-dom";
import type { RestaurantProjection } from "../../model/customer/RestaurantProjection";
import { Card, CardMedia, CardContent, Typography } from "@mui/material";

interface Props {
    restaurant: RestaurantProjection;
}

export default function RestaurantCard({ restaurant }: Props) {
    const navigate = useNavigate();

    return (
        <Card
            onClick={() =>
                navigate(`/restaurants/${restaurant.restaurantId}`, {
                    state: {
                        name: restaurant.name,
                        pictureUrl: restaurant.pictures?.[0] ?? null,
                        cuisineType: restaurant.cuisineType
                    },
                })
            }
            sx={{ cursor: "pointer", "&:hover": { boxShadow: 6 } }}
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
        </Card>
    );
}
