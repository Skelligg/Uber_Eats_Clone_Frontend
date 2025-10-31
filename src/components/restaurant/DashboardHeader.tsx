import { Box, Typography, Stack, Button } from "@mui/material";
import { useContext } from "react";
import SecurityContext from "../../context/SecurityContext";

interface Props {
    restaurantName: string;
    cuisineType: string;
    imageUrl?: string;
    isOpen?: boolean; // new prop
}

export default function DashboardHeader({
                                            restaurantName,
                                            cuisineType,
                                            imageUrl,
                                            isOpen = true,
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
                clipPath: "polygon(0 0, 100% 0, 100% 85%, 0 100%)",
                backgroundColor: "#000",
                backgroundImage: imageUrl ? `url(${imageUrl})` : "none",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <Box
                sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.3))",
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
                        {!isOpen && (
                            <Typography variant="body2" color="error" sx={{ mt: 0.5 }}>
                                Currently Closed
                            </Typography>
                        )}
                    </Box>

                    <Stack direction="row" spacing={2}>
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
