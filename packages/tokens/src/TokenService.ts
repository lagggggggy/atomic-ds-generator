import { Brand, Theme, DesignTokens, ColorPalette } from './types';

export class TokenService {
    private brands: Brand[] = [];
    private activeBrandId: string = '';

    constructor(initialBrands?: Brand[]) {
        if (initialBrands && initialBrands.length > 0) {
            this.brands = initialBrands;
            this.activeBrandId = initialBrands[0].id;
        }
    }

    getBrands(): Brand[] {
        return this.brands;
    }

    getActiveBrand(): Brand | undefined {
        return this.brands.find((b) => b.id === this.activeBrandId);
    }

    setActiveBrand(id: string) {
        if (this.brands.some((b) => b.id === id)) {
            this.activeBrandId = id;
        }
    }

    getActiveTheme(): Theme | undefined {
        const brand = this.getActiveBrand();
        if (!brand) return undefined;
        return brand.themes.find((t) => t.id === brand.activeThemeId);
    }

    setActiveTheme(themeId: string) {
        const brand = this.getActiveBrand();
        if (brand && brand.themes.some((t) => t.id === themeId)) {
            brand.activeThemeId = themeId;
        }
    }

    /**
     * Update a token value (supports nested paths)
     * @example updateToken('colors.primary.500', '#ff0000')
     * @example updateToken('semantic.background.primary', '#ffffff')
     */
    updateToken(path: string, value: string) {
        const theme = this.getActiveTheme();
        if (!theme) return;

        const keys = path.split('.');
        let current: any = theme.tokens;

        for (let i = 0; i < keys.length - 1; i++) {
            if (!current[keys[i]]) {
                current[keys[i]] = {};
            }
            current = current[keys[i]];
        }

        current[keys[keys.length - 1]] = value;
    }

    /**
     * Get a token value by path
     * @example getToken('colors.primary.500')
     * @example getToken('semantic.background.primary')
     */
    getToken(path: string): string | undefined {
        const theme = this.getActiveTheme();
        if (!theme) return undefined;

        const keys = path.split('.');
        let current: any = theme.tokens;

        for (const key of keys) {
            if (current[key] === undefined) return undefined;
            current = current[key];
        }

        return typeof current === 'string' ? current : undefined;
    }

    /**
     * Generates CSS variables for the current theme
     * Supports hierarchical token structure
     */
    toCssVariables(): string {
        const theme = this.getActiveTheme();
        if (!theme) return '';

        const variables: string[] = [];

        // Helper function to flatten nested objects
        const flatten = (obj: any, prefix: string = '') => {
            for (const [key, value] of Object.entries(obj)) {
                const cssKey = prefix ? `${prefix}-${key}` : key;

                if (typeof value === 'string') {
                    variables.push(`--ds-${cssKey}: ${value};`);
                } else if (typeof value === 'number') {
                    variables.push(`--ds-${cssKey}: ${value};`);
                } else if (typeof value === 'object' && value !== null) {
                    flatten(value, cssKey);
                }
            }
        };

        flatten(theme.tokens);

        return variables.join('\n');
    }

    /**
     * Generates CSS variables as an object (useful for CSS-in-JS)
     */
    toCssVariablesObject(): Record<string, string | number> {
        const theme = this.getActiveTheme();
        if (!theme) return {};

        const variables: Record<string, string | number> = {};

        const flatten = (obj: any, prefix: string = '') => {
            for (const [key, value] of Object.entries(obj)) {
                const cssKey = prefix ? `${prefix}-${key}` : key;

                if (typeof value === 'string' || typeof value === 'number') {
                    variables[`--ds-${cssKey}`] = value;
                } else if (typeof value === 'object' && value !== null) {
                    flatten(value, cssKey);
                }
            }
        };

        flatten(theme.tokens);

        return variables;
    }

    /**
     * Generates a CSS string that can be injected into a style tag
     */
    toCssString(): string {
        const variables = this.toCssVariables();
        if (!variables) return '';

        return `:root {\n  ${variables.split('\n').join('\n  ')}\n}`;
    }

    /**
     * Get all color palette values for a specific palette
     */
    getColorPalette(paletteName: keyof DesignTokens['colors']): ColorPalette | undefined {
        const theme = this.getActiveTheme();
        if (!theme) return undefined;

        return theme.tokens.colors?.[paletteName];
    }

    /**
     * Get all semantic colors
     */
    getSemanticColors() {
        const theme = this.getActiveTheme();
        if (!theme) return undefined;

        return theme.tokens.semantic;
    }
}
