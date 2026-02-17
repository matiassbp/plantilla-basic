
import React from 'react';
import { Box, useTheme } from '@mui/material';
import { keyframes } from '@emotion/react';

const gradientAnimation = keyframes`
  0% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
  100% { transform: translate(0, 0) scale(1); }
`;

import { backgroundsConfig } from '../../../config/backgrounds.config';

const MeshGradient: React.FC = () => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const config = backgroundsConfig.variants['mesh-gradient'];

    // Soft, premium colors adapted for light/dark
    // We use theme colors by default as they are tuned for the "Ideal" requirement, 
    // unless we wanted to force config colors.
    const colors = isDark
        ? ['#1a103c', '#4a1d96', '#7c3aed', '#2563eb']
        : ['#f0f9ff', '#e0f2fe', '#ddd6fe', '#fae8ff'];

    // Use config speed
    const duration = 20 / config.speed;

    return (
        <Box
            sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: isDark ? '#0f0f0f' : '#ffffff',
                overflow: 'hidden',
            }}
        >
            {/* Orb 1 */}
            <Box
                sx={{
                    position: 'absolute',
                    top: '-10%',
                    left: '-10%',
                    width: '50vw',
                    height: '50vw',
                    background: `radial-gradient(circle, ${colors[1]} 0%, transparent 70%)`,
                    filter: 'blur(60px)',
                    opacity: 0.6,
                    animation: `${gradientAnimation} ${duration}s infinite ease-in-out`,
                }}
            />
            {/* Orb 2 */}
            <Box
                sx={{
                    position: 'absolute',
                    bottom: '-10%',
                    right: '-10%',
                    width: '60vw',
                    height: '60vw',
                    background: `radial-gradient(circle, ${colors[2]} 0%, transparent 70%)`,
                    filter: 'blur(80px)',
                    opacity: 0.5,
                    animation: `${gradientAnimation} ${duration * 1.25}s infinite ease-in-out reverse`,
                }}
            />
            {/* Orb 3 */}
            <Box
                sx={{
                    position: 'absolute',
                    top: '40%',
                    left: '40%',
                    width: '40vw',
                    height: '40vw',
                    background: `radial-gradient(circle, ${colors[3]} 0%, transparent 70%)`,
                    filter: 'blur(70px)',
                    opacity: 0.4,
                    animation: `${gradientAnimation} ${duration * 1.5}s infinite ease-in-out`,
                }}
            />
        </Box>
    );
};

export default MeshGradient;
