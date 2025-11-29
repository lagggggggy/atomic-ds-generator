import { describe, it, expect } from 'vitest';
import { generateCode } from '../generator';
import type { DesignTokens } from '../types';

const mockTokens: DesignTokens = {
    primary: '#3b82f6',
    primaryHover: '#2563eb',
    secondary: '#64748b',
    secondaryHover: '#475569',
    error: '#ef4444',
    background: '#ffffff',
    surface: '#f8fafc',
    text: '#0f172a',
    textInverse: '#ffffff',
    textSecondary: '#64748b',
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
    fontSizeXs: '0.75rem',
    fontSizeXl: '1.25rem',
    fontWeightNormal: '400',
    fontWeightMedium: '500',
    fontWeightBold: '600',
    shadowSm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    shadowMd: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
};

describe('Button Generator', () => {
    describe('Web Component (Lit)', () => {
        it('should generate valid Lit component files', () => {
            const files = generateCode('button', mockTokens, 'web-component');

            expect(files).toBeDefined();
            expect(files.length).toBeGreaterThan(0);

            const litFile = files.find(f => f.fileName === 'ds-button.ts');
            expect(litFile).toBeDefined();
            expect(litFile?.content).toContain('@customElement');
            expect(litFile?.content).toContain('ds-button');
        });

        it('should use CSS variables for styling', () => {
            const files = generateCode('button', mockTokens, 'web-component');
            const litFile = files.find(f => f.fileName === 'ds-button.ts');

            expect(litFile?.content).toContain('var(--ds-primary)');
            expect(litFile?.content).toContain('var(--ds-borderRadius');
            expect(litFile?.content).not.toContain('#3b82f6'); // No hardcoded colors
        });

        it('should include React adapter', () => {
            const files = generateCode('button', mockTokens, 'web-component');
            const reactFile = files.find(f => f.fileName.includes('react'));

            expect(reactFile).toBeDefined();
            expect(reactFile?.content).toContain('createComponent');
        });

        it('should include Angular directive', () => {
            const files = generateCode('button', mockTokens, 'web-component');
            const angularFile = files.find(f => f.fileName.includes('angular'));

            expect(angularFile).toBeDefined();
            expect(angularFile?.content).toContain('@Directive');
        });
    });

    describe('Native React', () => {
        it('should generate valid React component', () => {
            const files = generateCode('button', mockTokens, 'native-react');

            expect(files).toBeDefined();
            expect(files.length).toBeGreaterThan(0);

            const reactFile = files.find(f => f.fileName === 'Button.tsx');
            expect(reactFile).toBeDefined();
            expect(reactFile?.content).toContain('export const Button');
            expect(reactFile?.content).toContain('React.FC');
        });

        it('should use CSS variables', () => {
            const files = generateCode('button', mockTokens, 'native-react');
            const cssFile = files.find(f => f.fileName.includes('.module.css'));

            expect(cssFile?.content).toContain('var(--ds-');
            expect(cssFile?.content).not.toContain('#3b82f6');
        });

        it('should include CSS module', () => {
            const files = generateCode('button', mockTokens, 'native-react');
            const cssFile = files.find(f => f.fileName.includes('.module.css'));

            expect(cssFile).toBeDefined();
            expect(cssFile?.language).toBe('css');
        });
    });

    describe('Native Angular', () => {
        it('should generate valid Angular component', () => {
            const files = generateCode('button', mockTokens, 'native-angular');

            expect(files).toBeDefined();
            expect(files.length).toBeGreaterThan(0);

            const angularFile = files.find(f => f.fileName === 'button.component.ts');
            expect(angularFile).toBeDefined();
            expect(angularFile?.content).toContain('@Component');
            expect(angularFile?.content).toContain('ButtonComponent');
        });

        it('should include separate CSS file', () => {
            const files = generateCode('button', mockTokens, 'native-angular');
            const cssFile = files.find(f => f.fileName.includes('.component.css'));

            expect(cssFile).toBeDefined();
            expect(cssFile?.language).toBe('css');
            expect(cssFile?.content).toContain('var(--ds-');
        });
    });
});

