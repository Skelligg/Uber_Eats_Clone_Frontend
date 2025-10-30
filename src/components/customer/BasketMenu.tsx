import {
    IconButton,
    Badge,
    Menu,
    MenuItem,
    Typography,
    Box,
    Button,
    Divider,
    ListItemText,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from "@mui/material";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import { useState } from "react";
import { useBasket } from "../../context/BasketContext";
import { useNavigate } from "react-router-dom";
import { fetchRestaurantDishes } from "../../services/customer/RestaurantProjectionService";
import type { PublishedDish } from "../../model/customer/PublishedDish";

export default function BasketMenu() {
    const { items, totalItems, totalPrice, removeItem } = useBasket();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [outOfStockItems, setOutOfStockItems] = useState<PublishedDish[]>([]);
    const navigate = useNavigate();

    const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => setAnchorEl(e.currentTarget);
    const handleClose = () => setAnchorEl(null);

    const handleCheckout = async () => {
        handleClose();

        if (items.length === 0) return;

        const restaurantId = items[0].restaurantId;
        try {
            const currentDishes = await fetchRestaurantDishes(restaurantId);

            const unavailable = items
                .map((i) => currentDishes.find((d) => d.dishId === i.dish.dishId))
                .filter((dish) => dish && dish.dishState === "OUT_OF_STOCK") as PublishedDish[];

            if (unavailable.length > 0) {
                setOutOfStockItems(unavailable);
                setDialogOpen(true);
                return;
            }

            localStorage.setItem("basket", JSON.stringify(items));
            localStorage.setItem("basketRestaurantId", restaurantId);
            navigate("/checkout", { state: { restaurantId } });
        } catch (error) {
            console.error("Failed to verify dish availability:", error);
        }
    };

    return (
        <>
            {/* Basket icon */}
            <IconButton onClick={handleOpen} color="inherit">
                <Badge badgeContent={totalItems} color="primary">
                    <ShoppingBasketIcon fontSize="large" />
                </Badge>
            </IconButton>

            {/* Basket dropdown */}
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                slotProps={{
                    paper: {
                        sx: { width: 300, p: 1 },
                    },
                }}
            >
                <Typography variant="h6" sx={{ px: 2, pb: 1 }}>
                    Basket
                </Typography>
                <Divider />

                {items.length === 0 && (
                    <Typography sx={{ px: 2, py: 2 }} color="text.secondary">
                        No items added
                    </Typography>
                )}

                {items.map((item) => (
                    <MenuItem key={item.dish.dishId}>
                        <ListItemText
                            primary={`${item.dish.name} × ${item.quantity}`}
                            secondary={`€${(item.dish.price * item.quantity).toFixed(2)}`}
                        />
                        <Button
                            size="small"
                            color="error"
                            onClick={() => removeItem(item.dish.dishId)}
                        >
                            Remove
                        </Button>
                    </MenuItem>
                ))}

                {items.length > 0 && (
                    <Box>
                        <Divider sx={{ my: 1 }} />
                        <Box sx={{ px: 2, pb: 1 }}>
                            <Typography fontWeight={600}>
                                Total: €{totalPrice.toFixed(2)}
                            </Typography>
                        </Box>
                        <Box sx={{ px: 2, pb: 1 }}>
                            <Button
                                variant="contained"
                                color="primary"
                                fullWidth
                                onClick={handleCheckout}
                            >
                                Checkout
                            </Button>
                        </Box>
                    </Box>
                )}
            </Menu>

            {/* Out-of-stock dialog */}
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
                <DialogTitle>Unavailable items</DialogTitle>
                <DialogContent dividers>
                    <Typography gutterBottom>
                        The following dishes are currently out of stock:
                    </Typography>
                    <ul>
                        {outOfStockItems.map((dish) => (
                            <li key={dish.dishId}>{dish.name}</li>
                        ))}
                    </ul>
                    <Typography>Please remove these items to continue checkout.</Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDialogOpen(false)}>OK</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
