// Color Palette Interface (50-900 scale)
export interface ColorPalette {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;  // Base color
    600: string;
    700: string;
    800: string;
    900: string;
}

// All Color Palettes
export interface ColorPalettes {
    primary: ColorPalette;
    secondary: ColorPalette;
    neutral: ColorPalette;
    success: ColorPalette;
    warning: ColorPalette;
    error: ColorPalette;
    info: ColorPalette;
}

// Semantic Color Tokens
export interface SemanticColors {
    background: {
        primary: string;
        secondary: string;
        tertiary: string;
        inverse: string;
    };
    text: {
        primary: string;
        secondary: string;
        tertiary: string;
        inverse: string;
        link: string;
        linkHover: string;
    };
    border: {
        default: string;
        hover: string;
        focus: string;
        error: string;
    };
    state: {
        success: string;
        warning: string;
        error: string;
        info: string;
    };
}

// Typography Tokens
export interface TypographyTokens {
    fontFamily: {
        sans: string;
        serif: string;
        mono: string;
    };
    fontSize: {
        xs: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
        '2xl': string;
        '3xl': string;
        '4xl': string;
    };
    fontWeight: {
        light: string;
        normal: string;
        medium: string;
        semibold: string;
        bold: string;
    };
    lineHeight: {
        tight: string;
        normal: string;
        relaxed: string;
    };
    letterSpacing: {
        tight: string;
        normal: string;
        wide: string;
    };
}

// Spacing Tokens
export interface SpacingTokens {
    0: string;
    1: string;
    2: string;
    3: string;
    4: string;
    5: string;
    6: string;
    8: string;
    10: string;
    12: string;
    16: string;
    20: string;
    24: string;
}

// Border Tokens
export interface BorderTokens {
    width: {
        none: string;
        thin: string;
        medium: string;
        thick: string;
    };
    radius: {
        none: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
        '2xl': string;
        full: string;
    };
}

// Shadow Tokens
export interface ShadowTokens {
    none: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    '2xl': string;
    inner: string;
}

// Breakpoint Tokens
export interface BreakpointTokens {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    '2xl': string;
}

// Animation Tokens
export interface AnimationTokens {
    duration: {
        fast: string;
        normal: string;
        slow: string;
    };
    easing: {
        linear: string;
        easeIn: string;
        easeOut: string;
        easeInOut: string;
    };
}

// Z-Index Tokens
export interface ZIndexTokens {
    dropdown: number;
    sticky: number;
    modal: number;
    popover: number;
    tooltip: number;
}

// Complete Design Token System
export interface DesignTokens {
    // Color palettes
    colors: ColorPalettes;

    // Semantic colors
    semantic: SemanticColors;

    // Typography
    typography: TypographyTokens;

    // Spacing
    spacing: SpacingTokens;

    // Borders
    border: BorderTokens;

    // Shadows
    shadow: ShadowTokens;

    // Breakpoints
    breakpoint: BreakpointTokens;

    // Animation
    animation: AnimationTokens;

    // Z-index
    zIndex: ZIndexTokens;

    // Legacy tokens (for backward compatibility - deprecated)
    /** @deprecated Use colors.primary[500] instead */
    primary?: string;
    /** @deprecated Use colors.primary[600] instead */
    primaryHover?: string;
    /** @deprecated Use colors.secondary[500] instead */
    secondary?: string;
    /** @deprecated Use colors.secondary[600] instead */
    secondaryHover?: string;
    /** @deprecated Use colors.error[500] instead */
    error?: string;
    /** @deprecated Use semantic.background.primary instead */
    background?: string;
    /** @deprecated Use semantic.background.secondary instead */
    surface?: string;
    /** @deprecated Use semantic.text.primary instead */
    text?: string;
    /** @deprecated Use semantic.text.inverse instead */
    textInverse?: string;
    /** @deprecated Use semantic.border.default instead */
    borderColor?: string;
    /** @deprecated Use border.radius.sm instead */
    borderRadiusSmall?: string;
    /** @deprecated Use border.radius.md instead */
    borderRadiusMedium?: string;
    /** @deprecated Use border.radius.lg instead */
    borderRadiusLarge?: string;
    /** @deprecated Use border.width.thin instead */
    borderWidth?: string;
    /** @deprecated Use spacing[1] instead */
    spacingUnit?: string;
    /** @deprecated Use typography.fontFamily.sans instead */
    fontFamily?: string;
    /** @deprecated Use typography.fontSize.sm instead */
    fontSizeSm?: string;
    /** @deprecated Use typography.fontSize.md instead */
    fontSizeMd?: string;
    /** @deprecated Use typography.fontSize.lg instead */
    fontSizeLg?: string;
    /** @deprecated Use typography.fontWeight.normal instead */
    fontWeightNormal?: string;
    /** @deprecated Use typography.fontWeight.bold instead */
    fontWeightBold?: string;
    /** @deprecated Use shadow.sm instead */
    shadowSm?: string;
    /** @deprecated Use shadow.md instead */
    shadowMd?: string;
}

export interface Theme {
    id: string;
    name: string;
    tokens: DesignTokens;
}

export interface Brand {
    id: string;
    name: string;
    themes: Theme[];
    activeThemeId: string;
}
