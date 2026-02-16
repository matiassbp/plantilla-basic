import React from 'react';
import { Container, Grid, Typography, Box, List, ListItem, ListItemIcon, ListItemText, Paper } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { motion } from 'framer-motion';
import { content, themeConfig } from '../config.ts';
import type { DifferentialItem } from '../types/content.ts';

const Differentials: React.FC = () => {
    const { differentials } = content;
    const { animation } = themeConfig;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const MotionGrid = animation?.enabled ? motion.div : Grid as any;
    const MotionListItem = animation?.enabled ? motion.li : ListItem;

    return (
        <Box sx={{ py: 12, bgcolor: 'background.paper' }}>
            <Container maxWidth="lg">
                <Grid container spacing={8} alignItems="center">
                    <Grid size={{ xs: 12, md: differentials.image ? 6 : 5 }} component={MotionGrid} initial={animation?.enabled ? { x: -50, opacity: 0 } : undefined} whileInView={animation?.enabled ? { x: 0, opacity: 1 } : undefined} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                        <Typography variant="overline" color="secondary" fontWeight={700}>
                            POR QUÉ ELEGIRNOS
                        </Typography>
                        <Typography variant="h3" component="h2" gutterBottom fontWeight={800} sx={{ mt: 1 }}>
                            {differentials.headline}
                        </Typography>
                        <Box sx={{ width: 60, height: 4, bgcolor: 'secondary.main', mb: 4, borderRadius: 2 }} />

                        {differentials.image && (
                            <Box
                                component="img"
                                src={differentials.image}
                                alt="Differentials"
                                sx={{
                                    width: '100%',
                                    maxWidth: 500,
                                    height: 'auto',
                                    borderRadius: 4,
                                    display: { xs: 'none', md: 'block' },
                                    mt: 4,
                                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                                }}
                            />
                        )}
                    </Grid>
                    <Grid size={{ xs: 12, md: differentials.image ? 6 : 7 }}>
                        <Paper elevation={0} sx={{ p: { xs: 2, md: 4 }, bgcolor: 'transparent' }}>
                            <List>
                                {differentials.items.map((item: DifferentialItem, index: number) => (
                                    <ListItem
                                        key={index}
                                        alignItems="flex-start"
                                        component={MotionListItem}
                                        initial={animation?.enabled ? { x: 50, opacity: 0 } : undefined}
                                        whileInView={animation?.enabled ? { x: 0, opacity: 1 } : undefined}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        sx={{ mb: 3 }}
                                    >
                                        <ListItemIcon sx={{ minWidth: 40, mt: 0.5 }}>
                                            <CheckCircleOutlineIcon color="secondary" fontSize="large" />
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={
                                                <Typography variant="h6" component="span" fontWeight={600} gutterBottom display="block">
                                                    {item.title}
                                                </Typography>
                                            }
                                            secondary={
                                                <Typography variant="body1" color="text.secondary">
                                                    {item.description}
                                                </Typography>
                                            }
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Differentials;
