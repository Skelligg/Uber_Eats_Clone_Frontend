import { useState } from "react";
import { Button, Menu, MenuItem } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { applyPendingDishes } from "../../services/restaurant/DishService";
import ScheduleDishesForm from "./ScheduleDishesForm";

interface DishOptionsButtonProps {
    restaurantId: string;
}

export default function DishOptionsButton({ restaurantId }: DishOptionsButtonProps) {
    const queryClient = useQueryClient();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [scheduleOpen, setScheduleOpen] = useState(false);

    const applyPendingMutation = useMutation({
        mutationFn: () => applyPendingDishes(restaurantId),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["dishes", restaurantId] }),    });

    const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleMenuClose = () => setAnchorEl(null);

    return (
        <>
            <Button
                variant="contained"
                onClick={handleMenuOpen}
                sx={{
                    backgroundColor: "grey.300",
                    color: "text.primary",
                    "&:hover": { backgroundColor: "grey.400" },
                }}
            >
                Options
            </Button>
            <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={handleMenuClose}>
                <MenuItem
                    onClick={() => {
                        handleMenuClose();
                        applyPendingMutation.mutate();
                    }}
                >
                    {applyPendingMutation.status === "pending" ? "Applying..." : "Apply Pending"}
                </MenuItem>
                <MenuItem
                    onClick={() => {
                        handleMenuClose();
                        setScheduleOpen(true);
                    }}
                >
                    Schedule Dishes
                </MenuItem>
            </Menu>

            <ScheduleDishesForm
                open={scheduleOpen}
                onClose={() => setScheduleOpen(false)}
                restaurantId={restaurantId}
            />
        </>
    );
}
