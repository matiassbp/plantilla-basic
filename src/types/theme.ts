export interface PaletteConfig {
    primary: string;
    secondary: string;
    background: string;
    paper: string;
    textPrimary: string;
    textSecondary: string;
}

export interface ShapeConfig {
    borderRadius: number;
}

export interface AnimationConfig {
    enabled: boolean;
    subtle: boolean;
}

export interface ThemeConfig {
    palette: PaletteConfig;
    shape: ShapeConfig;
    animation?: AnimationConfig;
}
