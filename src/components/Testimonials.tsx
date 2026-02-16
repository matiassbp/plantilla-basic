import React from 'react';
import { Container, Grid, Card, CardContent, Typography, Box, Avatar, Rating } from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import { motion } from 'framer-motion';
import { content, themeConfig } from '../config.ts';
import type { TestimonialItem } from '../types/content.ts';

const Testimonials: React.FC = () => {
    const { testimonials } = content;
    const { animation } = themeConfig;

    if (!testimonials.enabled) return null;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const MotionGrid = animation?.enabled ? motion.div : Grid as any;

    return (
        <Box id="testimonios" sx={{ py: 12, bgcolor: 'background.default' }}>
            <Container maxWidth="lg">
                <Box textAlign="center" mb={8}>
                    <Typography variant="overline" color="text.secondary" letterSpacing={2}>
                        TESTIMONIOS
                    </Typography>
                    <Typography variant="h3" component="h2" fontWeight={800} gutterBottom>
                        {testimonials.headline}
                    </Typography>
                </Box>
                <Grid container spacing={4} justifyContent="center">
                    {testimonials.items.map((item: TestimonialItem, index: number) => (
                        <Grid
                            size={{ xs: 12, md: 6 }}
                            key={index}
                            component={MotionGrid}
                            initial={animation?.enabled ? { opacity: 0, y: 30 } : undefined}
                            whileInView={animation?.enabled ? { opacity: 1, y: 0 } : undefined}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            <Card sx={{ height: '100%', bgcolor: 'background.paper', position: 'relative', overflow: 'visible' }}>
                                <Box sx={{ position: 'absolute', top: -20, left: 20, bgcolor: 'secondary.main', borderRadius: '50%', p: 1, color: 'white' }}>
                                    <FormatQuoteIcon fontSize="large" />
                                </Box>
                                <CardContent sx={{ pt: 6, px: 4, pb: 4 }}>
                                    <Rating value={5} readOnly size="small" sx={{ mb: 2 }} />
                                    <Typography variant="body1" paragraph sx={{ fontStyle: 'italic', fontSize: '1.1rem', mb: 4 }}>
                                        "{item.quote}"
                                    </Typography>
                                    <Box display="flex" alignItems="center">
                                        <Avatar sx={{ bgcolor: 'secondary.light', mr: 2, width: 56, height: 56 }} src={item.avatar} alt={item.name}>
                                            {item.name.charAt(0)}
                                        </Avatar>
                                        <Box>
                                            <Typography variant="subtitle1" fontWeight={700}>
                                                {item.name}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary" width="100%" display="block">
                                                {item.role}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Testimonials;
