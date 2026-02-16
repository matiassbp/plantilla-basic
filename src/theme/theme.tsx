import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import { themeConfig } from '../config.ts';

const { palette, shape } = themeConfig;

const getTheme = (mode: 'light' | 'dark') => {
    return responsiveFontSizes(createTheme({
        palette: {
            mode,
            ...(mode === 'light'
                ? {
                    // Light Mode
                    primary: {
                        main: palette.primary,
                    },
                    secondary: {
                        main: palette.secondary,
                    },
                    background: {
                        default: palette.background,
                        paper: palette.paper,
                    },
                    text: {
                        primary: palette.textPrimary,
                        secondary: palette.textSecondary,
                    },
                }
                : {
                    // Dark Mode
                    primary: {
                        main: '#38bdf8', // Light Blue for contrast
                    },
                    secondary: {
                        main: '#f59e0b', // Amber for secondary
                    },
                    background: {
                        default: '#0f172a', // Deep Slate
                        paper: '#1e293b', // Slate 800
                    },
                    text: {
                        primary: '#f8fafc', // Off-white
                        secondary: '#cbd5e1', // Light Gray
                    },
                }),
        },
        shape: {
            borderRadius: shape.borderRadius,
        },
        typography: {
            fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
            h1: { fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2 },
            h2: { fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.3 },
            h3: { fontWeight: 600, letterSpacing: '-0.01em' },
            h4: { fontWeight: 600 },
            h5: { fontWeight: 500 },
            h6: { fontWeight: 500 },
            subtitle1: { fontSize: '1.125rem', lineHeight: 1.6, color: mode === 'light' ? palette.textSecondary : '#94a3b8' },
            button: { textTransform: 'none', fontWeight: 600, fontSize: '0.95rem' },
        },
        components: {
            MuiButton: {
                styleOverrides: {
                    root: {
                        borderRadius: shape.borderRadius,
                        padding: '10px 24px',
                        boxShadow: 'none',
                        transition: 'all 0.2s ease-in-out',
                        '&:hover': {
                            boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                            transform: 'translateY(-1px)',
                        },
                    },
                    containedPrimary: {
                        background: mode === 'light' ? palette.primary : '#38bdf8',
                        color: mode === 'light' ? '#fff' : '#0f172a',
                        '&:hover': {
                            background: mode === 'light' ? palette.primary : '#0ea5e9',
                            opacity: 0.9,
                        }
                    },
                    outlined: {
                        borderWidth: '2px',
                        '&:hover': {
                            borderWidth: '2px',
                            background: 'rgba(0,0,0,0.02)'
                        }
                    }
                },
            },
            MuiCard: {
                styleOverrides: {
                    root: {
                        boxShadow: '0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.06)',
                        border: '1px solid rgba(0,0,0,0.04)',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -2px rgba(0,0,0,0.04)',
                        },
                        backgroundImage: 'none', // Reset for dark mode
                    },
                },
            },
            MuiAppBar: {
                styleOverrides: {
                    root: {
                        background: mode === 'light' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(15, 23, 42, 0.9)',
                        backdropFilter: 'blur(16px)',
                        borderBottom: '1px solid',
                        borderColor: mode === 'light' ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.05)',
                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)',
                        color: mode === 'light' ? palette.textPrimary : '#f8fafc',
                    }
                }
            },
            MuiTextField: {
                styleOverrides: {
                    root: {
                        '& .MuiOutlinedInput-root': {
                            borderRadius: shape.borderRadius,
                            backgroundColor: mode === 'light' ? palette.background : '#1e293b',
                        }
                    }
                }
            },
            MuiChip: {
                styleOverrides: {
                    root: {
                        fontWeight: 500,
                    }
                }
            }
        },
    }));
};

export default getTheme;
