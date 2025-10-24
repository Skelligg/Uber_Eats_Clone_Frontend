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
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addDish } from "../../services/restaurant/DishService";

interface AddDishFormProps {
    open: boolean;
    onClose: () => void;
}

interface AddDishFormInputs {
    restaurantId: string;
    name: string;
    description: string;
    price: number;
    pictureUrl: string;
    tags: string;
    dishType: string;
}

export default function AddDishForm({ open, onClose }: AddDishFormProps) {
    const queryClient = useQueryClient();

    const { register, handleSubmit, reset } = useForm<AddDishFormInputs>({
        defaultValues: {
            restaurantId: "11111111-1111-1111-1111-111111111111",
            pictureUrl: "noPic",
        },
    });

    const mutation = useMutation({
        mutationFn: addDish,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["dishes"] });
            reset();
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
                        <TextField
                            label="Tags (comma separated)"
                            {...register("tags")}
                            fullWidth
                        />
                        <TextField
                            label="Dish Type"
                            select
                            {...register("dishType", { required: true })}
                            fullWidth
                        >
                            <MenuItem value="MAIN">Main</MenuItem>
                            <MenuItem value="DESSERT">Dessert</MenuItem>
                            <MenuItem value="SIDE">Side</MenuItem>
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
