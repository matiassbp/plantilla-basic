import React from 'react';
import { Container, Grid, Card, CardContent, Typography, Box, Divider } from '@mui/material';
import { motion } from 'framer-motion';
import { content, themeConfig } from '../config.ts';
import type { ServiceItem } from '../types/content.ts';

const Services: React.FC = () => {
    const { services } = content;
    const { animation } = themeConfig;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const MotionBox = animation?.enabled ? motion.div : Box;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const MotionGrid = animation?.enabled ? motion.div : Grid as any;

    return (
        <Box id="servicios" sx={{ py: 12, bgcolor: 'background.default' }}>
            <Container maxWidth="lg">
                <Box mb={8} textAlign="left">
                    <MotionBox initial={animation?.enabled ? { opacity: 0, x: -20 } : undefined} whileInView={animation?.enabled ? { opacity: 1, x: 0 } : undefined} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                        <Typography variant="overline" color="primary" fontWeight={700} letterSpacing={1.5}>
                            NUESTROS SERVICIOS
                        </Typography>
                        <Typography variant="h2" component="h2" gutterBottom sx={{ mt: 1 }}>
                            {services.headline}
                        </Typography>
                        <Typography variant="h5" color="text.secondary" sx={{ maxWidth: '600px', fontWeight: 400 }}>
                            {services.subtitle}
                        </Typography>
                    </MotionBox>
                </Box>
                <Grid container spacing={4} component={MotionGrid} variants={animation?.enabled ? containerVariants : undefined} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                    {services.items.map((item: ServiceItem, index: number) => (
                        <Grid size={{ xs: 12, md: 4 }} key={index} component={MotionGrid} variants={itemVariants}>
                            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 0, overflow: 'hidden' }}>
                                {item.image && (
                                    <Box sx={{ overflow: 'hidden', height: 200 }}>
                                        <Box
                                            component="img"
                                            src={item.image}
                                            alt={item.title}
                                            sx={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                                transition: 'transform 0.3s ease',
                                                '&:hover': { transform: 'scale(1.05)' }
                                            }}
                                        />
                                    </Box>
                                )}
                                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                                    <Typography variant="h5" component="h3" gutterBottom fontWeight={700}>
                                        {item.title}
                                    </Typography>
                                    <Divider sx={{ my: 2, width: '40px', borderBottomWidth: 3, borderColor: 'primary.main', borderRadius: 1 }} />
                                    <Typography variant="body1" color="text.secondary" paragraph>
                                        {item.description}
                                    </Typography>
                                    <Box mt="auto" pt={2}>
                                        <Typography variant="caption" display="block" color="text.secondary" textTransform="uppercase" fontWeight={600}>
                                            Inversión desde
                                        </Typography>
                                        <Typography variant="h6" color="primary" fontWeight={700}>
                                            {item.priceFrom}
                                        </Typography>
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

export default Services;
