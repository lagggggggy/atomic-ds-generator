import { ColorPalette } from './types';

/**
 * Color manipulation utilities for generating color palettes
 */

/**
 * Convert hex color to HSL
 */
function hexToHSL(hex: string): { h: number; s: number; l: number } {
    // Remove # if present
    hex = hex.replace('#', '');

    // Convert to RGB
    const r = parseInt(hex.substring(0, 2), 16) / 255;
    const g = parseInt(hex.substring(2, 4), 16) / 255;
    const b = parseInt(hex.substring(4, 6), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

        switch (max) {
            case r:
                h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
                break;
            case g:
                h = ((b - r) / d + 2) / 6;
                break;
            case b:
                h = ((r - g) / d + 4) / 6;
                break;
        }
    }

    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100),
    };
}

/**
 * Convert HSL to hex color
 */
function hslToHex(h: number, s: number, l: number): string {
    s /= 100;
    l /= 100;

    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0;
    let g = 0;
    let b = 0;

    if (h >= 0 && h < 60) {
        r = c;
        g = x;
        b = 0;
    } else if (h >= 60 && h < 120) {
        r = x;
        g = c;
        b = 0;
    } else if (h >= 120 && h < 180) {
        r = 0;
        g = c;
        b = x;
    } else if (h >= 180 && h < 240) {
        r = 0;
        g = x;
        b = c;
    } else if (h >= 240 && h < 300) {
        r = x;
        g = 0;
        b = c;
    } else if (h >= 300 && h < 360) {
        r = c;
        g = 0;
        b = x;
    }

    const toHex = (n: number) => {
        const hex = Math.round((n + m) * 255).toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    };

    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * Generate a complete color palette (50-900) from a base color
 * @param baseColor - Hex color (e.g., '#3b82f6')
 * @param baseShade - Which shade the base color represents (default: 500)
 * @returns Complete ColorPalette with 50-900 shades
 */
export function generatePalette(
    baseColor: string,
    baseShade: 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 = 500
): ColorPalette {
    const hsl = hexToHSL(baseColor);

    // Define lightness values for each shade
    const lightnessMap: Record<number, number> = {
        50: 95,
        100: 90,
        200: 80,
        300: 70,
        400: 60,
        500: 50,
        600: 40,
        700: 30,
        800: 20,
        900: 10,
    };

    // Adjust lightness based on base shade
    const baseLightness = hsl.l;
    const targetLightness = lightnessMap[baseShade];
    const lightnessOffset = baseLightness - targetLightness;

    const palette: Partial<ColorPalette> = {};

    // Generate each shade
    ([50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const).forEach((shade) => {
        let lightness = lightnessMap[shade] + lightnessOffset;

        // Clamp lightness between 5 and 98
        lightness = Math.max(5, Math.min(98, lightness));

        // Adjust saturation for very light/dark shades
        let saturation = hsl.s;
        if (shade <= 100) {
            saturation = Math.max(10, saturation - 20);
        } else if (shade >= 800) {
            saturation = Math.max(20, saturation - 10);
        }

        palette[shade] = hslToHex(hsl.h, saturation, lightness);
    });

    return palette as ColorPalette;
}

/**
 * Generate a complete set of color palettes from brand colors
 * @param brandColors - Object with primary, secondary, etc. base colors
 * @returns Complete ColorPalettes object
 */
export function generateBrandPalettes(brandColors: {
    primary: string;
    secondary?: string;
    success?: string;
    warning?: string;
    error?: string;
    info?: string;
}) {
    return {
        primary: generatePalette(brandColors.primary),
        secondary: generatePalette(brandColors.secondary || '#64748b'),
        neutral: generatePalette('#71717a'), // Always use neutral gray
        success: generatePalette(brandColors.success || '#22c55e'),
        warning: generatePalette(brandColors.warning || '#f59e0b'),
        error: generatePalette(brandColors.error || '#ef4444'),
        info: generatePalette(brandColors.info || '#06b6d4'),
    };
}

/**
 * Lighten a color by a percentage
 */
export function lighten(color: string, amount: number): string {
    const hsl = hexToHSL(color);
    const newLightness = Math.min(100, hsl.l + amount);
    return hslToHex(hsl.h, hsl.s, newLightness);
}

/**
 * Darken a color by a percentage
 */
export function darken(color: string, amount: number): string {
    const hsl = hexToHSL(color);
    const newLightness = Math.max(0, hsl.l - amount);
    return hslToHex(hsl.h, hsl.s, newLightness);
}

/**
 * Adjust color saturation
 */
export function saturate(color: string, amount: number): string {
    const hsl = hexToHSL(color);
    const newSaturation = Math.min(100, Math.max(0, hsl.s + amount));
    return hslToHex(hsl.h, newSaturation, hsl.l);
}
