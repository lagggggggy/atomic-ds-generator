import { DesignTokens, ColorPalette } from './types';

/**
 * DTCG (Design Tokens Community Group) Format Interfaces
 * Based on https://www.designtokens.org/tr/drafts/format/
 */

export interface DTCGToken {
    $value: any;
    $type: string;
    $description?: string;
}

export interface DTCGGroup {
    $description?: string;
    [key: string]: any;
}

export interface DTCGColorValue {
    colorSpace: 'srgb' | 'display-p3' | 'a98-rgb' | 'prophoto-rgb' | 'rec2020';
    components: [number, number, number];
    alpha?: number;
}

export interface DTCGDimensionValue {
    value: number;
    unit: 'px' | 'rem';
}

export interface DTCGShadowValue {
    color: DTCGColorValue | string;
    offsetX: DTCGDimensionValue;
    offsetY: DTCGDimensionValue;
    blur: DTCGDimensionValue;
    spread: DTCGDimensionValue;
    inset?: boolean;
}

/**
 * Convert hex color to DTCG color format
 */
function hexToDTCGColor(hex: string): DTCGColorValue {
    // Remove # if present
    hex = hex.replace('#', '');

    // Convert to RGB
    const r = parseInt(hex.substring(0, 2), 16) / 255;
    const g = parseInt(hex.substring(2, 4), 16) / 255;
    const b = parseInt(hex.substring(4, 6), 16) / 255;

    return {
        colorSpace: 'srgb',
        components: [
            Math.round(r * 1000) / 1000,
            Math.round(g * 1000) / 1000,
            Math.round(b * 1000) / 1000,
        ],
        alpha: 1,
    };
}

/**
 * Convert DTCG color to hex
 */
