import { Typography, Avatar, Stack, Box } from "@mui/material";
import BasketMenu from "./BasketMenu";

interface RestaurantHeaderProps {
    name: string;
    pictureUrl?: string;
    cuisineType: string;
}

export default function RestaurantHeader({ name, pictureUrl, cuisineType }: RestaurantHeaderProps) {
    return (
        <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{
                mb: 4,
                p: 2,
                borderRadius: 2,
                bgcolor: "background.paper",
                boxShadow: 2,
            }}
        >
            <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar
                    src={pictureUrl || "https://via.placeholder.com/150"}
                    alt={name}
                    sx={{ width: 64, height: 64, borderRadius: 2 }}
                />
                <Stack direction="column" spacing={0.5}>
                    <Typography variant="h5" fontWeight={600}>
                        {name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {cuisineType.charAt(0).toUpperCase() + cuisineType.slice(1)}
                    </Typography>
                </Stack>
            </Stack>
            <Box>
                <BasketMenu />
            </Box>
        </Stack>
    );
}
