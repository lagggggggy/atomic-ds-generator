import { DesignTokens, GeneratedFile } from '../types';

export const iconLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-icon.ts',
        language: 'typescript',
        description: 'Lit Icon',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';

@customElement('ds-icon')
export class DSIcon extends LitElement {
  static styles = css\`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    svg {
      width: 100%;
      height: 100%;
      fill: currentColor;
    }

    .sm {
      width: 1rem;
      height: 1rem;
    }

    .md {
      width: 1.5rem;
      height: 1.5rem;
    }

    .lg {
      width: 2rem;
      height: 2rem;
    }
  \`;

  @property({ type: String }) size: 'sm' | 'md' | 'lg' = 'md';
  @property({ type: String }) name = '';
  @property({ type: String }) svg = '';

  render() {
    return html\`
      <div class=\${this.size} role="img" aria-label=\${this.name}>
        \${this.svg ? unsafeHTML(this.svg) : html\`<slot></slot>\`}
      </div>
    \`;
  }
}`
    },
    {
        fileName: 'ds-icon.react.ts',
        language: 'typescript',
        description: 'React Wrapper',
        content: `import React from 'react';
import { createComponent } from '@lit/react';
import { DSIcon as DSIconElement } from './ds-icon';

export const DSIcon = createComponent({
  tagName: 'ds-icon',
  elementClass: DSIconElement,
  react: React,
});`
    },
    {
        fileName: 'ds-icon.angular.ts',
        language: 'typescript',
        description: 'Angular Directive',
        content: `import { Directive, ElementRef, Input } from '@angular/core';
import './ds-icon';

@Directive({
  selector: 'ds-icon',
  standalone: true
})
export class DSIconDirective {
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() name = '';
  @Input() svg = '';

  constructor(private el: ElementRef) {}
}`
    }
];

export const iconReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'Icon.module.css',
        language: 'css',
        description: 'CSS Module',
        content: `.icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.icon svg {
  width: 100%;
  height: 100%;
  fill: currentColor;
}

.sm {
  width: 1rem;
  height: 1rem;
}

.md {
  width: 1.5rem;
  height: 1.5rem;
}

.lg {
  width: 2rem;
  height: 2rem;
}`
    },
    {
        fileName: 'Icon.tsx',
        language: 'typescript',
        description: 'Native React Icon',
        content: `import React from 'react';
import styles from './Icon.module.css';

interface IconProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
  name?: string;
  svg?: string;
}

export const Icon: React.FC<IconProps> = ({ 
  size = 'md',
  name = '',
  svg,
  children,
  className,
  ...props 
}) => {
  return (
    <div 
      className={\`\${styles.icon} \${styles[size]} \${className || ''}\`}
      role="img"
      aria-label={name}
      {...props}
    >
      {svg ? <div dangerouslySetInnerHTML={{ __html: svg }} /> : children}
    </div>
  );
};`
    }
];

export const iconAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'icon.component.css',
        language: 'css',
        description: 'Angular Styles',
        content: `.icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.icon :ng-deep svg {
  width: 100%;
  height: 100%;
  fill: currentColor;
}

.sm {
  width: 1rem;
  height: 1rem;
}

.md {
  width: 1.5rem;
  height: 1.5rem;
}

.lg {
  width: 2rem;
  height: 2rem;
}`
    },
    {
        fileName: 'icon.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-icon',
  standalone: true,
  imports: [CommonModule],
  template: \`
    <div [class]="'icon ' + size" role="img" [attr.aria-label]="name">
      <div *ngIf="svg" [innerHTML]="sanitizedSvg"></div>
      <ng-content *ngIf="!svg"></ng-content>
    </div>
  \`,
  styleUrls: ['./icon.component.css']
})
export class IconComponent {
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() name = '';
  @Input() svg = '';

  constructor(private sanitizer: DomSanitizer) {}

  get sanitizedSvg(): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(this.svg);
  }
}`
    }
];