function dtcgColorToHex(color: DTCGColorValue | string): string {
    if (typeof color === 'string') return color;

    const [r, g, b] = color.components;
    const toHex = (n: number) => {
        const hex = Math.round(n * 255).toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    };

    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * Parse dimension string to DTCG dimension value
 */
function parseDimension(value: string): DTCGDimensionValue | null {
    const match = value.match(/^([\d.]+)(px|rem)$/);
    if (!match) return null;

    return {
        value: parseFloat(match[1]),
        unit: match[2] as 'px' | 'rem',
    };
}

/**
 * Convert DTCG dimension to string
 */
function dimensionToString(dimension: DTCGDimensionValue): string {
    return `${dimension.value}${dimension.unit}`;
}

/**
 * Export DesignTokens to DTCG format
 */
export function exportToDTCG(tokens: DesignTokens, options?: {
    includeDescriptions?: boolean;
    useHexColors?: boolean; // Use hex strings instead of color objects
}): Record<string, any> {
    const { includeDescriptions = true, useHexColors = true } = options || {};
    const dtcg: Record<string, any> = {};

    if (includeDescriptions) {
        dtcg.$description = 'Design tokens exported from Atomic Design System Generator';
    }

    // Convert color palettes
    dtcg.colors = {};
    if (includeDescriptions) {
        dtcg.colors.$description = 'Brand color palettes with 50-900 shades';
    }

    for (const [paletteName, palette] of Object.entries(tokens.colors)) {
        dtcg.colors[paletteName] = {};
        for (const [shade, color] of Object.entries(palette)) {
            dtcg.colors[paletteName][shade] = {
                $value: useHexColors ? color : hexToDTCGColor(color),
                $type: 'color',
            };
        }
    }

    // Convert semantic colors
    dtcg.semantic = {};
    if (includeDescriptions) {
        dtcg.semantic.$description = 'Semantic color tokens for specific UI purposes';
    }

    for (const [category, colors] of Object.entries(tokens.semantic)) {
        dtcg.semantic[category] = {};
        for (const [name, color] of Object.entries(colors)) {
            dtcg.semantic[category][name] = {
                $value: useHexColors ? color : hexToDTCGColor(color),
                $type: 'color',
            };
        }
    }

    // Convert typography
    dtcg.typography = {};
    if (includeDescriptions) {
        dtcg.typography.$description = 'Typography tokens';
    }

    // Font families
    dtcg.typography.fontFamily = {};
    for (const [key, value] of Object.entries(tokens.typography.fontFamily)) {
        dtcg.typography.fontFamily[key] = {
            $value: value.split(',').map((f) => f.trim().replace(/['"]/g, '')),
            $type: 'fontFamily',
        };
    }

    // Font sizes
    dtcg.typography.fontSize = {};
    for (const [key, value] of Object.entries(tokens.typography.fontSize)) {
        const dimension = parseDimension(value);
        if (dimension) {
            dtcg.typography.fontSize[key] = {
                $value: dimension,
                $type: 'dimension',
            };
        }
    }

    // Font weights
    dtcg.typography.fontWeight = {};
    for (const [key, value] of Object.entries(tokens.typography.fontWeight)) {
        dtcg.typography.fontWeight[key] = {
            $value: value,
            $type: 'fontWeight',
        };
    }

    // Line heights
    dtcg.typography.lineHeight = {};
    for (const [key, value] of Object.entries(tokens.typography.lineHeight)) {
        dtcg.typography.lineHeight[key] = {
            $value: parseFloat(value),
            $type: 'number',
        };
    }

    // Letter spacing
    dtcg.typography.letterSpacing = {};
    for (const [key, value] of Object.entries(tokens.typography.letterSpacing)) {
        dtcg.typography.letterSpacing[key] = {
            $value: value,
            $type: 'dimension',
        };
    }

    // Convert spacing
    dtcg.spacing = {};
    if (includeDescriptions) {
        dtcg.spacing.$description = 'Spacing scale tokens';
    }

    for (const [key, value] of Object.entries(tokens.spacing)) {
        const dimension = parseDimension(value);
        if (dimension) {
            dtcg.spacing[key] = {
                $value: dimension,
                $type: 'dimension',
            };
        }
    }

    // Convert borders
    dtcg.border = {};
    if (includeDescriptions) {
        dtcg.border.$description = 'Border tokens';
    }

    dtcg.border.width = {};
    for (const [key, value] of Object.entries(tokens.border.width)) {
        const dimension = parseDimension(value);
        if (dimension) {
            dtcg.border.width[key] = {
                $value: dimension,
                $type: 'dimension',
            };
        }
    }

    dtcg.border.radius = {};
    for (const [key, value] of Object.entries(tokens.border.radius)) {
        const dimension = parseDimension(value);
        if (dimension) {
            dtcg.border.radius[key] = {
                $value: dimension,
                $type: 'dimension',
            };
        }
    }

    // Convert shadows (simplified - CSS string format)
    dtcg.shadow = {};
    if (includeDescriptions) {
        dtcg.shadow.$description = 'Shadow tokens';
    }

    for (const [key, value] of Object.entries(tokens.shadow)) {
        // For now, keep as string (full DTCG shadow object conversion is complex)
        dtcg.shadow[key] = {
            $value: value,
            $type: 'shadow',
        };
    }

    // Convert breakpoints
    dtcg.breakpoint = {};
    if (includeDescriptions) {
        dtcg.breakpoint.$description = 'Responsive breakpoint tokens';
    }

    for (const [key, value] of Object.entries(tokens.breakpoint)) {
        const dimension = parseDimension(value);
        if (dimension) {
            dtcg.breakpoint[key] = {
                $value: dimension,
                $type: 'dimension',
            };
        }
    }

    // Convert animation
    dtcg.animation = {};
    if (includeDescriptions) {
        dtcg.animation.$description = 'Animation tokens';
    }

    dtcg.animation.duration = {};
    for (const [key, value] of Object.entries(tokens.animation.duration)) {
        dtcg.animation.duration[key] = {
            $value: value,
            $type: 'duration',
        };
    }

    dtcg.animation.easing = {};
    for (const [key, value] of Object.entries(tokens.animation.easing)) {
        // Parse cubic-bezier if present
        const match = value.match(/cubic-bezier\(([\d.]+),\s*([\d.]+),\s*([\d.]+),\s*([\d.]+)\)/);
        if (match) {
            dtcg.animation.easing[key] = {
                $value: [parseFloat(match[1]), parseFloat(match[2]), parseFloat(match[3]), parseFloat(match[4])],
                $type: 'cubicBezier',
            };
        } else {
            dtcg.animation.easing[key] = {
                $value: value,
                $type: 'cubicBezier',
            };
        }
    }

    // Convert z-index
    dtcg.zIndex = {};
    if (includeDescriptions) {
        dtcg.zIndex.$description = 'Z-index layering tokens';
    }

    for (const [key, value] of Object.entries(tokens.zIndex)) {
        dtcg.zIndex[key] = {
            $value: value,
            $type: 'number',
        };
    }

    return dtcg;
}

/**
 * Import DTCG format to DesignTokens
 */
export function importFromDTCG(dtcg: Record<string, any>): Partial<DesignTokens> {
    const tokens: Partial<DesignTokens> = {};

    // Helper to extract value from DTCG token
    const getValue = (token: any): any => {
        if (token && typeof token === 'object' && '$value' in token) {
            return token.$value;
        }
        return token;
    };

    // Import colors
    if (dtcg.colors) {
        tokens.colors = {} as any;
        for (const [paletteName, palette] of Object.entries(dtcg.colors)) {
            if (paletteName.startsWith('$')) continue; // Skip metadata
            tokens.colors[paletteName as keyof typeof tokens.colors] = {} as ColorPalette;
            for (const [shade, token] of Object.entries(palette as any)) {
                const value = getValue(token);
                tokens.colors[paletteName as keyof typeof tokens.colors][shade as any] =
                    typeof value === 'string' ? value : dtcgColorToHex(value);
            }
        }
    }

    // Import semantic colors
    if (dtcg.semantic) {
        tokens.semantic = {} as any;
        for (const [category, colors] of Object.entries(dtcg.semantic)) {
            if (category.startsWith('$')) continue;
            tokens.semantic[category as keyof typeof tokens.semantic] = {} as any;
            for (const [name, token] of Object.entries(colors as any)) {
                const value = getValue(token);
                tokens.semantic[category as keyof typeof tokens.semantic][name as any] =
                    typeof value === 'string' ? value : dtcgColorToHex(value);
            }
        }
    }

    // Import typography
    if (dtcg.typography) {
        tokens.typography = {} as any;

        if (dtcg.typography.fontFamily) {
            tokens.typography.fontFamily = {} as any;
            for (const [key, token] of Object.entries(dtcg.typography.fontFamily)) {
                const value = getValue(token);
                tokens.typography.fontFamily[key as keyof typeof tokens.typography.fontFamily] =
                    Array.isArray(value) ? value.join(', ') : value;
            }
        }

        if (dtcg.typography.fontSize) {
            tokens.typography.fontSize = {} as any;
            for (const [key, token] of Object.entries(dtcg.typography.fontSize)) {
                const value = getValue(token);
                tokens.typography.fontSize[key as keyof typeof tokens.typography.fontSize] =
                    typeof value === 'object' ? dimensionToString(value) : value;
            }
        }

        if (dtcg.typography.fontWeight) {
            tokens.typography.fontWeight = {} as any;
            for (const [key, token] of Object.entries(dtcg.typography.fontWeight)) {
                tokens.typography.fontWeight[key as keyof typeof tokens.typography.fontWeight] = String(getValue(token));
            }
        }

        if (dtcg.typography.lineHeight) {
            tokens.typography.lineHeight = {} as any;
            for (const [key, token] of Object.entries(dtcg.typography.lineHeight)) {
                tokens.typography.lineHeight[key as keyof typeof tokens.typography.lineHeight] = String(getValue(token));
            }
        }

        if (dtcg.typography.letterSpacing) {
            tokens.typography.letterSpacing = {} as any;
            for (const [key, token] of Object.entries(dtcg.typography.letterSpacing)) {
                const value = getValue(token);
                tokens.typography.letterSpacing[key as keyof typeof tokens.typography.letterSpacing] =
                    typeof value === 'object' ? dimensionToString(value) : value;
            }
        }
    }

    // Import spacing
    if (dtcg.spacing) {
        tokens.spacing = {} as any;
        for (const [key, token] of Object.entries(dtcg.spacing)) {
            if (key.startsWith('$')) continue;
            const value = getValue(token);
            tokens.spacing[key as keyof typeof tokens.spacing] =
                typeof value === 'object' ? dimensionToString(value) : value;
        }
    }

    // Import borders
    if (dtcg.border) {
        tokens.border = {} as any;

        if (dtcg.border.width) {
            tokens.border.width = {} as any;
            for (const [key, token] of Object.entries(dtcg.border.width)) {
                const value = getValue(token);
                tokens.border.width[key as keyof typeof tokens.border.width] =
                    typeof value === 'object' ? dimensionToString(value) : value;
            }
        }

        if (dtcg.border.radius) {
            tokens.border.radius = {} as any;
            for (const [key, token] of Object.entries(dtcg.border.radius)) {
                const value = getValue(token);
                tokens.border.radius[key as keyof typeof tokens.border.radius] =
                    typeof value === 'object' ? dimensionToString(value) : value;
            }
        }
    }

    // Import shadows
    if (dtcg.shadow) {
        tokens.shadow = {} as any;
        for (const [key, token] of Object.entries(dtcg.shadow)) {
            if (key.startsWith('$')) continue;
            tokens.shadow[key as keyof typeof tokens.shadow] = getValue(token);
        }
    }

    // Import breakpoints
    if (dtcg.breakpoint) {
        tokens.breakpoint = {} as any;
        for (const [key, token] of Object.entries(dtcg.breakpoint)) {
            if (key.startsWith('$')) continue;
            const value = getValue(token);
            tokens.breakpoint[key as keyof typeof tokens.breakpoint] =
                typeof value === 'object' ? dimensionToString(value) : value;
        }
    }

    // Import animation
    if (dtcg.animation) {
        tokens.animation = {} as any;

        if (dtcg.animation.duration) {
            tokens.animation.duration = {} as any;
            for (const [key, token] of Object.entries(dtcg.animation.duration)) {
                tokens.animation.duration[key as keyof typeof tokens.animation.duration] = getValue(token);
            }
        }

        if (dtcg.animation.easing) {
            tokens.animation.easing = {} as any;
            for (const [key, token] of Object.entries(dtcg.animation.easing)) {
                const value = getValue(token);
                tokens.animation.easing[key as keyof typeof tokens.animation.easing] =
                    Array.isArray(value) ? `cubic-bezier(${value.join(', ')})` : value;
            }
        }
    }

    // Import z-index
    if (dtcg.zIndex) {
        tokens.zIndex = {} as any;
        for (const [key, token] of Object.entries(dtcg.zIndex)) {
            if (key.startsWith('$')) continue;
            tokens.zIndex[key as keyof typeof tokens.zIndex] = getValue(token);
        }
    }

    return tokens;
}
