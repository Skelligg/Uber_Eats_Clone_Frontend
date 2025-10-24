import { Card, CardContent, Typography } from "@mui/material";

interface Props {
    title: string;
    value: string;
}

export default function OverviewCard({ title, value }: Props) {
    return (
        <Card elevation={2}>
            <CardContent>
                <Typography variant="subtitle2" color="text.secondary">
                    {title}
                </Typography>
                <Typography variant="h5" fontWeight={600}>
                    {value}
                </Typography>
            </CardContent>
        </Card>
    );
}
