import {
    Box,
    Button,
    Card,
    CardContent,
    CardMedia,
    Chip,
    Stack,
    Typography,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from "@mui/material";
import type { Dish } from "../../model/restaurant/Dish";
import EditDishForm from "./EditDishForm.tsx";
import DishPublishingButton from "./DishPublishingButton.tsx";
import { useState } from "react";

interface DishCardProps {
    dish: Dish;
    restaurantId: string;
    onToggleStock: (dish: Dish) => void;
}

export default function DishCard({ dish, restaurantId, onToggleStock }: DishCardProps) {
    const [editingDish, setEditingDish] = useState<{
        dishId: string;
        initialData: any;
        hasDraft: boolean;
    } | null>(null);

    const [confirmOpen, setConfirmOpen] = useState(false);

    const isPublished = dish.state === "PUBLISHED" || dish.state === "OUT_OF_STOCK";
    const isOutOfStock = dish.state === "OUT_OF_STOCK";
    const displayVersion = isPublished || isOutOfStock ? dish.publishedVersion : dish.draftVersion;
    const initialEditData = dish.draftVersion || dish.publishedVersion;

    const handleConfirm = () => {
        onToggleStock(dish);
        setConfirmOpen(false);
    };

    return (
        <>
            <Card sx={{ mb: 2, display: "flex", height: 180, overflow: "hidden" }}>
                {displayVersion?.pictureUrl && (
                    <Box sx={{ flex: "0 0 180px", position: "relative", overflow: "hidden" }}>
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
                <CardContent sx={{ flex: 1, position: "relative", pr: 6 }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <Typography variant="h6">{displayVersion?.name}</Typography>
                        {isPublished && (
                            <Chip
                                label={isOutOfStock ? "Out of Stock" : "In Stock"}
                                color={isOutOfStock ? "error" : "success"}
                                variant="outlined"
                                size="small"
                                onClick={() => setConfirmOpen(true)}
                                sx={{
                                    cursor: "pointer",
                                    fontWeight: 500,
                                    "&:hover": { opacity: 0.8 },
                                }}
                            />
                        )}

                    </Stack>

                    <Chip
                        label={isPublished || isOutOfStock ? "PUBLISHED" : dish.state}
                        color={isPublished || isOutOfStock ? "success" : "default"}
                        sx={{ position: "absolute", top: 8, right: 8 }}
                    />

                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                        {displayVersion?.dishType} • €{displayVersion?.price}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                        {displayVersion?.description}
                    </Typography>
                    <Box sx={{ mt: 1 }}>
                        <Button
                            variant="outlined"
                            color="primary"
                            onClick={() =>
                                setEditingDish({
                                    dishId: dish.dishId,
                                    initialData: initialEditData,
                                    hasDraft: !!dish.draftVersion,
                                })
                            }
                        >
                            {dish.draftVersion ? "Edit Draft" : "Edit"}
                        </Button>
                    </Box>

                    {editingDish && (
                        <EditDishForm
                            open={!!editingDish}
                            onClose={() => setEditingDish(null)}
                            dishId={editingDish.dishId}
                            restaurantId={restaurantId}
                            initialData={editingDish.initialData}
                            hasDraft={editingDish.hasDraft}
                        />
                    )}

                    <Box sx={{ position: "absolute", bottom: 8, right: 8 }}>
                        <DishPublishingButton
                            restaurantId={restaurantId}
                            dishId={dish.dishId}
                            isPublished={isPublished}
                            hasDraftVersion={!!dish.draftVersion}
                        />
                    </Box>
                </CardContent>
            </Card>

            {/* Confirmation Dialog */}
            <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
                <DialogTitle>
                    {isOutOfStock ? "Mark Dish as Available?" : "Mark Dish Out of Stock?"}
                </DialogTitle>
                <DialogContent>
                    <Typography>
                        {isOutOfStock
                            ? "This dish will be marked as available and can be ordered again."
                            : "This dish will be marked out of stock and customers won’t be able to order it temporarily."}
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
                    <Button
                        color={isOutOfStock ? "success" : "error"}
                        onClick={handleConfirm}
                    >
                        {isOutOfStock ? "Mark Available" : "Mark Out of Stock"}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
