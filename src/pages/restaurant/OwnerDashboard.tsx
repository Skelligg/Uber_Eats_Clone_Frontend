import { Typography, Container } from "@mui/material";

export default function OwnerDashboard() {
    return (
        <Container>
            <Typography variant="h5" mt={4}>
                Welcome, Restaurant Owner 👋
            </Typography>
            <Typography>Your dashboard will appear here.</Typography>
        </Container>
    );
}
