import { Box, Tabs, Tab, CircularProgress } from "@mui/material";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../../components/restaurant/DashboardHeader";
import DishList from "../../components/restaurant/DishList";
import OrderList from "../../components/restaurant/OrderList";
import { getRestaurant } from "../../services/restaurant/RestaurantService.ts";
import type { Restaurant } from "../../model/restaurant/Restaurant.ts";

export default function OwnerDashboard() {
    const [tab, setTab] = useState(0);
    const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const handleChange = (_: React.SyntheticEvent, newValue: number) => setTab(newValue);

    useEffect(() => {
        async function fetchRestaurant() {
            try {
                const res = await getRestaurant();
                setRestaurant(res);

            } catch (err: any) {
                if (err.response?.status === 404) {
                    navigate("/owner/register");
                } else {
                    console.error("Failed to fetch restaurant", err);
                }
            } finally {
                setLoading(false);
            }
        }
        fetchRestaurant();
    }, [navigate]);

    if (loading) {
        return (
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box p={3}>
            {restaurant && (
                <DashboardHeader
                    restaurantName={restaurant.name}
                    cuisineType={restaurant.cuisineType}
                    imageUrl={restaurant.pictureList?.[0]}
                    isOpen={ true}
                />
            )}

            <Tabs
                value={tab}
                onChange={handleChange}
                sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}
            >
                <Tab label="Dishes" />
                <Tab label="Orders" />
            </Tabs>

            {restaurant && tab === 0 && <DishList restaurantId={restaurant.id} />}
            {restaurant && tab === 1 && <OrderList restaurantId={restaurant.id} />}
        </Box>
    );
}
