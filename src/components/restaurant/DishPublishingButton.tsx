import { Button, Dialog, DialogTitle, DialogContent, DialogActions, Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { publishDish, unpublishDish } from "../../services/restaurant/DishService";

interface DishPublishingButtonProps {
    restaurantId: string;
    dishId: string;
    isPublished: boolean;
    hasDraftVersion: boolean;
}

export default function DishPublishingButton({ restaurantId, dishId, isPublished, hasDraftVersion }: DishPublishingButtonProps) {
    const queryClient = useQueryClient();
    const [confirmOpen, setConfirmOpen] = useState(false);

    const publishMutation = useMutation({
        mutationFn: () => publishDish(restaurantId, dishId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["dishes"] });
        },
        onError: (error: any) => {
            const message = error.response?.data?.error || "Something went wrong";
            alert(message);
        },
    });

    const unpublishMutation = useMutation({
        mutationFn: () => unpublishDish(restaurantId, dishId),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["dishes"] }),
    });

    const handleClick = () => {
        if (isPublished && hasDraftVersion) {
            setConfirmOpen(true);
        } else {
            handleAction();
        }
    };

    const handleAction = () => {
        if (isPublished) {
            unpublishMutation.mutate();
        } else {
            publishMutation.mutate();
        }
        setConfirmOpen(false);
    };

    return (
        <>
            <Button
                variant="contained"
                color={isPublished ? "warning" : "primary"}
                onClick={handleClick}
                disabled={publishMutation.isPending || unpublishMutation.isPending}
            >
                {isPublished ? "Unpublish" : "Publish"}
            </Button>

            {/* Confirmation Dialog */}
            <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
                <DialogTitle>Overwrite Draft?</DialogTitle>
                <DialogContent>
                    <Typography>
                        Unpublishing will overwrite your existing draft with the current published version.
                        Are you sure you want to continue?
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
                    <Button color="error" onClick={handleAction}>Unpublish</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
