import React from 'react';
import { Container, Typography, Button, Box, Stack, Chip, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import { Plasma } from './Plasma';
import { content, themeConfig } from '../config.ts';

const Hero: React.FC = () => {
    const { hero } = content;
    const { animation } = themeConfig;

    const handleScroll = (id: string) => {
        const element = document.querySelector(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const MotionBox = animation?.enabled ? motion.div : Box;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const MotionButton = animation?.enabled ? motion.button : (props: any) => <button {...props} />;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const MotionGrid = animation?.enabled ? motion.div : Grid as any;

    return (
        <Box sx={{ py: { xs: 8, md: 16 }, bgcolor: 'background.default', overflow: 'hidden', position: 'relative' }}>
            <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
                <Plasma
                    color="#ff6b35"
                    speed={0.6}
                    direction="forward"
                    scale={1.1}
                    opacity={0.8}
                    mouseInteractive={true}
                />
            </Box>
            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                <Grid container spacing={6} alignItems="center">
                    <Grid size={{ xs: 12, md: hero.image ? 6 : 12 }} component={MotionGrid} initial={animation?.enabled ? { x: -50, opacity: 0 } : undefined} animate={animation?.enabled ? { x: 0, opacity: 1 } : undefined} transition={{ duration: 0.8, ease: "easeOut" }}>
                        <Box sx={{ textAlign: { xs: 'center', md: hero.image ? 'left' : 'center' } }}>
                            {hero.trustBadge && (
                                <Chip
                                    icon={<VerifiedUserIcon sx={{ fontSize: 16 }} />}
                                    label={hero.trustBadge}
                                    color="primary"
                                    variant="outlined"
                                    size="small"
                                    sx={{ mb: 3, borderColor: 'rgba(0,0,0,0.1)', bgcolor: 'rgba(255,255,255,0.5)' }}
                                />
                            )}
                            <Typography variant="h1" gutterBottom sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '2.5rem', md: '4rem' } }}>
                                {hero.title}
                            </Typography>
                            <Typography variant="subtitle1" paragraph sx={{ mb: 4, maxWidth: hero.image ? 'none' : '600px', mx: { xs: 'auto', md: hero.image ? 0 : 'auto' } }}>
                                {hero.subtitle}
                            </Typography>
                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent={{ xs: 'center', md: hero.image ? 'flex-start' : 'center' }}>
                                <Button
                                    variant="contained"
                                    size="large"
                                    onClick={() => handleScroll(hero.primaryCta.href)}
                                    component={MotionButton}
                                    whileHover={animation?.enabled ? { scale: 1.05 } : undefined}
                                    whileTap={animation?.enabled ? { scale: 0.95 } : undefined}
                                    sx={{ px: 4, py: 1.5, fontSize: '1rem' }}
                                >
                                    {hero.primaryCta.label}
                                </Button>
                                <Button
                                    variant="outlined"
                                    size="large"
                                    onClick={() => handleScroll(hero.secondaryCta.href)}
                                    component={MotionButton}
                                    whileHover={animation?.enabled ? { scale: 1.05 } : undefined}
                                    whileTap={animation?.enabled ? { scale: 0.95 } : undefined}
                                    sx={{ px: 4, py: 1.5, fontSize: '1rem' }}
                                >
                                    {hero.secondaryCta.label}
                                </Button>
                            </Stack>
                        </Box>
                    </Grid>
                    {hero.image && (
                        <Grid size={{ xs: 12, md: 6 }} component={MotionGrid} initial={animation?.enabled ? { x: 50, opacity: 0 } : undefined} animate={animation?.enabled ? { x: 0, opacity: 1 } : undefined} transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}>
                            <Box
                                component="img"
                                src={hero.image}
                                alt={hero.title}
                                sx={{
                                    width: '100%',
                                    height: 'auto',
                                    borderRadius: 4,
                                    boxShadow: theme => theme.palette.mode === 'light' ? '0 20px 40px rgba(0,0,0,0.1)' : '0 20px 40px rgba(0,0,0,0.3)',
                                    transform: { md: 'perspective(1000px) rotateY(-5deg)' },
                                    transition: 'transform 0.5s ease',
                                    '&:hover': {
                                        transform: { md: 'perspective(1000px) rotateY(0deg)' }
                                    }
                                }}
                            />
                        </Grid>
                    )}
                </Grid>
            </Container>
        </Box>
    );
};

export default Hero;
