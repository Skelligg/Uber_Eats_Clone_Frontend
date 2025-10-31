import { useNavigate } from "react-router-dom";
import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
    Stack,
} from "@mui/material";

export default function LandingPage() {
    const navigate = useNavigate();

    const handleOwnerClick = () => {
        navigate("/owner/dashboard");
    };

    const handleContinueAsCustomer = () => {
        navigate("/browse");
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "#f9fafb",
                px: 2,
            }}
        >
            <Card
                elevation={3}
                sx={{
                    width: "100%",
                    maxWidth: 420,
                    borderRadius: 3,
                    textAlign: "center",
                    bgcolor: "white",
                    p: 3,
                }}
            >
                <CardContent>
                    <Typography
                        variant="h4"
                        fontWeight="700"
                        gutterBottom
                        sx={{ color: "#1e293b" }}
                    >
                        Keep Dishes Going
                    </Typography>

                    <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{ mb: 4 }}
                    >
                        Choose how you want to continue
                    </Typography>

                    <Stack spacing={2}>
                        <Button
                            fullWidth
                            variant="contained"
                            size="large"
                            onClick={handleOwnerClick}
                            sx={{
                                textTransform: "none",
                                borderRadius: 2,
                                bgcolor: "#1e293b",
                                "&:hover": { bgcolor: "#334155" },
                            }}
                        >
                            Continue as Restaurant Owner
                        </Button>

                        <Button
                            fullWidth
                            variant="outlined"
                            size="large"
                            onClick={handleContinueAsCustomer}
                            sx={{
                                textTransform: "none",
                                borderRadius: 2,
                                borderColor: "#cbd5e1",
                                color: "#334155",
                                "&:hover": {
                                    borderColor: "#94a3b8",
                                    bgcolor: "#f8fafc",
                                },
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
