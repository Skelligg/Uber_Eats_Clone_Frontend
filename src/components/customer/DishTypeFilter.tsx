import { Stack, Button } from "@mui/material";
import { DISH_TYPES } from "../../constants/DishTypes";

interface Props {
    selectedType: string | null;
    setSelectedType: (type: string | null) => void;
}

export default function DishTypeFilter({ selectedType, setSelectedType }: Props) {
    return (
        <Stack direction="row" spacing={1} mb={2} flexWrap="wrap">
            <Button
                variant={selectedType === null ? "contained" : "outlined"}
                onClick={() => setSelectedType(null)}
            >
                All
            </Button>
            {DISH_TYPES.map((type) => (
                <Button
                    key={type}
                    variant={selectedType === type ? "contained" : "outlined"}
                    onClick={() => setSelectedType(type)}
                >
                    {type.charAt(0) + type.slice(1).toLowerCase()}
                </Button>
            ))}
        </Stack>
    );
}
