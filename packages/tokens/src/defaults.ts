import { DesignTokens } from './types';

/**
 * Default Design Tokens
 * Production-ready token system with comprehensive color palettes
 */
export const defaultTokens: DesignTokens = {
    // ===== COLOR PALETTES =====
    colors: {
        // Primary (Blue) - Main brand color
        primary: {
            50: '#eff6ff',
            100: '#dbeafe',
            200: '#bfdbfe',
            300: '#93c5fd',
            400: '#60a5fa',
            500: '#3b82f6',  // Base
            600: '#2563eb',
            700: '#1d4ed8',
            800: '#1e40af',
            900: '#1e3a8a',
        },

        // Secondary (Slate) - Supporting brand color
        secondary: {
            50: '#f8fafc',
            100: '#f1f5f9',
            200: '#e2e8f0',
            300: '#cbd5e1',
            400: '#94a3b8',
            500: '#64748b',  // Base
            600: '#475569',
            700: '#334155',
            800: '#1e293b',
            900: '#0f172a',
        },

        // Neutral (Gray) - UI elements
        neutral: {
            50: '#fafafa',
            100: '#f4f4f5',
            200: '#e4e4e7',
            300: '#d4d4d8',
            400: '#a1a1aa',
            500: '#71717a',  // Base
            600: '#52525b',
            700: '#3f3f46',
            800: '#27272a',
            900: '#18181b',
        },

        // Success (Green) - Success states
        success: {
            50: '#f0fdf4',
            100: '#dcfce7',
            200: '#bbf7d0',
            300: '#86efac',
            400: '#4ade80',
            500: '#22c55e',  // Base
            600: '#16a34a',
            700: '#15803d',
            800: '#166534',
            900: '#14532d',
        },

        // Warning (Amber) - Warning states
        warning: {
            50: '#fffbeb',
            100: '#fef3c7',
            200: '#fde68a',
            300: '#fcd34d',
            400: '#fbbf24',
            500: '#f59e0b',  // Base
            600: '#d97706',
            700: '#b45309',
            800: '#92400e',
            900: '#78350f',
        },

        // Error (Red) - Error states
        error: {
            50: '#fef2f2',
            100: '#fee2e2',
            200: '#fecaca',
            300: '#fca5a5',
            400: '#f87171',
            500: '#ef4444',  // Base
            600: '#dc2626',
            700: '#b91c1c',
            800: '#991b1b',
            900: '#7f1d1d',
        },

        // Info (Cyan) - Info states
        info: {
            50: '#ecfeff',
            100: '#cffafe',
            200: '#a5f3fc',
            300: '#67e8f9',
            400: '#22d3ee',
            500: '#06b6d4',  // Base
            600: '#0891b2',
            700: '#0e7490',
            800: '#155e75',
            900: '#164e63',
        },
    },

    // ===== SEMANTIC COLORS =====
    semantic: {
        background: {
            primary: '#ffffff',           // Main background
            secondary: '#f8fafc',         // Card/surface background
            tertiary: '#f1f5f9',          // Hover states
            inverse: '#0f172a',           // Dark backgrounds
        },
        text: {
            primary: '#0f172a',           // Main text
            secondary: '#64748b',         // Muted text
            tertiary: '#94a3b8',          // Disabled text
            inverse: '#ffffff',           // Text on dark backgrounds
            link: '#3b82f6',              // Link color
            linkHover: '#2563eb',         // Link hover
        },
        border: {
            default: '#e2e8f0',           // Default border
            hover: '#cbd5e1',             // Hover border
            focus: '#3b82f6',             // Focus border
            error: '#ef4444',             // Error border
        },
        state: {
            success: '#22c55e',           // Success state
            warning: '#f59e0b',           // Warning state
            error: '#ef4444',             // Error state
            info: '#06b6d4',              // Info state
        },
    },

    // ===== TYPOGRAPHY =====
    typography: {
        fontFamily: {
            sans: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            serif: 'Georgia, Cambria, "Times New Roman", Times, serif',
            mono: '"Fira Code", "Courier New", Courier, monospace',
        },
        fontSize: {
            xs: '0.75rem',      // 12px
            sm: '0.875rem',     // 14px
            md: '1rem',         // 16px (base)
            lg: '1.125rem',     // 18px
            xl: '1.25rem',      // 20px
            '2xl': '1.5rem',    // 24px
            '3xl': '1.875rem',  // 30px
            '4xl': '2.25rem',   // 36px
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

    // ===== SPACING =====
    spacing: {
        0: '0',
        1: '0.25rem',   // 4px
        2: '0.5rem',    // 8px
        3: '0.75rem',   // 12px
        4: '1rem',      // 16px
        5: '1.25rem',   // 20px
        6: '1.5rem',    // 24px
        8: '2rem',      // 32px
        10: '2.5rem',   // 40px
        12: '3rem',     // 48px
        16: '4rem',     // 64px
        20: '5rem',     // 80px
        24: '6rem',     // 96px
    },

    // ===== BORDERS =====
    border: {
        width: {
            none: '0',
            thin: '1px',
            medium: '2px',
            thick: '4px',
        },
        radius: {
            none: '0',
            sm: '0.125rem',   // 2px
            md: '0.375rem',   // 6px
            lg: '0.5rem',     // 8px
            xl: '0.75rem',    // 12px
            '2xl': '1rem',    // 16px
            full: '9999px',
        },
    },

    // ===== SHADOWS =====
    shadow: {
        none: 'none',
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
        inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
    },

    // ===== BREAKPOINTS =====
    breakpoint: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
    },

    // ===== ANIMATION =====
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

    // ===== Z-INDEX =====
    zIndex: {
        dropdown: 1000,
        sticky: 1100,
        modal: 1200,
        popover: 1300,
        tooltip: 1400,
    },

    // ===== LEGACY TOKENS (Backward Compatibility) =====
    // These map to the new token structure
    primary: '#3b82f6',
    primaryHover: '#2563eb',
    secondary: '#64748b',
    secondaryHover: '#475569',
    error: '#ef4444',
    background: '#ffffff',
    surface: '#f8fafc',
    text: '#0f172a',
    textInverse: '#ffffff',
    borderColor: '#e2e8f0',
    borderRadiusSmall: '0.125rem',
    borderRadiusMedium: '0.375rem',
    borderRadiusLarge: '0.5rem',
    borderWidth: '1px',
    spacingUnit: '0.25rem',
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSizeSm: '0.875rem',
    fontSizeMd: '1rem',
    fontSizeLg: '1.125rem',
    fontWeightNormal: '400',
    fontWeightBold: '700',
    shadowSm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    shadowMd: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
};

/**
 * Dark Mode Tokens
 * Can be used for dark theme support
 */
export const darkTokens: Partial<DesignTokens> = {
    semantic: {
        background: {
            primary: '#0f172a',
            secondary: '#1e293b',
            tertiary: '#334155',
            inverse: '#ffffff',
        },
        text: {
            primary: '#f8fafc',
            secondary: '#cbd5e1',
            tertiary: '#94a3b8',
            inverse: '#0f172a',
            link: '#60a5fa',
            linkHover: '#93c5fd',
        },
        border: {
            default: '#334155',
            hover: '#475569',
            focus: '#60a5fa',
            error: '#f87171',
        },
        state: {
            success: '#4ade80',
            warning: '#fbbf24',
            error: '#f87171',
            info: '#22d3ee',
        },
    },
};