describe('Input Generator', () => {
    it('should generate Lit component', () => {
        const files = generateCode('input', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-input.ts');

        expect(litFile).toBeDefined();
        expect(litFile?.content).toContain('@customElement');
        expect(litFile?.content).toContain('ds-input');
    });

    it('should generate React component with proper types', () => {
        const files = generateCode('input', mockTokens, 'native-react');
        const reactFile = files.find(f => f.fileName === 'Input.tsx');

        expect(reactFile?.content).toContain('InputProps');
        expect(reactFile?.content).toContain('React.FC');
    });

    it('should generate Angular component', () => {
        const files = generateCode('input', mockTokens, 'native-angular');
        const angularFile = files.find(f => f.fileName === 'input.component.ts');

        expect(angularFile?.content).toContain('@Input()');
        expect(angularFile?.content).toContain('@Component');
    });

    it('should support error states', () => {
        const files = generateCode('input', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-input.ts');

        expect(litFile?.content).toContain('error');
    });

    it('should support different input types', () => {
        const files = generateCode('input', mockTokens, 'native-react');
        const reactFile = files.find(f => f.fileName === 'Input.tsx');

        expect(reactFile?.content).toContain('InputHTMLAttributes');
    });

});

describe('Checkbox Generator', () => {
    it('should generate checkbox component', () => {
        const files = generateCode('checkbox', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-checkbox.ts');

        expect(litFile).toBeDefined();
        expect(litFile?.content).toContain('checkbox');
        expect(litFile?.content).toContain('label');
    });

    it('should support indeterminate state', () => {
        const files = generateCode('checkbox', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-checkbox.ts');

        expect(litFile?.content).toContain('indeterminate');
    });

    it('should handle indeterminate in React with useRef', () => {
        const files = generateCode('checkbox', mockTokens, 'native-react');
        const reactFile = files.find(f => f.fileName === 'Checkbox.tsx');

        expect(reactFile?.content).toContain('useRef');
        expect(reactFile?.content).toContain('useEffect');
        expect(reactFile?.content).toContain('indeterminate');
    });
});

describe('CheckboxGroup Generator', () => {
    it('should generate molecule component', () => {
        const files = generateCode('checkbox-group', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-checkbox-group.ts');

        expect(litFile?.content).toContain('fieldset');
        expect(litFile?.content).toContain('legend');
    });

    it('should support orientation', () => {
        const files = generateCode('checkbox-group', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-checkbox-group.ts');

        expect(litFile?.content).toContain('vertical');
        expect(litFile?.content).toContain('horizontal');
    });

    it('should support error messages', () => {
        const files = generateCode('checkbox-group', mockTokens, 'native-react');
        const reactFile = files.find(f => f.fileName === 'CheckboxGroup.tsx');

        expect(reactFile?.content).toContain('error');
    });
});

describe('Card Generator', () => {
    it('should generate organism component with slots', () => {
        const files = generateCode('card', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-card.ts');

        expect(litFile).toBeDefined();
        expect(litFile?.content).toContain('slot');
    });

    it('should support title prop', () => {
        const files = generateCode('card', mockTokens, 'native-react');
        const reactFile = files.find(f => f.fileName === 'Card.tsx');

        expect(reactFile?.content).toContain('title');
    });

    it('should support disabled state', () => {
        const files = generateCode('card', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-card.ts');

        expect(litFile?.content).toContain('disabled');
    });

    it('should have hover effects', () => {
        const files = generateCode('card', mockTokens, 'native-react');
        const cssFile = files.find(f => f.fileName.includes('.module.css'));

        expect(cssFile?.content).toContain(':hover');
        expect(cssFile?.content).toContain('transform');
    });
});

describe('Radio Generator', () => {
    describe('Web Component (Lit)', () => {
        it('should generate valid Lit component', () => {
            const files = generateCode('radio', mockTokens, 'web-component');
            const litFile = files.find(f => f.fileName === 'ds-radio.ts');

            expect(litFile).toBeDefined();
            expect(litFile?.content).toContain('@customElement');
            expect(litFile?.content).toContain('ds-radio');
        });

        it('should use CSS variables', () => {
            const files = generateCode('radio', mockTokens, 'web-component');
            const litFile = files.find(f => f.fileName === 'ds-radio.ts');

            expect(litFile?.content).toContain('var(--ds-');
            expect(litFile?.content).not.toContain('#3b82f6');
        });

        it('should include React adapter', () => {
            const files = generateCode('radio', mockTokens, 'web-component');
            const reactFile = files.find(f => f.fileName.includes('react'));

            expect(reactFile).toBeDefined();
            expect(reactFile?.content).toContain('createComponent');
        });

        it('should include Angular directive', () => {
            const files = generateCode('radio', mockTokens, 'web-component');
            const angularFile = files.find(f => f.fileName.includes('angular'));

            expect(angularFile).toBeDefined();
            expect(angularFile?.content).toContain('@Directive');
        });

        it('should handle radio-specific properties', () => {
            const files = generateCode('radio', mockTokens, 'web-component');
            const litFile = files.find(f => f.fileName === 'ds-radio.ts');

            expect(litFile?.content).toContain('type="radio"');
            expect(litFile?.content).toContain('name');
            expect(litFile?.content).toContain('checked');
        });
    });

    describe('Native React', () => {
        it('should generate valid React component', () => {
            const files = generateCode('radio', mockTokens, 'native-react');
            const reactFile = files.find(f => f.fileName === 'Radio.tsx');

            expect(reactFile).toBeDefined();
            expect(reactFile?.content).toContain('export const Radio');
            expect(reactFile?.content).toContain('React.FC');
        });

        it('should use CSS variables in CSS module', () => {
            const files = generateCode('radio', mockTokens, 'native-react');
            const cssFile = files.find(f => f.fileName.includes('.module.css'));

            expect(cssFile?.content).toContain('var(--ds-');
            expect(cssFile?.content).not.toContain('#3b82f6');
        });

        it('should include proper TypeScript types', () => {
            const files = generateCode('radio', mockTokens, 'native-react');
            const reactFile = files.find(f => f.fileName === 'Radio.tsx');

            expect(reactFile?.content).toContain('RadioProps');
            expect(reactFile?.content).toContain('InputHTMLAttributes');
        });
    });

    describe('Native Angular', () => {
        it('should generate valid Angular component', () => {
            const files = generateCode('radio', mockTokens, 'native-angular');
            const angularFile = files.find(f => f.fileName === 'radio.component.ts');

            expect(angularFile).toBeDefined();
            expect(angularFile?.content).toContain('@Component');
            expect(angularFile?.content).toContain('RadioComponent');
        });

        it('should use CSS variables in styles', () => {
            const files = generateCode('radio', mockTokens, 'native-angular');
            const cssFile = files.find(f => f.fileName.includes('.component.css'));

            expect(cssFile?.content).toContain('var(--ds-');
            expect(cssFile?.content).not.toContain('#3b82f6');
        });

        it('should include event emitter', () => {
            const files = generateCode('radio', mockTokens, 'native-angular');
            const angularFile = files.find(f => f.fileName === 'radio.component.ts');

            expect(angularFile?.content).toContain('@Output');
            expect(angularFile?.content).toContain('EventEmitter');
        });
    });
});

describe('Icon Generator', () => {
    it('should generate icon component', () => {
        const files = generateCode('icon', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-icon.ts');

        expect(litFile).toBeDefined();
        expect(litFile?.content).toContain('ds-icon');
    });

    it('should support size variants', () => {
        const files = generateCode('icon', mockTokens, 'native-react');
        const reactFile = files.find(f => f.fileName === 'Icon.tsx');

        expect(reactFile?.content).toContain('size');
    });

    it('should support SVG content', () => {
        const files = generateCode('icon', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-icon.ts');

        expect(litFile?.content).toContain('svg');
    });
});

describe('Avatar Generator', () => {
    it('should generate avatar component', () => {
        const files = generateCode('avatar', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-avatar.ts');

        expect(litFile).toBeDefined();
        expect(litFile?.content).toContain('ds-avatar');
    });

    it('should support image src and initials fallback', () => {
        const files = generateCode('avatar', mockTokens, 'native-react');
        const reactFile = files.find(f => f.fileName === 'Avatar.tsx');

        expect(reactFile?.content).toContain('src');
        expect(reactFile?.content).toContain('initials');
    });

    it('should support status indicator', () => {
        const files = generateCode('avatar', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-avatar.ts');

        expect(litFile?.content).toContain('status');
    });
});

describe('Divider Generator', () => {
    it('should generate divider component', () => {
        const files = generateCode('divider', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-divider.ts');

        expect(litFile).toBeDefined();
        expect(litFile?.content).toContain('ds-divider');
    });

    it('should support orientation', () => {
        const files = generateCode('divider', mockTokens, 'native-react');
        const reactFile = files.find(f => f.fileName === 'Divider.tsx');

        expect(reactFile?.content).toContain('orientation');
    });

    it('should support label', () => {
        const files = generateCode('divider', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-divider.ts');

        expect(litFile?.content).toContain('label');
    });
});

describe('Link Generator', () => {
    it('should generate link component', () => {
        const files = generateCode('link', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-link.ts');

        expect(litFile).toBeDefined();
        expect(litFile?.content).toContain('ds-link');
    });

    it('should support external links', () => {
        const files = generateCode('link', mockTokens, 'native-react');
        const reactFile = files.find(f => f.fileName === 'Link.tsx');

        expect(reactFile?.content).toContain('external');
        expect(reactFile?.content).toContain('noopener noreferrer');
    });

    it('should support underline variant', () => {
        const files = generateCode('link', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-link.ts');

        expect(litFile?.content).toContain('underline');
    });
});

describe('Text Generator', () => {
    it('should generate text component', () => {
        const files = generateCode('text', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-text.ts');

        expect(litFile).toBeDefined();
        expect(litFile?.content).toContain('ds-text');
    });

    it('should support size variants', () => {
        const files = generateCode('text', mockTokens, 'native-react');
        const reactFile = files.find(f => f.fileName === 'Text.tsx');

        expect(reactFile?.content).toContain('xs');
        expect(reactFile?.content).toContain('sm');
        expect(reactFile?.content).toContain('md');
        expect(reactFile?.content).toContain('lg');
        expect(reactFile?.content).toContain('xl');
    });

    it('should support weight variants', () => {
        const files = generateCode('text', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-text.ts');

        expect(litFile?.content).toContain('normal');
        expect(litFile?.content).toContain('medium');
        expect(litFile?.content).toContain('bold');
    });

    it('should support color variants', () => {
        const files = generateCode('text', mockTokens, 'native-react');
        const reactFile = files.find(f => f.fileName === 'Text.tsx');

        expect(reactFile?.content).toContain('primary');
        expect(reactFile?.content).toContain('secondary');
        expect(reactFile?.content).toContain('error');
    });

    it('should be polymorphic (as prop)', () => {
        const files = generateCode('text', mockTokens, 'web-component');
        const litFile = files.find(f => f.fileName === 'ds-text.ts');

        expect(litFile?.content).toContain('as');
    });
});
