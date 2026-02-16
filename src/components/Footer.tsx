import React from 'react';
import { Container, Typography, Box, Grid } from '@mui/material';
import { content } from '../config.ts';

const Footer: React.FC = () => {
    const { footer, brand } = content;
    const year = new Date().getFullYear();

    return (
        <Box component="footer" sx={{ py: 6, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
            <Container maxWidth="lg">
                <Grid container spacing={4} justifyContent="space-between" alignItems="center">
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Typography variant="h6" fontWeight={700} gutterBottom>
                            {brand.name}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.7 }}>
                            {brand.tagline}
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, md: 8 }} textAlign={{ xs: 'left', md: 'right' }}>
                        <Typography variant="body2" sx={{ opacity: 0.7 }}>
                            {footer.note.replace('{{year}}', year.toString())}
                        </Typography>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Footer;
