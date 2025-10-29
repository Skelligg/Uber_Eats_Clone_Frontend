import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Stack,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { useEffect, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { saveDishDraft } from "../../services/restaurant/DishService";

interface EditDishFormProps {
    open: boolean;
    onClose: () => void;
    dishId: string;
    restaurantId: string;
    initialData: any;
}

export default function EditDishForm({
                                         open,
                                         onClose,
                                         dishId,
                                         restaurantId,
                                         initialData,
                                     }: EditDishFormProps) {
    const queryClient = useQueryClient();

    const { register, handleSubmit, watch, reset } = useForm({
        defaultValues: initialData,
    });

    // Reset form when initialData changes (e.g., new dish selected)
    useEffect(() => {
        reset(initialData);
    }, [initialData, reset]);

    // Watch all fields for changes
    const watchedValues = watch();
    const isChanged = useMemo(() => {
        return Object.keys(initialData || {}).some(
            (key) => watchedValues[key] !== initialData[key]
        );
    }, [watchedValues, initialData]);

    const onSubmit = async (data: any) => {
        try {
            await saveDishDraft(restaurantId, dishId, data);

            // ✅ Invalidate the dishes query to refresh DishList
            queryClient.invalidateQueries({ queryKey: ["dishes", restaurantId] });

            onClose();
        } catch (error) {
            console.error("Failed to update dish draft:", error);
        }
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Edit Dish</DialogTitle>
            <DialogContent>
                <Stack spacing={2} sx={{ mt: 1 }}>
                    <TextField
                        label="Name"
                        {...register("name")}
                        fullWidth
                        defaultValue={initialData?.name || ""}
                    />
                    <TextField
                        label="Description"
                        {...register("description")}
                        fullWidth
                        defaultValue={initialData?.description || ""}
                    />
                    <TextField
                        label="Price"
                        type="number"
                        {...register("price")}
                        fullWidth
                        defaultValue={initialData?.price || ""}
                    />
                    <TextField
                        label="Picture URL"
                        {...register("pictureUrl")}
                        fullWidth
                        defaultValue={initialData?.pictureUrl || ""}
                    />
                    <TextField
                        label="Tags"
                        {...register("tags")}
                        fullWidth
                        defaultValue={initialData?.tags || ""}
                    />
                    <TextField
                        label="Dish Type"
                        {...register("dishType")}
                        fullWidth
                        defaultValue={initialData?.dishType || ""}
                    />
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button
                    onClick={handleSubmit(onSubmit)}
                    variant="contained"
                    disabled={!isChanged}
                >
                    Save Draft
                </Button>
            </DialogActions>
        </Dialog>
    );
}
