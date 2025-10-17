import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    palette: {
        background: {
            default: "#f9fafb",
        },
        text: {
            primary: "#1e293b",
            secondary: "#64748b",
        },
        primary: {
            main: "#1e293b",
        },
    },
    typography: {
        fontFamily: "'Inter', 'Roboto', sans-serif",
        button: { textTransform: "none" },
    },
    shape: {
        borderRadius: 12,
    },
});
