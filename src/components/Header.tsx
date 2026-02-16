import React, { useContext } from 'react';
import { AppBar, Toolbar, Typography, Button, Container, Box, useScrollTrigger, Slide, IconButton, useTheme, Drawer, List, ListItem, ListItemButton, ListItemText, Divider } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import MenuIcon from '@mui/icons-material/Menu';
import { ColorModeContext } from '../theme/ColorModeContext';
import { content } from '../config.ts';
import type { NavItem } from '../types/content.ts';

interface Props {
    window?: () => Window;
    children: React.ReactElement;
}

function HideOnScroll(props: Props) {
    const { children, window } = props;
    const trigger = useScrollTrigger({
        target: window ? window() : undefined,
    });

    return (
        <Slide appear={false} direction="down" in={!trigger}>
            {children}
        </Slide>
    );
}

const Header: React.FC<{ window?: () => Window }> = (props) => {
    const { brand, nav } = content;
    const theme = useTheme();
    const colorMode = useContext(ColorModeContext);

    const [mobileOpen, setMobileOpen] = React.useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleScroll = (id: string) => {
        const element = document.querySelector(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            if (mobileOpen) {
                setMobileOpen(false);
            }
        }
    };

    const drawer = (
        <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
            {brand.logoImage ? (
                <Box component="img" src={brand.logoImage} alt={brand.name} sx={{ height: 40, my: 2, display: 'block', mx: 'auto' }} />
            ) : (
                <Typography variant="h6" sx={{ my: 2 }}>
                    {brand.logoText}
                </Typography>
            )}
            <Divider />
            <List>
                {nav.map((item: NavItem) => (
                    <ListItem key={item.label} disablePadding>
                        <ListItemButton onClick={() => handleScroll(item.href)} sx={{ textAlign: 'center' }}>
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    </ListItem>
                ))}
                <ListItem disablePadding>
                    <ListItemButton onClick={() => handleScroll("#contacto")} sx={{ textAlign: 'center', justifyContent: 'center' }}>
                        <Button variant="contained" fullWidth>Agendar</Button>
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton onClick={colorMode.toggleColorMode} sx={{ textAlign: 'center', justifyContent: 'center' }}>
                        <IconButton color="inherit">
                            {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
                        </IconButton>
                    </ListItemButton>
                </ListItem>
            </List>
        </Box>
    );

    return (
        // @ts-ignore - props type mismatch harmless here
        <HideOnScroll {...props}>
            <AppBar position="sticky" color="default" elevation={0} sx={{ bgcolor: 'background.paper' }}>
                <Container maxWidth="lg">
                    <Toolbar disableGutters sx={{ height: 80 }}>
                        {brand.logoImage ? (
                            <Box component="img" src={brand.logoImage} alt={brand.name} sx={{ height: 50, flexGrow: 0, mr: 2, cursor: 'pointer' }} onClick={() => handleScroll('#root')} />
                        ) : (
                            <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 800, color: 'primary.main', letterSpacing: '-0.02em', cursor: 'pointer' }} onClick={() => handleScroll('#root')}>
                                {brand.logoText}
                            </Typography>
                        )}
                        {/* Spacer to push menu to right if using image which doesn't automatically flexGrow like the text did, or to ensure alignment */}
                        {brand.logoImage && <Box sx={{ flexGrow: 1 }} />}

                        {/* Desktop Menu */}
                        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 2 }}>
                            {nav.map((item: NavItem) => (
                                <Button
                                    key={item.label}
                                    color="inherit"
                                    onClick={() => handleScroll(item.href)}
                                    sx={{ fontWeight: 500 }}
                                >
                                    {item.label}
                                </Button>
                            ))}
                            <IconButton onClick={colorMode.toggleColorMode} color="inherit">
                                {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
                            </IconButton>
                            <Button
                                variant="contained"
                                onClick={() => handleScroll("#contacto")}
                            >
                                Agendar
                            </Button>
                        </Box>

                        {/* Mobile Menu Button */}
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            edge="start"
                            onClick={handleDrawerToggle}
                            sx={{ display: { md: 'none' } }}
                        >
                            <MenuIcon />
                        </IconButton>

                        {/* Mobile Drawer */}
                        <Box component="nav">
                            <Drawer
                                anchor="right"
                                variant="temporary"
                                open={mobileOpen}
                                onClose={handleDrawerToggle}
                                ModalProps={{
                                    keepMounted: true, // Better open performance on mobile.
                                }}
                                sx={{
                                    display: { xs: 'block', md: 'none' },
                                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
                                }}
                            >
                                {drawer}
                            </Drawer>
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>
        </HideOnScroll>
    );
};

export default Header;
