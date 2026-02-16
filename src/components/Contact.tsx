import React, { useState } from 'react';
import { Container, Grid, Typography, TextField, Button, Box, Alert, Snackbar, Paper, Stack } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import { motion } from 'framer-motion';
import { content, themeConfig } from '../config.ts';

const Contact: React.FC = () => {
    const { contact } = content;
    const { animation } = themeConfig;
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({ name: false, email: false, message: false });
    const [openSnackbar, setOpenSnackbar] = useState(false);

    const validateEmail = (email: string) => {
        return /\S+@\S+\.\S+/.test(email);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors = {
            name: !formData.name,
            email: !validateEmail(formData.email),
            message: !formData.message
        };
        setErrors(newErrors);

        if (!Object.values(newErrors).some(Boolean)) {
            setOpenSnackbar(true);
            // Here you would normally send the data
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name as keyof typeof errors]) {
            setErrors({ ...errors, [e.target.name]: false });
        }
    };

    const MotionPaper = animation?.enabled ? motion.div : Paper;

    return (
        <Box id="contacto" sx={{ py: 12, bgcolor: 'background.default' }}>
            <Container maxWidth="lg">
                <Grid container spacing={8}>
                    <Grid size={{ xs: 12, md: 5 }}>
                        <Typography variant="h3" gutterBottom sx={{ fontWeight: 700 }}>
                            {contact.headline}
                        </Typography>
                        <Typography variant="subtitle1" color="text.secondary" paragraph sx={{ mb: 6 }}>
                            {contact.subtitle}
                        </Typography>

                        <Stack spacing={3}>
                            <Button
                                variant="outlined"
                                size="large"
                                startIcon={<WhatsAppIcon />}
                                href={contact.whatsapp.href}
                                target="_blank"
                                fullWidth
                                sx={{ py: 2, justifyContent: 'flex-start', px: 4 }}
                            >
                                <Box textAlign="left">
                                    <Typography variant="caption" display="block" color="text.secondary">WhatsApp</Typography>
                                    <Typography variant="button">{contact.whatsapp.label}</Typography>
                                </Box>
                            </Button>
                            <Button
                                variant="outlined"
                                size="large"
                                startIcon={<EmailIcon />}
                                href={contact.email.href}
                                fullWidth
                                sx={{ py: 2, justifyContent: 'flex-start', px: 4 }}
                            >
                                <Box textAlign="left">
                                    <Typography variant="caption" display="block" color="text.secondary">Email</Typography>
                                    <Typography variant="button">{contact.email.label}</Typography>
                                </Box>
                            </Button>
                        </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, md: 7 }}>
                        <Paper
                            elevation={0}
                            sx={{ p: 4, borderRadius: 2, border: '1px solid', borderColor: 'divider' }}
                            component={MotionPaper}
                            initial={animation?.enabled ? { opacity: 0, x: 20 } : undefined}
                            whileInView={animation?.enabled ? { opacity: 1, x: 0 } : undefined}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <form onSubmit={handleSubmit} noValidate>
                                <Grid container spacing={3}>
                                    <Grid size={{ xs: 12 }}>
                                        <TextField
                                            label={contact.form.nameLabel}
                                            name="name"
                                            fullWidth
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            error={errors.name}
                                            helperText={errors.name ? "Campo requerido" : ""}
                                            variant="outlined"
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12 }}>
                                        <TextField
                                            label={contact.form.emailLabel}
                                            name="email"
                                            type="email"
                                            fullWidth
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            error={errors.email}
                                            helperText={errors.email ? "Email inválido" : ""}
                                            variant="outlined"
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12 }}>
                                        <TextField
                                            label={contact.form.messageLabel}
                                            name="message"
                                            multiline
                                            rows={4}
                                            fullWidth
                                            required
                                            value={formData.message}
                                            onChange={handleChange}
                                            error={errors.message}
                                            helperText={errors.message ? "Campo requerido" : ""}
                                            variant="outlined"
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12 }}>
                                        <Button type="submit" variant="contained" size="large" fullWidth sx={{ py: 1.5 }}>
                                            {contact.form.submitLabel}
                                        </Button>
                                    </Grid>
                                    <Grid size={{ xs: 12 }}>
                                        <Typography variant="caption" color="text.secondary" align="center" display="block">
                                            🔒 Tus datos están protegidos y no serán compartidos.
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </form>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>

            <Snackbar open={openSnackbar} autoHideDuration={6000} onClose={() => setOpenSnackbar(false)}>
                <Alert onClose={() => setOpenSnackbar(false)} severity="success" sx={{ width: '100%' }}>
                    {contact.form.successMessage}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default Contact;
