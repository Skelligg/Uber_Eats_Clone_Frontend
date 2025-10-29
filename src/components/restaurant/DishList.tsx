import { useQuery } from "@tanstack/react-query";
import {
    Box,
    Typography,
    Button,
    Card,
    CardContent,
    Stack,
    CircularProgress,
    CardMedia,
    Chip,
} from "@mui/material";
import { fetchDishes } from "../../services/restaurant/DishService";
import type { Dish } from "../../model/restaurant/Dish";
import { useState } from "react";
import AddDishForm from "./AddDishForm";
import DishPublishingButton from "./DishPublishingButton.tsx";
import EditDishForm from "./EditDishForm.tsx";

interface DishListProps {
    restaurantId?: string;
}

export default function DishList({ restaurantId }: DishListProps) {
    const { data: dishes, isLoading, error } = useQuery<Dish[]>({
        queryKey: ["dishes", restaurantId],
        queryFn: () => fetchDishes(restaurantId!),
        enabled: !!restaurantId, // wait until restaurantId is defined
    });

    const [openForm, setOpenForm] = useState(false);

    const [editingDish, setEditingDish] = useState<{
        dishId: string;
        initialData: any;
    } | null>(null);

    if (!restaurantId) return <Typography>Loading restaurant...</Typography>;
    if (isLoading) return <CircularProgress />;
    if (error) return <Typography color="error">Error loading dishes</Typography>;

    return (
        <Box>
            {/* Header with Add button */}
            <Stack direction="row" justifyContent="space-between" mb={2}>
                <Typography variant="h6">Your Dishes</Typography>
                <Button variant="contained" onClick={() => setOpenForm(true)}>
                    Add Dish
                </Button>
            </Stack>

            <AddDishForm open={openForm} onClose={() => setOpenForm(false)} restaurantId={restaurantId} />


            {dishes?.map((d) => {
                const isPublished = d.state === "PUBLISHED";
                const displayVersion = isPublished ? d.publishedVersion : d.draftVersion;

                return (
                    <Card
                        key={d.dishId}
                        sx={{
                            mb: 2,
                            display: "flex",
                            height: 180,
                            overflow: "hidden",
                        }}
                    >
                        {/* Dish image */}
                        {displayVersion?.pictureUrl && (
                            <Box
                                sx={{
                                    flex: "0 0 180px",
                                    position: "relative",
                                    overflow: "hidden",
                                }}
                            >
                                <CardMedia
                                    component="img"
                                    image={displayVersion.pictureUrl}
                                    alt={displayVersion.name}
                                    sx={{
                                        position: "absolute",
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        top: 0,
                                        left: 0,
                                    }}
                                />
                            </Box>
                        )}

                        {/* Dish details */}
                        <CardContent
                            sx={{
                                flex: 1,
                                position: "relative", // allows absolute positioning inside
                                pr: 6, // leave some space on the right for buttons
                            }}
                        >
                            {/* Dish title */}
                            <Typography variant="h6" sx={{ pr: 10 }}>
                                {displayVersion?.name}
                            </Typography>

                            {/* Top-right: Status chip */}
                            <Chip
                                label={d.state}
                                color={isPublished ? "success" : "default"}
                                sx={{
                                    position: "absolute",
                                    top: 8,
                                    right: 8,
                                }}
                            />

                            {/* Description */}
                            <Typography color="text.secondary" sx={{ mt: 1 }}>
                                {displayVersion?.dishType} • €{displayVersion?.price}
                            </Typography>

                            <Typography variant="body2" sx={{ mt: 1 }}>
                                {displayVersion?.description}
                            </Typography>

                            {/* Draft version indicator */}
                            {isPublished && (
                                <Box sx={{ mt: 1 }}>
                                    <Button
                                        variant="outlined"
                                        color="primary"
                                        onClick={() => {
                                            setEditingDish({
                                                dishId: d.dishId,
                                                initialData: d.draftVersion || d.publishedVersion,
                                            });
                                        }}
                                    >
                                        {d.draftVersion ? "Edit Draft" : "Edit"}
                                    </Button>
                                </Box>
                            )}

                            {editingDish && (
                                <EditDishForm
                                    open={!!editingDish}
                                    onClose={() => setEditingDish(null)}
                                    dishId={editingDish.dishId}
                                    restaurantId={restaurantId}
                                    initialData={editingDish.initialData}
                                />
                            )}


                            {/* Bottom-right: Publish button */}
                            <Box
                                sx={{
                                    position: "absolute",
                                    bottom: 8,
                                    right: 8,
                                }}
                            >
                                <DishPublishingButton
                                    restaurantId={restaurantId}
                                    dishId={d.dishId}
                                    isPublished={isPublished}
                                    hasDraftVersion={!!d.draftVersion}
                                />
                            </Box>
                        </CardContent>
                    </Card>
                );
            })}
        </Box>
    );
}
