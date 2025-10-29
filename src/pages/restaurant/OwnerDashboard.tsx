import { Box, Tabs, Tab, Stack, CircularProgress } from "@mui/material";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../../components/restaurant/DashboardHeader";
import OverviewCard from "../../components/restaurant/OverviewCard";
import DishList from "../../components/restaurant/DishList";
import OrderList from "../../components/restaurant/OrderList";
import { getRestaurant } from "../../services/restaurant/RestaurantService.ts";

export default function OwnerDashboard() {
    const [tab, setTab] = useState(0);
    const [restaurant, setRestaurant] = useState<null | any>(null); // store fetched restaurant
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const handleChange = (_: React.SyntheticEvent, newValue: number) => {
        setTab(newValue);
    };

    useEffect(() => {
        async function fetchRestaurant() {
            try {
                const res = await getRestaurant();
                setRestaurant(res);
            } catch (err: any) {
                if (err.response?.status === 404) {
                    // No restaurant yet → redirect to register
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
                    openStatus="Open"
                    imageUrl={restaurant.pictureList[0]}
                />
            )}

            <Tabs
                value={tab}
                onChange={handleChange}
                sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}
            >
                <Tab label="Overview" />
                <Tab label="Dishes" />
                <Tab label="Orders" />
            </Tabs>

            {tab === 0 && (
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    flexWrap="wrap"
                >
                    <OverviewCard title="Pending Drafts" value="3 dishes" />
                    <OverviewCard title="Out of Stock" value="2 dishes" />
                    <OverviewCard title="Orders Awaiting Decision" value="1 order" />
                </Stack>
            )}

            {tab === 1 && <DishList restaurantId={restaurant?.id}/>}
            {tab === 2 && <OrderList />}
        </Box>
    );
}
