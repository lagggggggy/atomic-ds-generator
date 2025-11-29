import { generateTokensFromBrand, exampleBrandTokens, TokenService } from '@atomic/tokens';

/**
 * Example: Generate custom brand tokens
 * 
 * This example demonstrates how to:
 * 1. Generate tokens from custom brand colors
 * 2. Support both light and dark modes
 * 3. Use the generated tokens with TokenService
 */

// Example 1: Generate tokens for a custom brand
console.log('=== Example 1: Custom Brand Tokens ===\n');

const myBrandTokens = {
    light: generateTokensFromBrand({
        brandColors: {
            primary: '#6366f1',    // Your brand's primary color
            secondary: '#8b5cf6',  // Optional: secondary color
            success: '#10b981',    // Optional: success color
            warning: '#f59e0b',    // Optional: warning color
            error: '#ef4444',      // Optional: error color
            info: '#3b82f6',       // Optional: info color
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
};

console.log('Generated color palette for primary color:');
console.log(JSON.stringify(myBrandTokens.light.colors.primary, null, 2));

console.log('\nLight mode semantic colors:');
console.log(JSON.stringify(myBrandTokens.light.semantic.background, null, 2));

console.log('\nDark mode semantic colors:');
console.log(JSON.stringify(myBrandTokens.dark.semantic.background, null, 2));

// Example 2: Use with TokenService
console.log('\n\n=== Example 2: TokenService with Light/Dark Themes ===\n');

const tokenService = new TokenService([
    {
        id: 'my-brand',
        name: 'My Brand',
        activeThemeId: 'light',
        themes: [
            {
                id: 'light',
                name: 'Light Theme',
                tokens: myBrandTokens.light,
            },
            {
                id: 'dark',
                name: 'Dark Theme',
                tokens: myBrandTokens.dark,
            },
        ],
    },
]);

console.log('Light theme CSS variables (first 10):');
const lightCss = tokenService.toCssVariables();
console.log(lightCss.split('\n').slice(0, 10).join('\n'));

// Switch to dark theme
tokenService.setActiveTheme('dark');
console.log('\n\nDark theme CSS variables (first 10):');
const darkCss = tokenService.toCssVariables();
console.log(darkCss.split('\n').slice(0, 10).join('\n'));

// Example 3: Use pre-built example brands
console.log('\n\n=== Example 3: Pre-built Example Brands ===\n');

console.log('Available example brands:');
console.log('- techStartup (Indigo/Purple)');
console.log('- ecommerce (Orange/Teal)');
console.log('- finance (Blue/Green)');

console.log('\nTech Startup brand primary colors:');
console.log('Light mode:', exampleBrandTokens.techStartup.light.colors.primary[500]);
console.log('Dark mode:', exampleBrandTokens.techStartup.dark.colors.primary[500]);

console.log('\nE-commerce brand primary colors:');
console.log('Light mode:', exampleBrandTokens.ecommerce.light.colors.primary[500]);
console.log('Dark mode:', exampleBrandTokens.ecommerce.dark.colors.primary[500]);

// Example 4: Generate CSS file
console.log('\n\n=== Example 4: Generate CSS File ===\n');

tokenService.setActiveTheme('light');
const cssString = tokenService.toCssString();
console.log('Complete CSS output (first 500 chars):');
console.log(cssString.substring(0, 500) + '...');

console.log('\n\n✅ Examples complete!');
console.log('\nNext steps:');
console.log('1. Use generateTokensFromBrand() with your brand colors');
console.log('2. Create light and dark themes');
console.log('3. Use TokenService to manage and generate CSS');
console.log('4. Apply tokens to your components');
