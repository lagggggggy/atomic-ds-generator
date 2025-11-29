import { generateCode, ComponentType, GenerationStrategy } from '@atomic/core';
import { DesignTokens, exportToDTCG } from '@atomic/tokens';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

export interface GenerateOptions {
    components: ComponentType[];
    tokens: DesignTokens;
    strategy: GenerationStrategy;
    brandName: string;
    includeDTCG?: boolean;
}

export interface GenerationProgress {
    current: number;
    total: number;
    currentComponent?: string;
}

export const generatorService = {
    /**
     * Generate all components and create downloadable zip
     */
    async generateDesignSystem(
        options: GenerateOptions,
        onProgress?: (progress: GenerationProgress) => void
    ): Promise<Blob> {
        const { components, tokens, strategy, brandName, includeDTCG = true } = options;
        const zip = new JSZip();

        const total = components.length + (includeDTCG ? 1 : 0);
        let current = 0;

        // Generate components
        for (const component of components) {
            onProgress?.({ current, total, currentComponent: component });

            try {
                const files = generateCode(component, tokens, strategy);

                // Add files to zip
                const componentFolder = zip.folder(component);
                if (componentFolder) {
                    files.forEach((file) => {
                        componentFolder.file(file.fileName, file.content);
                    });
                }
            } catch (error) {
                console.error(`Failed to generate ${component}:`, error);
            }

            current++;
            onProgress?.({ current, total });
        }

        // Add DTCG tokens
        if (includeDTCG) {
            onProgress?.({ current, total, currentComponent: 'tokens' });

            const dtcg = exportToDTCG(tokens, {
                includeDescriptions: true,
                useHexColors: true,
            });

            zip.file('tokens.dtcg.json', JSON.stringify(dtcg, null, 2));

            current++;
            onProgress?.({ current, total });
        }

        // Add README
        const readme = this.generateReadme(brandName, components, strategy);
        zip.file('README.md', readme);

        // Add package.json
        const packageJson = this.generatePackageJson(brandName, strategy);
        zip.file('package.json', JSON.stringify(packageJson, null, 2));

        // Generate zip
        return await zip.generateAsync({ type: 'blob' });
    },

    /**
     * Download generated design system
     */
    async downloadDesignSystem(blob: Blob, brandName: string) {
        const fileName = `${brandName.toLowerCase().replace(/\s+/g, '-')}-design-system.zip`;
        saveAs(blob, fileName);
    },

    /**
     * Generate README content
     */
    generateReadme(brandName: string, components: ComponentType[], strategy: GenerationStrategy): string {
        return `# ${brandName} Design System

Generated with Atomic Design System Generator

## Components

This package contains ${components.length} components:

${components.map((c) => `- ${c}`).join('\n')}

## Framework

Strategy: ${strategy}

## Installation

\`\`\`bash
npm install
\`\`\`

## Usage

Import components as needed:

\`\`\`typescript
import { Button } from './button';
\`\`\`

## Tokens

Design tokens are available in \`tokens.dtcg.json\` (DTCG format).

## Generated

Generated on: ${new Date().toISOString()}
`;
    },

    /**
     * Generate package.json
     */
    generatePackageJson(brandName: string, strategy: GenerationStrategy) {
        const name = brandName.toLowerCase().replace(/\s+/g, '-');

        return {
            name: `@${name}/design-system`,
            version: '1.0.0',
            description: `${brandName} Design System Components`,
            main: 'index.js',
            type: 'module',
            scripts: {
                build: 'echo "Add your build script here"',
            },
            keywords: ['design-system', 'components', strategy],
            author: '',
            license: 'MIT',
            peerDependencies:
                strategy === 'web-component'
                    ? { lit: '^3.0.0' }
                    : strategy === 'native-react'
                        ? { react: '^18.0.0 || ^19.0.0', 'react-dom': '^18.0.0 || ^19.0.0' }
                        : { '@angular/core': '^17.0.0 || ^18.0.0' },
        };
    },
};
