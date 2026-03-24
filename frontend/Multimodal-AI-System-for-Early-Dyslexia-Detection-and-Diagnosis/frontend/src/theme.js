import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#2D9CDB', // Light Blue
            contrastText: '#FFFFFF',
        },
        secondary: {
            main: '#56CCF2',
            contrastText: '#333333',
        },
        background: {
            default: '#F0F4F8',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#333333',
            secondary: '#555555',
        },
    },
    typography: {
        fontFamily: "'OpenDyslexic', 'Outfit', sans-serif",
        h1: {
            fontSize: '2.5rem',
            fontWeight: 700,
            marginBottom: '1rem',
        },
        h2: {
            fontSize: '2rem',
            fontWeight: 600,
            marginBottom: '0.8rem',
        },
        h3: {
            fontSize: '1.75rem',
            fontWeight: 600,
        },
        button: {
            textTransform: 'none', // Easier to read
            fontSize: '1.1rem',
            fontWeight: 500,
        },
        body1: {
            fontSize: '1.1rem', // Slightly larger for readability
            lineHeight: 1.6,
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 12, // Softer corners
                    padding: '10px 24px',
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: '0px 4px 12px rgba(45, 156, 219, 0.2)',
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.05)',
                },
            },
        },
    },
});

export default theme;
