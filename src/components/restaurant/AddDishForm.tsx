import { useForm } from "react-hook-form";
import {
    Button,
    Stack,
    TextField,
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Chip,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addDish } from "../../services/restaurant/DishService";
import { DISH_TAGS } from "../../constants/DishTags";

interface AddDishFormProps {
    open: boolean;
    onClose: () => void;
    restaurantId: string;
}

interface AddDishFormInputs {
    restaurantId: string;
    name: string;
    description: string;
    price: number;
    pictureUrl: string;
    tags: string[]; // array of selected tags
    dishType: string;
}

export default function AddDishForm({ open, onClose, restaurantId }: AddDishFormProps) {
    const queryClient = useQueryClient();

    const { register, handleSubmit, reset, watch, setValue } = useForm<AddDishFormInputs>({
        defaultValues: {
            restaurantId,
            pictureUrl: "noPic",
            tags: [],
        },
    });

    const watchedValues = watch();

    const toggleTag = (tag: string) => {
        const currentTags = watchedValues.tags || [];
        if (currentTags.includes(tag)) {
            setValue("tags", currentTags.filter((t: string) => t !== tag));
        } else {
            setValue("tags", [...currentTags, tag]);
        }
    };

    const mutation = useMutation({
        mutationFn: (data: AddDishFormInputs) =>
            addDish({ ...data, tags: (data.tags || []).join(",") }), // convert array to comma-separated string
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["dishes"] });
            reset({ restaurantId, pictureUrl: "noPic", tags: [] });
            onClose();
        },
    });

    const onSubmit = (data: AddDishFormInputs) => {
        mutation.mutate(data);
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Add New Dish</DialogTitle>
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogContent>
                    <Stack spacing={2}>
                        <TextField
                            label="Name"
                            {...register("name", { required: true })}
                            fullWidth
                        />
                        <TextField
                            label="Description"
                            {...register("description")}
                            multiline
                            rows={3}
                            fullWidth
                        />
                        <TextField
                            label="Price (€)"
                            type="number"
                            inputProps={{ step: "0.01" }}
                            {...register("price", { required: true, min: 0 })}
                            fullWidth
                        />
                        <TextField
                            label="Picture URL"
                            {...register("pictureUrl")}
                            fullWidth
                        />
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
                        <TextField
                            label="Dish Type"
                            select
                            {...register("dishType", { required: true })}
                            fullWidth
                        >
                            <MenuItem value="STARTER">Starter</MenuItem>
                            <MenuItem value="MAIN">Main</MenuItem>
                            <MenuItem value="DESSERT">Dessert</MenuItem>
                        </TextField>
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Cancel</Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={mutation.isPending}
                    >
                        Add Dish
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}
