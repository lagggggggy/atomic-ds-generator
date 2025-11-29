import { DesignTokens, GeneratedFile } from '../types';

export const textLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-text.ts',
        language: 'typescript',
        description: 'Lit Text',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

@customElement('ds-text')
export class DSText extends LitElement {
  static styles = css\`
    :host {
      display: block;
    }

    .text {
      font-family: var(--ds-fontFamily);
      color: var(--ds-text);
      margin: 0;
    }

    /* Sizes */
    .xs { font-size: var(--ds-fontSizeXs); }
    .sm { font-size: var(--ds-fontSizeSm); }
    .md { font-size: var(--ds-fontSizeMd); }
    .lg { font-size: var(--ds-fontSizeLg); }
    .xl { font-size: var(--ds-fontSizeXl); }

    /* Weights */
    .normal { font-weight: var(--ds-fontWeightNormal); }
    .medium { font-weight: var(--ds-fontWeightMedium); }
    .bold { font-weight: var(--ds-fontWeightBold); }

    /* Variants */
    .secondary { color: var(--ds-textSecondary); }
    .muted { color: var(--ds-textSecondary); opacity: 0.7; }
    .error { color: var(--ds-error); }
    .success { color: #10b981; }
  \`;

  @property({ type: String }) size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @property({ type: String }) weight: 'normal' | 'medium' | 'bold' = 'normal';
  @property({ type: String }) variant: 'primary' | 'secondary' | 'muted' | 'error' | 'success' = 'primary';
  @property({ type: String }) as: 'p' | 'span' | 'div' = 'p';

  render() {
    const classes = {
      text: true,
      [this.size]: true,
      [this.weight]: true,
      [this.variant]: this.variant !== 'primary',
    };

    const content = html\`<slot></slot>\`;

    switch (this.as) {
      case 'span':
        return html\`<span class=\${classMap(classes)}>\${content}</span>\`;
      case 'div':
        return html\`<div class=\${classMap(classes)}>\${content}</div>\`;
      default:
        return html\`<p class=\${classMap(classes)}>\${content}</p>\`;
    }
  }
}`
    },
    {
        fileName: 'ds-text.react.ts',
        language: 'typescript',
        description: 'React Wrapper',
        content: `import React from 'react';
import { createComponent } from '@lit/react';
import { DSText as DSTextElement } from './ds-text';

export const DSText = createComponent({
  tagName: 'ds-text',
  elementClass: DSTextElement,
  react: React,
});`
    },
    {
        fileName: 'ds-text.angular.ts',
        language: 'typescript',
        description: 'Angular Directive',
        content: `import { Directive, ElementRef, Input } from '@angular/core';
import './ds-text';

@Directive({
  selector: 'ds-text',
  standalone: true
})
export class DSTextDirective {
  @Input() size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() weight: 'normal' | 'medium' | 'bold' = 'normal';
  @Input() variant: 'primary' | 'secondary' | 'muted' | 'error' | 'success' = 'primary';
  @Input() as: 'p' | 'span' | 'div' = 'p';

  constructor(private el: ElementRef) {}
}`
    }
];

export const textReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'Text.module.css',
        language: 'css',
        description: 'CSS Module',
        content: `.text {
  font-family: var(--ds-fontFamily);
  color: var(--ds-text);
  margin: 0;
}

/* Sizes */
.xs { font-size: var(--ds-fontSizeXs); }
.sm { font-size: var(--ds-fontSizeSm); }
.md { font-size: var(--ds-fontSizeMd); }
.lg { font-size: var(--ds-fontSizeLg); }
.xl { font-size: var(--ds-fontSizeXl); }

/* Weights */
.normal { font-weight: var(--ds-fontWeightNormal); }
.medium { font-weight: var(--ds-fontWeightMedium); }
.bold { font-weight: var(--ds-fontWeightBold); }

/* Variants */
.secondary { color: var(--ds-textSecondary); }
.muted { color: var(--ds-textSecondary); opacity: 0.7; }
.error { color: var(--ds-error); }
.success { color: #10b981; }`
    },
    {
        fileName: 'Text.tsx',
        language: 'typescript',
        description: 'Native React Text',
        content: `import React from 'react';
import styles from './Text.module.css';

interface TextProps extends React.HTMLAttributes<HTMLElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  weight?: 'normal' | 'medium' | 'bold';
  variant?: 'primary' | 'secondary' | 'muted' | 'error' | 'success';
  as?: 'p' | 'span' | 'div';
}

export const Text: React.FC<TextProps> = ({ 
  size = 'md',
  weight = 'normal',
  variant = 'primary',
  as: Component = 'p',
  children,
  className,
  ...props 
}) => {
  const classes = [
    styles.text,
    styles[size],
    styles[weight],
    variant !== 'primary' ? styles[variant] : '',
    className
  ].filter(Boolean).join(' ');

  return React.createElement(Component, { className: classes, ...props }, children);
};`
    }
];

export const textAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'text.component.css',
        language: 'css',
        description: 'Angular Styles',
        content: `.text {
  font-family: var(--ds-fontFamily);
  color: var(--ds-text);
  margin: 0;
}

/* Sizes */
.xs { font-size: var(--ds-fontSizeXs); }
.sm { font-size: var(--ds-fontSizeSm); }
.md { font-size: var(--ds-fontSizeMd); }
.lg { font-size: var(--ds-fontSizeLg); }
.xl { font-size: var(--ds-fontSizeXl); }

/* Weights */
.normal { font-weight: var(--ds-fontWeightNormal); }
.medium { font-weight: var(--ds-fontWeightMedium); }
.bold { font-weight: var(--ds-fontWeightBold); }

/* Variants */
.secondary { color: var(--ds-textSecondary); }
.muted { color: var(--ds-textSecondary); opacity: 0.7; }
.error { color: var(--ds-error); }
.success { color: #10b981; }`
    },
    {
        fileName: 'text.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-text',
  standalone: true,
  imports: [CommonModule],
  template: \`
    <p *ngIf="as === 'p'" [class]="getClasses()">
      <ng-content></ng-content>
    </p>
    <span *ngIf="as === 'span'" [class]="getClasses()">
      <ng-content></ng-content>
    </span>
    <div *ngIf="as === 'div'" [class]="getClasses()">
      <ng-content></ng-content>
    </div>
  \`,
  styleUrls: ['./text.component.css']
})
export class TextComponent {
  @Input() size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() weight: 'normal' | 'medium' | 'bold' = 'normal';
  @Input() variant: 'primary' | 'secondary' | 'muted' | 'error' | 'success' = 'primary';
  @Input() as: 'p' | 'span' | 'div' = 'p';

  getClasses(): string {
    const classes = ['text', this.size, this.weight];
    if (this.variant !== 'primary') {
      classes.push(this.variant);
    }
    return classes.join(' ');
  }
}`
    }
];
