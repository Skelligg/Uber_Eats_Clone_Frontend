// src/pages/LandingPage.tsx
import { Box, Button, Card, CardContent, Typography, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
    const navigate = useNavigate();

    const handleOwnerLogin = () => {
        navigate("/owner");
    };

    const handleContinueAsCustomer = () => {
        navigate("/map");
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "#f9fafb", // light neutral background
            }}
        >
            <Card
                elevation={2}
                sx={{
                    width: "100%",
                    maxWidth: 400,
                    p: 3,
                    borderRadius: 3,
                    textAlign: "center",
                    bgcolor: "white",
                }}
            >
                <CardContent>
                    <Typography variant="h5" fontWeight="600" gutterBottom color="text.primary">
                        Keep Dishes Going
                    </Typography>

                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                        Choose how you want to continue
                    </Typography>

                    <Stack spacing={2}>
                        <Button
                            variant="contained"
                            onClick={handleOwnerLogin}
                            sx={{
                                textTransform: "none",
                                borderRadius: 2,
                                bgcolor: "#1e293b",
                                "&:hover": { bgcolor: "#334155" },
                            }}
                        >
                            Sign in as Restaurant Owner
                        </Button>

                        <Button
                            variant="outlined"
                            onClick={handleContinueAsCustomer}
                            sx={{
                                textTransform: "none",
                                borderRadius: 2,
                                borderColor: "#cbd5e1",
                                color: "#334155",
                                "&:hover": { borderColor: "#94a3b8", bgcolor: "#f8fafc" },
                            }}
                        >
                            Continue as Customer
                        </Button>
                    </Stack>
                </CardContent>
            </Card>
        </Box>
    );
}
