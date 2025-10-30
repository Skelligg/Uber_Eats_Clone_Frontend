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
} from "@mui/material";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import { useState } from "react";
import { useBasket } from "../../context/BasketContext";
import { useNavigate } from "react-router-dom";

export default function BasketMenu() {
    const { items, totalItems, totalPrice, removeItem } = useBasket();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const navigate = useNavigate();

    const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => setAnchorEl(e.currentTarget);
    const handleClose = () => setAnchorEl(null);

    const handleCheckout = () => {
        handleClose();
        if (items.length > 0) {
            const restaurantId = items[0].restaurantId;
            navigate("/checkout", { state: { restaurantId } });
        }
    };

    return (
        <>
            <IconButton onClick={handleOpen} color="inherit">
                <Badge badgeContent={totalItems} color="primary">
                    <ShoppingBasketIcon fontSize="large" />
                </Badge>
            </IconButton>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                slotProps={{
                    paper: {
                        sx: {width: 300, p: 1}
                    }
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
        </>
    );
}
