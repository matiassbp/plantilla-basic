import React from 'react';
import { Container, Typography, Button, Box, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { content } from '../config.ts';

const FinalCTA: React.FC = () => {
    const { finalCta } = content;

    const handleScroll = (id: string) => {
        const element = document.querySelector(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <Box sx={{
            py: 10,
            bgcolor: 'primary.main',
            color: 'white',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            backgroundImage: finalCta.backgroundImage ? `url(${finalCta.backgroundImage})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            '&::before': finalCta.backgroundImage ? {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(15, 23, 42, 0.85)', // Dark overlay using primary color base
                zIndex: 1
            } : {}
        }}>
            <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
                <Typography variant="h3" component="h2" gutterBottom fontWeight={700}>
                    {finalCta.headline}
                </Typography>
                <Typography variant="h6" sx={{ mb: 5, opacity: 0.9, fontWeight: 400 }}>
                    {finalCta.subtitle}
                </Typography>
                <Stack direction="row" justifyContent="center">
                    <Button
                        variant="contained"
                        color="secondary"
                        size="large"
                        onClick={() => handleScroll(finalCta.button.href)}
                        endIcon={<ArrowForwardIcon />}
                        sx={{ px: 5, py: 1.5, fontSize: '1.1rem', bgcolor: 'white', color: 'black', '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' } }}
                    >
                        {finalCta.button.label}
                    </Button>
                </Stack>
            </Container>
        </Box>
    );
};

export default FinalCTA;
