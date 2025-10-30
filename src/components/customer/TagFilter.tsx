import { Stack, Chip } from "@mui/material";
import { DISH_TAGS } from "../../constants/DishTags.ts";

interface Props {
    selectedTags: string[];
    setSelectedTags: (tags: string[]) => void;
}

export default function TagFilter({ selectedTags, setSelectedTags }: Props) {
    const toggleTag = (tag: string) => {
        if (selectedTags.includes(tag)) {
            setSelectedTags(selectedTags.filter((t) => t !== tag));
        } else {
            setSelectedTags([...selectedTags, tag]);
        }
    };

    return (
        <Stack direction="row" spacing={1} mb={2} flexWrap="wrap">
            {DISH_TAGS.map((tag) => (
                <Chip
                    key={tag}
                    label={tag}
                    clickable
                    color={selectedTags.includes(tag) ? "primary" : "default"}
                    onClick={() => toggleTag(tag)}
                />
            ))}
        </Stack>
    );
}
