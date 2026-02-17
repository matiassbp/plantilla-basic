
import React, { Suspense, useMemo } from 'react';
import { useMediaQuery } from '@mui/material';
import { backgroundsConfig, type BackgroundVariant } from '../../config/backgrounds.config';

// Lazy load variants to keep initial bundle size low
const MeshGradient = React.lazy(() => import('./variants/MeshGradient.tsx'));
const Aurora = React.lazy(() => import('./variants/Aurora.tsx'));
const Particles = React.lazy(() => import('./variants/Particles.tsx'));
const LiquidEther = React.lazy(() => import('./variants/LiquidEther.tsx'));

interface AnimatedBackgroundProps {
    variant?: BackgroundVariant;
    className?: string;
}

const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({
    variant = backgroundsConfig.activeVariant,
    className = ''
}) => {
    const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

    const activeVariant = useMemo(() => {
        if (prefersReducedMotion || backgroundsConfig.reduceMotion) return 'none';
        return variant;
    }, [variant, prefersReducedMotion]);

    if (activeVariant === 'none') return null;

    return (
        <div
            className={`fixed inset-0 -z-10 overflow-hidden pointer-events-none ${className}`}
            style={{ isolation: 'isolate' }}
        >
            <Suspense fallback={<div className="w-full h-full bg-background/50" />}>
                {activeVariant === 'mesh-gradient' && <MeshGradient />}
                {activeVariant === 'aurora' && <Aurora />}
                {activeVariant === 'particles' && <Particles />}
                {activeVariant === 'liquid-ether' && <LiquidEther />}
            </Suspense>
        </div>
    );
};

export default AnimatedBackground;
