import { Box, Tabs, Tab,  Stack } from "@mui/material";
import { useState } from "react";
import DashboardHeader from "../../components/restaurant/DashboardHeader";
import OverviewCard from "../../components/restaurant/OverviewCard";
import DishList from "../../components/restaurant/DishList";
import OrderList from "../../components/restaurant/OrderList";


export default function OwnerDashboard() {
    const [tab, setTab] = useState(0);

    const handleChange = (_: React.SyntheticEvent, newValue: number) => {
        setTab(newValue);
    };

    return (
        <Box p={3}>
            <DashboardHeader
                restaurantName="Bella Cucina"
                cuisineType="Italian"
                openStatus="Open"
            />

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

            {tab === 1 && <DishList />}

            {tab === 2 && <OrderList />}
        </Box>
    );
}
