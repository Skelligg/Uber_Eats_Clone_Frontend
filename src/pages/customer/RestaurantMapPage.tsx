// src/pages/RestaurantMapPage.tsx
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchRestaurants } from "../../services/customer/restaurantListService";
import type { Restaurant } from "../../services/customer/restaurantListService";
import {
    Box,
    Typography,
    Card,
    CardMedia,
    CardContent,
    CardActionArea,
    CircularProgress,
    Button,
    Stack,
    Dialog,
    DialogTitle,
    DialogContent,
    MenuItem,
    TextField,
} from "@mui/material";

export default function RestaurantMapPage() {
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [selectedCuisine, setSelectedCuisine] = useState<string>("");
    const { data, isLoading, error } = useQuery({
        queryKey: ["restaurants", selectedCuisine],
        queryFn: async () => {
            const res = await fetchRestaurants({cuisineType: selectedCuisine});
            console.log("Fetched restaurants:", res);
            return res;
        },
    });

    return (
        <Box
            sx={{
                minHeight: "100vh",
                bgcolor: "background.default",
                py: 6,
                display: "flex",
                justifyContent: "center",
            }}
        >
            {/* Constrain content width and center */}
            <Box sx={{ width: "100%", maxWidth: 1200, px: 3 }}>
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={3}
                >
                    <Typography variant="h5" fontWeight={600}>
                        Nearby Restaurants
                    </Typography>
                    <Button variant="outlined" onClick={() => setFiltersOpen(true)}>
                        Filter
                    </Button>
                </Stack>

                {isLoading && (
                    <Box sx={{ display: "flex", justifyContent: "center", my: 6 }}>
                        <CircularProgress />
                    </Box>
                )}

                {error && (
                    <Typography color="error" sx={{ mb: 2 }}>
                        Failed to load restaurants
                    </Typography>
                )}

                {/* Responsive CSS grid instead of MUI Grid */}
                <Box
                    sx={{
                        display: "grid",
                        gap: 24 / 8, // 3rem -> use theme spacing if desired
                        gridTemplateColumns: {
                            xs: "1fr", // 1 column on extra-small screens
                            sm: "repeat(2, 1fr)", // 2 columns on small
                            md: "repeat(3, 1fr)", // 3 columns on medium and up
                        },
                    }}
                >
                    {data?.map((r: Restaurant) => (
                        <Card key={r.restaurantId} elevation={1} sx={{ borderRadius: 2 }}>
                            <CardActionArea>
                                <CardMedia
                                    component="img"
                                    height="160"
                                    image={
                                        r.pictures?.[0] ||
                                        "https://via.placeholder.com/400x200?text=No+Image"
                                    }
                                    alt={r.name}
                                />
                                <CardContent>
                                    <Typography variant="h6">{r.name}</Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {r.cuisineType} • {r.city}
                                    </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    ))}
                </Box>

                {/* Filter Dialog */}
                <Dialog
                    open={filtersOpen}
                    onClose={() => setFiltersOpen(false)}
                    fullWidth
                    maxWidth="xs"
                >
                    <DialogTitle>Filter Restaurants</DialogTitle>
                    <DialogContent>
                        <Stack spacing={2} mt={1}>
                            <TextField
                                select
                                label="Cuisine Type"
                                value={selectedCuisine}
                                onChange={(e) => setSelectedCuisine(e.target.value)}
                                fullWidth
                            >
                                <MenuItem value="">All</MenuItem>
                                <MenuItem value="Italian">Italian</MenuItem>
                                <MenuItem value="French">French</MenuItem>
                                <MenuItem value="Japanese">Japanese</MenuItem>
                            </TextField>

                            <TextField select label="Price Range" value="">
                                <MenuItem value="">All</MenuItem>
                                <MenuItem value="€">Cheap</MenuItem>
                                <MenuItem value="€€">Regular</MenuItem>
                                <MenuItem value="€€€">Expensive</MenuItem>
                                <MenuItem value="€€€€">Premium</MenuItem>
                            </TextField>

                            <TextField select label="Distance" value="">
                                <MenuItem value="">Any</MenuItem>
                                <MenuItem value="1">Within 1 km</MenuItem>
                                <MenuItem value="5">Within 5 km</MenuItem>
                                <MenuItem value="10">Within 10 km</MenuItem>
                            </TextField>

                            <TextField select label="Delivery Time" value="">
                                <MenuItem value="">Any</MenuItem>
                                <MenuItem value="15">Under 15 min</MenuItem>
                                <MenuItem value="30">Under 30 min</MenuItem>
                                <MenuItem value="45">Under 45 min</MenuItem>
                            </TextField>

                            <Button
                                variant="contained"
                                sx={{ borderRadius: 2 }}
                                onClick={() => setFiltersOpen(false)}
                            >
                                Apply Filters
                            </Button>
                        </Stack>
                    </DialogContent>
                </Dialog>
            </Box>
        </Box>
    );
}
