import { DesignTokens } from './types';
import { generateBrandPalettes } from './colorUtils';

/**
 * Generate a complete design token set from custom brand colors
 * Supports both light and dark modes
 */
export function generateTokensFromBrand(options: {
    brandColors: {
        primary: string;
        secondary?: string;
        success?: string;
        warning?: string;
        error?: string;
        info?: string;
    };
    mode?: 'light' | 'dark';
}): DesignTokens {
    const { brandColors, mode = 'light' } = options;

    // Generate color palettes from brand colors
    const colors = generateBrandPalettes(brandColors);

    // Light mode semantic colors
    const lightSemantic = {
        background: {
            primary: '#ffffff',
            secondary: colors.neutral[50],
            tertiary: colors.neutral[100],
            inverse: colors.neutral[900],
        },
        text: {
            primary: colors.neutral[900],
            secondary: colors.neutral[600],
            tertiary: colors.neutral[400],
            inverse: '#ffffff',
            link: colors.primary[600],
            linkHover: colors.primary[700],
        },
        border: {
            default: colors.neutral[200],
            hover: colors.neutral[300],
            focus: colors.primary[500],
            error: colors.error[500],
        },
        state: {
            success: colors.success[500],
            warning: colors.warning[500],
            error: colors.error[500],
            info: colors.info[500],
        },
    };

    // Dark mode semantic colors
    const darkSemantic = {
        background: {
            primary: colors.neutral[900],
            secondary: colors.neutral[800],
            tertiary: colors.neutral[700],
            inverse: '#ffffff',
        },
        text: {
            primary: colors.neutral[50],
            secondary: colors.neutral[300],
            tertiary: colors.neutral[500],
            inverse: colors.neutral[900],
            link: colors.primary[400],
            linkHover: colors.primary[300],
        },
        border: {
            default: colors.neutral[700],
            hover: colors.neutral[600],
            focus: colors.primary[500],
            error: colors.error[400],
        },
        state: {
            success: colors.success[400],
            warning: colors.warning[400],
            error: colors.error[400],
            info: colors.info[400],
        },
    };

    const semantic = mode === 'dark' ? darkSemantic : lightSemantic;

    // Complete token set
    return {
        colors,
        semantic,
        typography: {
            fontFamily: {
                sans: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                serif: 'Georgia, Cambria, "Times New Roman", Times, serif',
                mono: '"Fira Code", "Courier New", Courier, monospace',
            },
            fontSize: {
                xs: '0.75rem',
                sm: '0.875rem',
                md: '1rem',
                lg: '1.125rem',
                xl: '1.25rem',
                '2xl': '1.5rem',
                '3xl': '1.875rem',
                '4xl': '2.25rem',
            },
            fontWeight: {
                light: '300',
                normal: '400',
                medium: '500',
                semibold: '600',
                bold: '700',
            },
            lineHeight: {
                tight: '1.25',
                normal: '1.5',
                relaxed: '1.75',
            },
            letterSpacing: {
                tight: '-0.025em',
                normal: '0',
                wide: '0.025em',
            },
        },
        spacing: {
            0: '0',
            1: '0.25rem',
            2: '0.5rem',
            3: '0.75rem',
            4: '1rem',
            5: '1.25rem',
            6: '1.5rem',
            8: '2rem',
            10: '2.5rem',
            12: '3rem',
            16: '4rem',
            20: '5rem',
            24: '6rem',
        },
        border: {
            width: {
                none: '0',
                thin: '1px',
                medium: '2px',
                thick: '4px',
            },
            radius: {
                none: '0',
                sm: '0.125rem',
                md: '0.375rem',
                lg: '0.5rem',
                xl: '0.75rem',
                '2xl': '1rem',
                full: '9999px',
            },
        },
        shadow: {
            none: 'none',
            sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
            md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
            lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
            xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
            '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
            inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
        },
        breakpoint: {
            sm: '640px',
            md: '768px',
            lg: '1024px',
            xl: '1280px',
            '2xl': '1536px',
        },
        animation: {
            duration: {
                fast: '150ms',
                normal: '300ms',
                slow: '500ms',
            },
            easing: {
                linear: 'linear',
                easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
                easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
                easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
            },
        },
        zIndex: {
            dropdown: 1000,
            sticky: 1100,
            modal: 1200,
            popover: 1300,
            tooltip: 1400,
        },
        // Legacy tokens for backward compatibility
        primary: colors.primary[500],
        primaryHover: colors.primary[600],
        secondary: colors.secondary[500],
        secondaryHover: colors.secondary[600],
        error: colors.error[500],
        background: semantic.background.primary,
        surface: semantic.background.secondary,
        text: semantic.text.primary,
        textInverse: semantic.text.inverse,
        borderColor: semantic.border.default,
        borderRadiusSmall: '0.125rem',
        borderRadiusMedium: '0.375rem',
        borderRadiusLarge: '0.5rem',
        borderWidth: '1px',
        spacingUnit: '0.25rem',
        fontFamily:
            'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSizeSm: '0.875rem',
        fontSizeMd: '1rem',
        fontSizeLg: '1.125rem',
        fontWeightNormal: '400',
        fontWeightBold: '700',
        shadowSm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        shadowMd: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    };
}

/**
 * Example: Generate tokens for a custom brand
 */
export const exampleBrandTokens = {
    // Tech Startup Brand (Purple/Indigo)
    techStartup: {
        light: generateTokensFromBrand({
            brandColors: {
                primary: '#6366f1', // Indigo
                secondary: '#8b5cf6', // Purple
                success: '#10b981', // Emerald
                warning: '#f59e0b', // Amber
                error: '#ef4444', // Red
                info: '#3b82f6', // Blue
            },
            mode: 'light',
        }),
        dark: generateTokensFromBrand({
            brandColors: {
                primary: '#6366f1',
                secondary: '#8b5cf6',
                success: '#10b981',
                warning: '#f59e0b',
                error: '#ef4444',
                info: '#3b82f6',
            },
            mode: 'dark',
        }),
    },

    // E-commerce Brand (Orange/Teal)
    ecommerce: {
        light: generateTokensFromBrand({
            brandColors: {
                primary: '#f97316', // Orange
                secondary: '#14b8a6', // Teal
                success: '#22c55e', // Green
                warning: '#eab308', // Yellow
                error: '#dc2626', // Red
                info: '#0ea5e9', // Sky
            },
            mode: 'light',
        }),
        dark: generateTokensFromBrand({
            brandColors: {
                primary: '#f97316',
                secondary: '#14b8a6',
                success: '#22c55e',
                warning: '#eab308',
                error: '#dc2626',
                info: '#0ea5e9',
            },
            mode: 'dark',
        }),
    },

    // Finance Brand (Blue/Green)
    finance: {
        light: generateTokensFromBrand({
            brandColors: {
                primary: '#0284c7', // Sky Blue
                secondary: '#059669', // Green
                success: '#16a34a', // Green
                warning: '#ca8a04', // Yellow
                error: '#b91c1c', // Red
                info: '#2563eb', // Blue
            },
            mode: 'light',
        }),
        dark: generateTokensFromBrand({
            brandColors: {
                primary: '#0284c7',
                secondary: '#059669',
                success: '#16a34a',
                warning: '#ca8a04',
                error: '#b91c1c',
                info: '#2563eb',
            },
            mode: 'dark',
        }),
    },
};
