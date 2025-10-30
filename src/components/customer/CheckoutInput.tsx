import { Controller } from "react-hook-form";
import { TextField, Box } from "@mui/material";

export default function CheckoutInput({ control, name, label, error, rules }: any) {
    return (
        <Box sx={{ mb: 2 }}>
            <Controller
                name={name}
                control={control}
                rules={rules}
                render={({ field }) => (
                    <TextField
                        {...field}
                        label={label}
                        fullWidth
                        error={!!error}
                        helperText={error?.message}
                    />
                )}
            />
        </Box>
    );
}
