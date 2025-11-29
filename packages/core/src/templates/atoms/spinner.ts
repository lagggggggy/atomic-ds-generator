import { DesignTokens, GeneratedFile } from '../types';

export const spinnerLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-spinner.ts',
        language: 'typescript',
        description: 'Lit Spinner',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

@customElement('ds-spinner')
export class DSSpinner extends LitElement {
  static styles = css\`
    :host {
      display: inline-block;
    }

    .spinner {
      border: 3px solid var(--ds-border);
      border-top: 3px solid var(--ds-primary);
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    .sm {
      width: 1rem;
      height: 1rem;
      border-width: 2px;
    }

    .md {
      width: 2rem;
      height: 2rem;
    }

    .lg {
      width: 3rem;
      height: 3rem;
      border-width: 4px;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  \`;

  @property({ type: String }) size: 'sm' | 'md' | 'lg' = 'md';

  render() {
    const classes = {
      spinner: true,
      [this.size]: true,
    };

    return html\`
      <div class=\${classMap(classes)} role="status" aria-label="Loading"></div>
    \`;
  }
}`
    },
    {
        fileName: 'ds-spinner.react.ts',
        language: 'typescript',
        description: 'React Wrapper',
        content: `import React from 'react';
import { createComponent } from '@lit/react';
import { DSSpinner as DSSpinnerElement } from './ds-spinner';

export const DSSpinner = createComponent({
  tagName: 'ds-spinner',
  elementClass: DSSpinnerElement,
  react: React,
});`
    },
    {
        fileName: 'ds-spinner.angular.ts',
        language: 'typescript',
        description: 'Angular Directive',
        content: `import { Directive, ElementRef, Input } from '@angular/core';
import './ds-spinner';

@Directive({
  selector: 'ds-spinner',
  standalone: true
})
export class DSSpinnerDirective {
  @Input() size: 'sm' | 'md' | 'lg' = 'md';

  constructor(private el: ElementRef) {}
}`
    }
];

export const spinnerReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'Spinner.module.css',
        language: 'css',
        description: 'CSS Module',
        content: `.spinner {
  border: 3px solid var(--ds-border);
  border-top: 3px solid var(--ds-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.sm {
  width: 1rem;
  height: 1rem;
  border-width: 2px;
}

.md {
  width: 2rem;
  height: 2rem;
}

.lg {
  width: 3rem;
  height: 3rem;
  border-width: 4px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}`
    },
    {
        fileName: 'Spinner.tsx',
        language: 'typescript',
        description: 'Native React Spinner',
        content: `import React from 'react';
import styles from './Spinner.module.css';

interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
}

export const Spinner: React.FC<SpinnerProps> = ({ 
  size = 'md',
  className,
  ...props 
}) => {
  return (
    <div 
      className={\`\${styles.spinner} \${styles[size]} \${className || ''}\`}
      role="status"
      aria-label="Loading"
      {...props}
    />
  );
};`
    }
];

export const spinnerAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'spinner.component.css',
        language: 'css',
        description: 'Angular Styles',
        content: `.spinner {
  border: 3px solid var(--ds-border);
  border-top: 3px solid var(--ds-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.sm {
  width: 1rem;
  height: 1rem;
  border-width: 2px;
}

.md {
  width: 2rem;
  height: 2rem;
}

.lg {
  width: 3rem;
  height: 3rem;
  border-width: 4px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}`
    },
    {
        fileName: 'spinner.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-spinner',
  standalone: true,
  imports: [CommonModule],
  template: \`
    <div [class]="'spinner ' + size" role="status" aria-label="Loading"></div>
  \`,
  styleUrls: ['./spinner.component.css']
})
export class SpinnerComponent {
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
}`
    }
];
