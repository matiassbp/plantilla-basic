
export type BackgroundVariant = 'liquid-ether' | 'aurora' | 'particles' | 'mesh-gradient' | 'none';

export interface BackgroundConfig {
    activeVariant: BackgroundVariant;
    reduceMotion: boolean; // Overrides system preference if true
    variants: {
        'liquid-ether': {
            speed: number;
            distortion: number;
            primaryColor: string;
            secondaryColor: string;
        };
        aurora: {
            speed: number;
            blur: number; // css blur in px
        };
        particles: {
            count: number;
            color: string;
            speed: number;
        };
        'mesh-gradient': {
            speed: number;
            colors: string[];
        };
    };
}

export const backgroundsConfig: BackgroundConfig = {
    activeVariant: 'liquid-ether', // Default
    reduceMotion: false,
    variants: {
        'liquid-ether': {
            speed: 0.5,
            distortion: 1.2,
            primaryColor: '#6366f1', // Indigo 500
            secondaryColor: '#ec4899', // Pink 500
        },
        aurora: {
            speed: 1,
            blur: 80,
        },
        particles: {
            count: 50,
            color: '#ffffff',
            speed: 2,
        },
        'mesh-gradient': {
            speed: 0.3,
            colors: ['#ff0080', '#7928ca', '#ff4d4d', '#f9cb28'],
        },
    },
};
