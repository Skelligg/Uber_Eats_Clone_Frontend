import { Box, Typography, Stack, Chip, Button } from "@mui/material";

interface Props {
    restaurantName: string;
    cuisineType: string;
    openStatus: "Open" | "Closed";
}

export default function DashboardHeader({
                                            restaurantName,
                                            cuisineType,
                                            openStatus,
                                        }: Props) {
    return (
        <Box mb={3}>
            <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "start", sm: "center" }}
            >
                <Box>
                    <Typography variant="h5">{restaurantName}</Typography>
                    <Typography variant="subtitle1" color="text.secondary">
                        {cuisineType}
                    </Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Chip
                        label={openStatus}
                        color={openStatus === "Open" ? "success" : "default"}
                    />
                    <Button variant="contained" color="primary">
                        Toggle Open/Closed
                    </Button>
                </Stack>
            </Stack>
        </Box>
    );
}
