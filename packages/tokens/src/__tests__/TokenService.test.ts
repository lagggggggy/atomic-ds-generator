import { describe, it, expect, beforeEach } from 'vitest';
import { TokenService } from '../TokenService';
import type { Brand } from '../types';

const mockBrand: Brand = {
    id: 'test-brand',
    name: 'Test Brand',
    activeThemeId: 'light',
    themes: [
        {
            id: 'light',
            name: 'Light Theme',
            tokens: {
                primary: '#3b82f6',
                primaryHover: '#2563eb',
                secondary: '#64748b',
                secondaryHover: '#475569',
                error: '#ef4444',
                background: '#ffffff',
                surface: '#f8fafc',
                text: '#0f172a',
                textInverse: '#ffffff',
                border: '#e2e8f0',
                borderRadiusSmall: '0.25rem',
                borderRadiusMedium: '0.5rem',
                borderRadiusLarge: '1rem',
                borderWidth: '1px',
                spacingUnit: '0.25rem',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSizeSm: '0.875rem',
                fontSizeMd: '1rem',
                fontSizeLg: '1.125rem',
                fontWeightNormal: '400',
                fontWeightBold: '600',
                shadowSm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
                shadowMd: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            },
        },
        {
            id: 'dark',
            name: 'Dark Theme',
            tokens: {
                primary: '#60a5fa',
                primaryHover: '#3b82f6',
                secondary: '#94a3b8',
                secondaryHover: '#cbd5e1',
                error: '#f87171',
                background: '#0f172a',
                surface: '#1e293b',
                text: '#f1f5f9',
                textInverse: '#0f172a',
                border: '#334155',
                borderRadiusSmall: '0.25rem',
                borderRadiusMedium: '0.5rem',
                borderRadiusLarge: '1rem',
                borderWidth: '1px',
                spacingUnit: '0.25rem',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSizeSm: '0.875rem',
                fontSizeMd: '1rem',
                fontSizeLg: '1.125rem',
                fontWeightNormal: '400',
                fontWeightBold: '600',
                shadowSm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
                shadowMd: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            },
        },
    ],
};

describe('TokenService', () => {
    let tokenService: TokenService;

    beforeEach(() => {
        tokenService = new TokenService([mockBrand]);
    });

    describe('Initialization', () => {
        it('should initialize with brands', () => {
            expect(tokenService).toBeDefined();
        });

        it('should set first brand as active by default', () => {
            const activeBrand = tokenService.getActiveBrand();
            expect(activeBrand).toBeDefined();
            expect(activeBrand?.id).toBe('test-brand');
        });

        it('should set brand\'s active theme', () => {
            const activeTheme = tokenService.getActiveTheme();
            expect(activeTheme).toBeDefined();
            expect(activeTheme?.id).toBe('light');
        });
    });

    describe('Brand Management', () => {
        it('should get all brands', () => {
            const brands = tokenService.getBrands();
            expect(brands).toHaveLength(1);
            expect(brands[0].id).toBe('test-brand');
        });

        it('should get active brand', () => {
            const brand = tokenService.getActiveBrand();
            expect(brand?.id).toBe('test-brand');
            expect(brand?.name).toBe('Test Brand');
        });

        it('should switch active brand', () => {
            const newBrand: Brand = {
                id: 'brand-2',
                name: 'Brand 2',
                activeThemeId: 'light',
                themes: mockBrand.themes,
            };

            tokenService = new TokenService([mockBrand, newBrand]);
            tokenService.setActiveBrand('brand-2');

            const activeBrand = tokenService.getActiveBrand();
            expect(activeBrand?.id).toBe('brand-2');
        });
    });

    describe('Theme Management', () => {
        it('should get active theme', () => {
            const theme = tokenService.getActiveTheme();
            expect(theme?.id).toBe('light');
            expect(theme?.name).toBe('Light Theme');
        });

        it('should get theme tokens', () => {
            const theme = tokenService.getActiveTheme();
            expect(theme?.tokens.primary).toBe('#3b82f6');
            expect(theme?.tokens.background).toBe('#ffffff');
        });

        it('should switch theme within brand', () => {
            tokenService.setActiveTheme('dark');

            const theme = tokenService.getActiveTheme();
            expect(theme?.id).toBe('dark');
            expect(theme?.tokens.background).toBe('#0f172a');
        });

        it('should get all themes for active brand', () => {
            const brand = tokenService.getActiveBrand();
            expect(brand?.themes).toHaveLength(2);
            expect(brand?.themes[0].id).toBe('light');
            expect(brand?.themes[1].id).toBe('dark');
        });
    });

    describe('CSS Variable Generation', () => {
        it('should generate CSS variables from tokens', () => {
            // Reset to light theme
            tokenService.setActiveTheme('light');
            const css = tokenService.toCssVariables();

            expect(css).toContain('--ds-primary: #3b82f6');
            expect(css).toContain('--ds-background: #ffffff');
            expect(css).toContain('--ds-fontFamily: Inter, system-ui, sans-serif');
        });

        it('should generate CSS variables with correct format', () => {
            const css = tokenService.toCssVariables();

            // Check format: --ds-tokenName: value;
            const lines = css.split('\n').filter(line => line.trim());
            lines.forEach(line => {
                expect(line).toMatch(/--ds-\w+: .+;/);
            });
        });

        it('should generate different CSS for different themes', () => {
            tokenService.setActiveTheme('light');
            const lightCss = tokenService.toCssVariables();

            tokenService.setActiveTheme('dark');
            const darkCss = tokenService.toCssVariables();

            expect(lightCss).not.toBe(darkCss);
            expect(lightCss).toContain('--ds-background: #ffffff');
            expect(darkCss).toContain('--ds-background: #0f172a');
        });
    });

    describe('Token Access', () => {
        it('should get individual token value', () => {
            tokenService.setActiveTheme('light');
            const theme = tokenService.getActiveTheme();
            expect(theme?.tokens.primary).toBe('#3b82f6');
        });

        it('should get all tokens', () => {
            const theme = tokenService.getActiveTheme();
            const tokens = theme?.tokens;

            expect(tokens).toBeDefined();
            expect(Object.keys(tokens!)).toContain('primary');
            expect(Object.keys(tokens!)).toContain('background');
            expect(Object.keys(tokens!)).toContain('fontFamily');
        });
    });

    describe('Edge Cases', () => {
        it('should handle empty brands array', () => {
            const emptyService = new TokenService([]);
            expect(emptyService.getActiveBrand()).toBeUndefined();
            expect(emptyService.getActiveTheme()).toBeUndefined();
        });

        it('should handle invalid brand ID', () => {
            tokenService.setActiveBrand('non-existent');
            // Should keep current brand
            expect(tokenService.getActiveBrand()?.id).toBe('test-brand');
        });

        it('should handle invalid theme ID', () => {
            const currentTheme = tokenService.getActiveTheme()?.id;
            tokenService.setActiveTheme('non-existent');
            // Should keep current theme
            expect(tokenService.getActiveTheme()?.id).toBe(currentTheme);
        });
    });
});
