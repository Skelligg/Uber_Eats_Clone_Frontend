import { Typography, Avatar, Stack, Box } from "@mui/material";
import BasketMenu from "./BasketMenu";

interface RestaurantHeaderProps {
    name: string;
    pictureUrl?: string;
}

export default function RestaurantHeader({ name, pictureUrl }: RestaurantHeaderProps) {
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
                <Typography variant="h5" fontWeight={600}>
                    {name}
                </Typography>
            </Stack>
            <Box>
                <BasketMenu />
            </Box>
        </Stack>
    );
}
