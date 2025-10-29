import { Box, Typography, Stack, Chip, Button } from "@mui/material";
import { useContext } from "react";
import SecurityContext from "../../context/SecurityContext";

interface Props {
    restaurantName: string;
    cuisineType: string;
    openStatus: "Open" | "Closed";
    imageUrl?: string;
}

export default function DashboardHeader({
                                            restaurantName,
                                            cuisineType,
                                            openStatus,
                                            imageUrl,
                                        }: Props) {
    const { logout } = useContext(SecurityContext);

    return (
        <Box
            sx={{
                position: "relative",
                height: 200,
                mb: 3,
                borderRadius: 3,
                overflow: "hidden",
                clipPath: "polygon(0 0, 100% 0, 100% 85%, 0 100%)", // angled bottom
                backgroundColor: "#000", // fallback
                backgroundImage: imageUrl ? `url(${imageUrl})` : "none",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Overlay for readability */}
            <Box
                sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background:
                        "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.3))",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    p: 3,
                }}
            >
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "start", sm: "center" }}
                >
                    <Box>
                        <Typography variant="h5" color="common.white">
                            {restaurantName}
                        </Typography>
                        <Typography variant="subtitle1" color="common.white">
                            {cuisineType}
                        </Typography>
                    </Box>

                    <Stack direction="row" spacing={2}>
                        <Chip
                            label={openStatus}
                            color={openStatus === "Open" ? "success" : "default"}
                        />
                        <Button
                            variant="outlined"
                            color="error"
                            onClick={logout}
                            sx={{ textTransform: "none", color: "white", borderColor: "white" }}
                        >
                            Logout
                        </Button>
                    </Stack>
                </Stack>
            </Box>
        </Box>
    );
}
