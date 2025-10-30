import { Stack, TextField, MenuItem } from "@mui/material";
import { CUISINE_TYPES, PRICE_RANGES } from "../../constants/RestaurantFiltering";

interface RestaurantFilterProps {
    selectedCuisine: string;
    onChangeCuisine: (value: string) => void;
    selectedPriceRange: string;
    onChangePriceRange: (value: string) => void;
}

export default function RestaurantFilter({
                                             selectedCuisine,
                                             onChangeCuisine,
                                             selectedPriceRange,
                                             onChangePriceRange,
                                         }: RestaurantFilterProps) {
    return (
        <Stack direction="row" spacing={2} mb={3}>
            {/* Cuisine Type */}
            <TextField
                select
                label="Cuisine Type"
                value={selectedCuisine}
                onChange={(e) => onChangeCuisine(e.target.value)}
                fullWidth
            >
                <MenuItem value="">All</MenuItem>
                {CUISINE_TYPES.map((type) => (
                    <MenuItem key={type} value={type}>
                        {type.charAt(0) + type.slice(1).toLowerCase()}
                    </MenuItem>
                ))}
            </TextField>

            {/* Price Range */}
            <TextField
                select
                label="Price Range"
                value={selectedPriceRange}
                onChange={(e) => onChangePriceRange(e.target.value)}
                fullWidth
            >
                <MenuItem value="">All</MenuItem>
                {PRICE_RANGES.map((range) => (
                    <MenuItem key={range} value={range}>
                        {range.charAt(0) + range.slice(1).toLowerCase()}
                    </MenuItem>
                ))}
            </TextField>
        </Stack>
    );
}
