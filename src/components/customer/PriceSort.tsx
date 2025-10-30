import { useState } from "react";
import { Card, Box, Typography, Menu, MenuItem } from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

interface Props {
    sortOrder: "asc" | "desc" | null;
    setSortOrder: (order: "asc" | "desc" | null) => void;
}

export default function PriceSort({ sortOrder, setSortOrder }: Props) {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleSelect = (order: "asc" | "desc" | null) => {
        setSortOrder(order);
        handleClose();
    };

    return (
        <Card variant="outlined" sx={{ cursor: "pointer" }}>
            <Box sx={{ display: "flex", alignItems: "center", px: 2, py: 1 }} onClick={handleClick}>
                <Typography variant="body1" fontWeight={600} mr={1}>
                    Sort
                </Typography>
                {sortOrder && (
                    <Typography variant="body2" color="text.secondary">
                        {sortOrder === "asc" ? "Price ↑" : "Price ↓"}
                    </Typography>
                )}
                <ArrowDropDownIcon />
            </Box>

            <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
                <MenuItem onClick={() => handleSelect("asc")}>Price: Low to High</MenuItem>
                <MenuItem onClick={() => handleSelect("desc")}>Price: High to Low</MenuItem>
                <MenuItem onClick={() => handleSelect(null)}>Clear</MenuItem>
            </Menu>
        </Card>
    );
}
