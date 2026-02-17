
import React from 'react';
import { Box, useTheme } from '@mui/material';
import { keyframes } from '@emotion/react';

const auroraMovement = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

import { backgroundsConfig } from '../../../config/backgrounds.config';

const Aurora: React.FC = () => {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';
    const config = backgroundsConfig.variants.aurora;

    return (
        <Box
            sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: isDark
                    ? 'linear-gradient(-45deg, #020024, #090979, #00d4ff, #020024)'
                    : 'linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)',
                backgroundSize: '400% 400%',
                animation: `${auroraMovement} ${15 / config.speed}s ease infinite`,
                opacity: 0.3,
                filter: `blur(${config.blur}px)`,
            }}
        />
    );
};

export default Aurora;
