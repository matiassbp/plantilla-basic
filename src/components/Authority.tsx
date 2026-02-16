import React from 'react';
import { Container, Grid, Typography, Box, Divider } from '@mui/material';
import { motion } from 'framer-motion';
import { content, themeConfig } from '../config.ts';
import type { AuthorityItem } from '../types/content.ts';

const Authority: React.FC = () => {
    const { authority } = content;
    const { animation } = themeConfig;

    const MotionTypography = animation?.enabled ? motion.span : Typography;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const MotionGrid = animation?.enabled ? motion.div : Grid as any;


    return (
        <Box sx={{ py: 8, bgcolor: 'background.paper' }}>
            <Container maxWidth="lg">
                <Typography
                    variant="overline"
                    display="block"
                    align="center"
                    gutterBottom
                    color="text.secondary"
                    sx={{ letterSpacing: 2, mb: 4 }}
                    component={MotionTypography}
                    initial={animation?.enabled ? { opacity: 0 } : undefined}
                    whileInView={animation?.enabled ? { opacity: 1 } : undefined}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                >
                    {authority.headline}
                </Typography>
                <Grid container spacing={4} justifyContent="center" alignItems="center">
                    {authority.items.map((item: AuthorityItem, index: number) => (
                        <Grid
                            size={{ xs: 6, md: 3 }}
                            key={index}
                            textAlign="center"
                            component={MotionGrid}
                            initial={animation?.enabled ? { opacity: 0, scale: 0.9 } : undefined}
                            whileInView={animation?.enabled ? { opacity: 1, scale: 1 } : undefined}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Typography variant="h3" color="primary" sx={{ fontWeight: 800, mb: 1 }}>
                                {item.value}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" fontWeight={500}>
                                {item.label}
                            </Typography>
                        </Grid>
                    ))}
                </Grid>
                <Divider sx={{ mt: 8, opacity: 0.5 }} />
            </Container>
        </Box>
    );
};

export default Authority;
