import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Stack,
    Typography,
    Chip, MenuItem,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { saveDishDraft, publishDish } from "../../services/restaurant/DishService";
import { DISH_TAGS } from "../../constants/DishTags";

interface EditDishFormProps {
    open: boolean;
    onClose: () => void;
    dishId: string;
    restaurantId: string;
    initialData: any;
    hasDraft: boolean;
}

export default function EditDishForm({
                                         open,
                                         onClose,
                                         dishId,
                                         restaurantId,
                                         initialData,
                                         hasDraft,
                                     }: EditDishFormProps) {
    const queryClient = useQueryClient();

    const initialTags = initialData?.tags
        ? initialData.tags.split(",").map((t: string) => t.toUpperCase().trim())
        : [];

    const { register, handleSubmit, watch, reset, setValue } = useForm({
        defaultValues: {
            ...initialData,
            tags: initialTags,
        },
    });

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [isPublishing, setIsPublishing] = useState(false);

    // Reset form whenever initialData changes
    useEffect(() => {
        reset({
            ...initialData,
            tags: initialData?.tags
                ? initialData.tags.split(",").map((t: string) => t.toUpperCase().trim())
                : [],
        });
    }, [initialData, reset]);

    const watchedValues = watch();

    const isChanged = useMemo(() => {
        const tagsChanged =
            (initialData?.tags?.split(",") || []).sort().join(",") !==
            (watchedValues.tags || []).sort().join(",");
        return (
            Object.keys(initialData || {}).some(
                (key) => key !== "tags" && watchedValues[key] !== initialData[key]
            ) || tagsChanged
        );
    }, [watchedValues, initialData]);

    const onSubmit = async (data: any) => {
        try {
            await saveDishDraft(restaurantId, dishId, {
                ...data,
                tags: (data.tags || []).join(","), // convert array to comma-separated string
            });
            queryClient.invalidateQueries({ queryKey: ["dishes", restaurantId] });
            onClose();
        } catch (error) {
            console.error("Failed to update dish draft:", error);
        }
    };

    const handlePublish = async () => {
        setIsPublishing(true);
        try {
            await publishDish(restaurantId, dishId);
            queryClient.invalidateQueries({ queryKey: ["dishes", restaurantId] });
            setConfirmOpen(false);
            onClose();
        } catch (err) {
            console.error("Failed to publish dish:", err);
        } finally {
            setIsPublishing(false);
        }
    };

    // Toggle tag selection
    const toggleTag = (tag: string) => {
        const currentTags = watchedValues.tags || [];
        if (currentTags.includes(tag)) {
            setValue("tags", currentTags.filter((t: string) => t !== tag));
        } else {
            setValue("tags", [...currentTags, tag]);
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
                        label="Dish Type"
                        select
                        {...register("dishType", { required: true })}
                        fullWidth
                        defaultValue={initialData?.dishType || ""}
                    >
                        <MenuItem value="STARTER">Starter</MenuItem>
                        <MenuItem value="MAIN">Main</MenuItem>
                        <MenuItem value="DESSERT">Dessert</MenuItem>
                    </TextField>

                    <Stack direction="row" spacing={1} flexWrap="wrap">
                        {DISH_TAGS.map((tag) => (
                            <Chip
                                key={tag}
                                label={tag}
                                clickable
                                color={(watchedValues.tags || []).includes(tag) ? "primary" : "default"}
                                onClick={() => toggleTag(tag)}
                            />
                        ))}
                    </Stack>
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

                {hasDraft && (
                    <>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => setConfirmOpen(true)}
                            disabled={isPublishing}
                        >
                            Publish Draft
                        </Button>

                        <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
                            <DialogTitle>Publish Draft?</DialogTitle>
                            <DialogContent>
                                <Typography>
                                    Publishing will overwrite the current published version. Are you sure you want to continue?
                                </Typography>
                            </DialogContent>
                            <DialogActions>
                                <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
                                <Button
                                    color="error"
                                    onClick={handlePublish}
                                    disabled={isPublishing}
                                >
                                    Publish
                                </Button>
                            </DialogActions>
                        </Dialog>
                    </>
                )}
            </DialogActions>
        </Dialog>
    );
}
