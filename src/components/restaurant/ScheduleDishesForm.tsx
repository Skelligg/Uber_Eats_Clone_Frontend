import { useForm, Controller } from "react-hook-form";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Stack,
    Checkbox,
    TextField,
    Radio,
    RadioGroup,
    FormLabel,
    FormControlLabel,
    Card,
    CardContent,
    Typography,
    Divider,
} from "@mui/material";
import { useMutation, useQuery } from "@tanstack/react-query";
import { fetchDishes, scheduleDishes } from "../../services/restaurant/DishService";
import type { Dish } from "../../model/restaurant/Dish";

interface ScheduleDishesFormProps {
    open: boolean;
    onClose: () => void;
    restaurantId: string;
}

interface FormValues {
    dishIds: string[];
    stateToBecome: "PUBLISHED" | "UNPUBLISHED";
    publicationTime: string;
}

export default function ScheduleDishesForm({ open, onClose, restaurantId }: ScheduleDishesFormProps) {
    const { data: dishes, isLoading, error } = useQuery<Dish[]>({
        queryKey: ["dishes", restaurantId],
        queryFn: () => fetchDishes(restaurantId!),
        enabled: !!restaurantId,
    });

    const { control, handleSubmit, watch, setValue } = useForm<FormValues>({
        defaultValues: {
            dishIds: [],
            stateToBecome: "PUBLISHED",
            publicationTime: new Date().toISOString().slice(0, 16),
        },
    });

    const watchedDishIds = watch("dishIds");

    const mutation = useMutation({
        mutationFn: (data: FormValues) => scheduleDishes({ ...data, restaurantId }),
        onSuccess: onClose,
    });

    const toggleDish = (dishId: string) => {
        const current = watchedDishIds || [];
        const newValue = current.includes(dishId)
            ? current.filter((id) => id !== dishId)
            : [...current, dishId];
        setValue("dishIds", newValue);
    };

    const onSubmit = (data: FormValues) => mutation.mutate(data);

    if (isLoading) return <div>Loading dishes...</div>;
    if (error) return <div>Error loading dishes</div>;

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Schedule Dishes</DialogTitle>
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogContent>
                    <Stack spacing={3}>
                        <div>
                            <FormLabel sx={{ mb: 1, fontWeight: 600 }}>Select Dishes</FormLabel>
                            <Stack spacing={1.5}>
                                {dishes?.map((d) => {
                                    const name = d.draftVersion?.name || d.publishedVersion?.name || "Unnamed dish";
                                    const price = d.draftVersion?.price || d.publishedVersion?.price;
                                    const isChecked = watchedDishIds.includes(d.dishId);

                                    return (
                                        <Card
                                            key={d.dishId}
                                            variant="outlined"
                                            sx={{
                                                borderColor: isChecked ? "primary.main" : "grey.300",
                                                transition: "border-color 0.2s ease",
                                                "&:hover": { borderColor: "primary.light", backgroundColor: "grey.50" },
                                            }}
                                        >
                                            <CardContent
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "space-between",
                                                    py: 1.5,
                                                    "&:last-child": { pb: 1.5 },
                                                }}
                                            >
                                                <Stack direction="row" alignItems="center" spacing={2}>
                                                    <Checkbox
                                                        checked={isChecked}
                                                        onChange={() => toggleDish(d.dishId)}
                                                    />
                                                    <div>
                                                        <Typography variant="subtitle1" fontWeight={600}>
                                                            {name}
                                                        </Typography>
                                                        <Typography variant="body2" color="text.secondary">
                                                            {price ? `€${price.toFixed(2)}` : "No price available"}
                                                        </Typography>
                                                    </div>
                                                </Stack>
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                            </Stack>
                        </div>

                        <Divider />

                        <Controller
                            name="stateToBecome"
                            control={control}
                            render={({ field }) => (
                                <RadioGroup row {...field}>
                                    <FormControlLabel value="PUBLISHED" control={<Radio />} label="Publish" />
                                    <FormControlLabel value="UNPUBLISHED" control={<Radio />} label="Unpublish" />
                                </RadioGroup>
                            )}
                        />

                        <Controller
                            name="publicationTime"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    label="Publication Time"
                                    type="datetime-local"
                                    {...field}
                                    fullWidth
                                    InputLabelProps={{ shrink: true }}
                                />
                            )}
                        />
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Cancel</Button>
                    <Button type="submit" variant="contained" disabled={mutation.isPending}>
                        {mutation.isPending ? "Scheduling..." : "Schedule"}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}
