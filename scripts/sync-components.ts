import fs from 'fs';
import path from 'path';
import { generateCode, DesignTokens, ComponentType } from '@atomic/core';
import { TokenService, defaultTokens } from '@atomic/tokens';

const COMPONENTS: ComponentType[] = ['button', 'input', 'checkbox', 'checkbox-group', 'card', 'radio', 'toggle', 'label', 'badge', 'spinner', 'icon', 'avatar', 'divider', 'link', 'text'];

const REACT_STORYBOOK_DIR = path.resolve(process.cwd(), 'apps/storybook-react/src/ds');
const ANGULAR_STORYBOOK_DIR = path.resolve(process.cwd(), 'apps/storybook-angular/src/app/ds');
const WEB_STORYBOOK_DIR = path.resolve(process.cwd(), 'apps/storybook-web/src/ds');

// Ensure directories exist
if (!fs.existsSync(REACT_STORYBOOK_DIR)) {
    fs.mkdirSync(REACT_STORYBOOK_DIR, { recursive: true });
}
if (!fs.existsSync(ANGULAR_STORYBOOK_DIR)) {
    fs.mkdirSync(ANGULAR_STORYBOOK_DIR, { recursive: true });
}
if (!fs.existsSync(WEB_STORYBOOK_DIR)) {
    fs.mkdirSync(WEB_STORYBOOK_DIR, { recursive: true });
}

// Initialize tokens with new default token system
const tokenService = new TokenService([
    {
        id: 'brand-a',
        name: 'Brand A',
        activeThemeId: 'light',
        themes: [
            {
                id: 'light',
                name: 'Light',
                tokens: defaultTokens,
            },
        ],
    },
]);

const tokens = tokenService.getActiveTheme()?.tokens;

if (!tokens) {
    console.error('No tokens found');
    process.exit(1);
}


// Generate React Components
console.log('Generating React Components...');
COMPONENTS.forEach(component => {
    const files = generateCode(component, tokens, 'native-react');
    files.forEach(file => {
        const filePath = path.join(REACT_STORYBOOK_DIR, file.fileName);
        fs.writeFileSync(filePath, file.content);
        console.log(`Generated React ${file.fileName}`);
    });
});

// Generate Angular Components
console.log('Generating Angular Components...');
COMPONENTS.forEach(component => {
    const files = generateCode(component, tokens, 'native-angular');
    files.forEach(file => {
        const filePath = path.join(ANGULAR_STORYBOOK_DIR, file.fileName);
        fs.writeFileSync(filePath, file.content);
        console.log(`Generated Angular ${file.fileName}`);
    });
});

// Generate Web Components
console.log('Generating Web Components...');
COMPONENTS.forEach(component => {
    const files = generateCode(component, tokens, 'web-component');
    files.forEach(file => {
        const filePath = path.join(WEB_STORYBOOK_DIR, file.fileName);
        fs.writeFileSync(filePath, file.content);
        console.log(`Generated Web Component ${file.fileName}`);
    });
});

// Generate Tokens CSS
console.log('Generating Tokens CSS...');
const cssVariables = `:root {\n${tokenService.toCssVariables()}\n}`;

const reactTokensPath = path.join(REACT_STORYBOOK_DIR, 'tokens.css');
fs.writeFileSync(reactTokensPath, cssVariables);
console.log(`Generated React tokens.css`);

const angularTokensPath = path.join(ANGULAR_STORYBOOK_DIR, 'tokens.css');
fs.writeFileSync(angularTokensPath, cssVariables);
console.log(`Generated Angular tokens.css`);

const webTokensPath = path.join(WEB_STORYBOOK_DIR, 'tokens.css');
fs.writeFileSync(webTokensPath, cssVariables);
console.log(`Generated Web tokens.css`);

console.log('Done!');
