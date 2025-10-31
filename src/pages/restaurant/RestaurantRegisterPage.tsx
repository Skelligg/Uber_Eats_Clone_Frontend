import { useContext } from "react";
import { useForm, Controller } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import {
    Box,
    Button,
    Card,
    CardContent,
    Stack,
    TextField,
    Typography,
    MenuItem,
    FormGroup,
    FormControlLabel,
    Checkbox,
} from "@mui/material";
import { createRestaurant } from "../../services/restaurant/RestaurantService.ts";
import SecurityContext from "../../context/SecurityContext";
import { DAYS} from "../../constants/DaysConst.ts";
import {CUISINE_TYPES} from "../../constants/RestaurantFiltering.ts";
import type {CuisineType, Day} from "../../model/restaurant/Restaurant.ts";
import { useNavigate } from "react-router-dom";

type RestaurantForm = {
    name: string;
    emailAddress: string;
    street: string;
    number: string;
    postalCode: string;
    city: string;
    country: string;
    pictures: string;
    cuisineType: string;
    minPrepTime: number;
    maxPrepTime: number;
    openingTime: string;
    closingTime: string;
    openDays: string[];
};

export default function RestaurantRegisterPage() {
    const { loggedInOwner } = useContext(SecurityContext);
    const navigate = useNavigate();
    const { logout } = useContext(SecurityContext);

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<RestaurantForm>({
        defaultValues: {
            openDays: [],
        },
    });

    const mutation = useMutation({
        mutationFn: createRestaurant,
        onSuccess: () => {
            navigate("/owner/dashboard");
        },
        onError: (err: any) => {
            console.error(err);
        },
    });

    const onSubmit = (data: RestaurantForm) => {
        const restaurant = {
            ownerName: loggedInOwner?.name ?? "Unknown Owner",
            // ownerId will be handled by backend using Keycloak token
            name: data.name,
            emailAddress: data.emailAddress,
            address: {
                street: data.street,
                number: data.number,
                postalCode: data.postalCode,
                city: data.city,
                country: data.country,
            },
            pictures: [data.pictures],
            cuisineType: data.cuisineType as CuisineType,
            minPrepTime: data.minPrepTime,
            maxPrepTime: data.maxPrepTime,
            openingTime: data.openingTime,
            closingTime: data.closingTime,
            openDays: data.openDays as Day[],
        };
        mutation.mutate(restaurant as any);
    };

    return (

        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "#f8fafc",
                p: 3,
            }}
        >
            <Button
                variant="outlined"
                color="error"
                onClick={logout}
                sx={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    textTransform: "none",
                }}
            >
                Logout
            </Button>
            <Card sx={{ maxWidth: 600, width: "100%", borderRadius: 3, boxShadow: 3 }}>
                <CardContent>
                    <Typography variant="h5" mb={2}>
                        Register Your Restaurant
                    </Typography>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Stack spacing={2}>
                            {/* Name */}
                            <Controller
                                name="name"
                                control={control}
                                rules={{ required: "Restaurant name is required" }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Restaurant Name"
                                        error={!!errors.name}
                                        helperText={errors.name?.message}
                                    />
                                )}
                            />

                            {/* Email */}
                            <Controller
                                name="emailAddress"
                                control={control}
                                rules={{
                                    required: "Email address is required",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Invalid email format",
                                    },
                                }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Email Address"
                                        error={!!errors.emailAddress}
                                        helperText={errors.emailAddress?.message}
                                    />
                                )}
                            />

                            {/* Address fields */}
                            <Controller
                                name="street"
                                control={control}
                                rules={{ required: "Street is required" }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Street"
                                        error={!!errors.street}
                                        helperText={errors.street?.message}
                                    />
                                )}
                            />

                            <Controller
                                name="number"
                                control={control}
                                rules={{ required: "House number is required" }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Number"
                                        error={!!errors.number}
                                        helperText={errors.number?.message}
                                    />
                                )}
                            />

                            <Controller
                                name="postalCode"
                                control={control}
                                rules={{ required: "Postal code is required" }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Postal Code"
                                        error={!!errors.postalCode}
                                        helperText={errors.postalCode?.message}
                                    />
                                )}
                            />

                            <Controller
                                name="city"
                                control={control}
                                rules={{ required: "City is required" }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="City"
                                        error={!!errors.city}
                                        helperText={errors.city?.message}
                                    />
                                )}
                            />

                            <Controller
                                name="country"
                                control={control}
                                rules={{ required: "Country is required" }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Country"
                                        error={!!errors.country}
                                        helperText={errors.country?.message}
                                    />
                                )}
                            />

                            {/* Cuisine Type */}
                            <Controller
                                name="cuisineType"
                                control={control}
                                rules={{ required: "Cuisine type is required" }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        select
                                        label="Cuisine Type"
                                        error={!!errors.cuisineType}
                                        helperText={errors.cuisineType?.message}
                                    >
                                        {CUISINE_TYPES.map((type) => (
                                            <MenuItem key={type} value={type}>
                                                {type}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                )}
                            />

                            {/* Prep times */}
                            <Controller
                                name="minPrepTime"
                                control={control}
                                rules={{ required: "Minimum prep time required" }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Min Prep Time (minutes)"
                                        type="number"
                                        error={!!errors.minPrepTime}
                                        helperText={errors.minPrepTime?.message}
                                    />
                                )}
                            />

                            <Controller
                                name="maxPrepTime"
                                control={control}
                                rules={{ required: "Maximum prep time required" }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Max Prep Time (minutes)"
                                        type="number"
                                        error={!!errors.maxPrepTime}
                                        helperText={errors.maxPrepTime?.message}
                                    />
                                )}
                            />

                            {/* Opening/Closing times */}
                            <Controller
                                name="openingTime"
                                control={control}
                                rules={{ required: "Opening time required" }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Opening Time"
                                        type="time"
                                        InputLabelProps={{ shrink: true }}
                                        error={!!errors.openingTime}
                                        helperText={errors.openingTime?.message}
                                    />
                                )}
                            />

                            <Controller
                                name="closingTime"
                                control={control}
                                rules={{ required: "Closing time required" }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Closing Time"
                                        type="time"
                                        InputLabelProps={{ shrink: true }}
                                        error={!!errors.closingTime}
                                        helperText={errors.closingTime?.message}
                                    />
                                )}
                            />

                            {/* Pictures */}
                            <Controller
                                name="pictures"
                                control={control}
                                rules={{ required: "Picture URL is required" }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Picture URL"
                                        error={!!errors.pictures}
                                        helperText={errors.pictures?.message}
                                    />
                                )}
                            />

                            {/* Open Days */}
                            <Typography variant="subtitle1">Open Days</Typography>
                            <Controller
                                name="openDays"
                                control={control}
                                render={({ field }) => (
                                    <FormGroup>
                                        {DAYS.map((day) => (
                                            <FormControlLabel
                                                key={day}
                                                control={
                                                    <Checkbox
                                                        checked={field.value.includes(day)}
                                                        onChange={(e) => {
                                                            if (e.target.checked) {
                                                                field.onChange([...field.value, day]);
                                                            } else {
                                                                field.onChange(
                                                                    field.value.filter((d) => d !== day)
                                                                );
                                                            }
                                                        }}
                                                    />
                                                }
                                                label={day}
                                            />
                                        ))}
                                    </FormGroup>
                                )}
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                disabled={mutation.isPending}
                            >
                                {mutation.isPending ? "Registering..." : "Register Restaurant"}
                            </Button>
                        </Stack>
                    </form>
                </CardContent>
            </Card>
        </Box>
    );
}
