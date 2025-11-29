import { DesignTokens, GeneratedFile } from '../types';

export const linkLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-link.ts',
        language: 'typescript',
        description: 'Lit Link',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

@customElement('ds-link')
export class DSLink extends LitElement {
  static styles = css\`
    :host {
      display: inline;
    }

    a {
      font-family: var(--ds-fontFamily);
      color: var(--ds-primary);
      text-decoration: none;
      transition: color 0.2s;
      cursor: pointer;
    }

    a:hover {
      color: var(--ds-primaryHover);
    }

    a:focus-visible {
      outline: 2px solid var(--ds-primary);
      outline-offset: 2px;
      border-radius: var(--ds-borderRadiusSmall);
    }

    .underline {
      text-decoration: underline;
    }

    .external::after {
      content: ' ↗';
      font-size: 0.875em;
    }
  \`;

  @property({ type: String }) href = '';
  @property({ type: String }) target = '';
  @property({ type: Boolean }) underline = false;
  @property({ type: Boolean }) external = false;

  render() {
    const classes = {
      underline: this.underline,
      external: this.external,
    };

    return html\`
      <a 
        href=\${this.href}
        target=\${this.target || (this.external ? '_blank' : '')}
        rel=\${this.external ? 'noopener noreferrer' : ''}
        class=\${classMap(classes)}
      >
        <slot></slot>
      </a>
    \`;
  }
}`
    },
    {
        fileName: 'ds-link.react.ts',
        language: 'typescript',
        description: 'React Wrapper',
        content: `import React from 'react';
import { createComponent } from '@lit/react';
import { DSLink as DSLinkElement } from './ds-link';

export const DSLink = createComponent({
  tagName: 'ds-link',
  elementClass: DSLinkElement,
  react: React,
});`
    },
    {
        fileName: 'ds-link.angular.ts',
        language: 'typescript',
        description: 'Angular Directive',
        content: `import { Directive, ElementRef, Input } from '@angular/core';
import './ds-link';

@Directive({
  selector: 'ds-link',
  standalone: true
})
export class DSLinkDirective {
  @Input() href = '';
  @Input() target = '';
  @Input() underline = false;
  @Input() external = false;

  constructor(private el: ElementRef) {}
}`
    }
];

export const linkReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'Link.module.css',
        language: 'css',
        description: 'CSS Module',
        content: `.link {
  font-family: var(--ds-fontFamily);
  color: var(--ds-primary);
  text-decoration: none;
  transition: color 0.2s;
  cursor: pointer;
}

.link:hover {
  color: var(--ds-primaryHover);
}

.link:focus-visible {
  outline: 2px solid var(--ds-primary);
  outline-offset: 2px;
  border-radius: var(--ds-borderRadiusSmall);
}

.underline {
  text-decoration: underline;
}

.external::after {
  content: ' ↗';
  font-size: 0.875em;
}`
    },
    {
        fileName: 'Link.tsx',
        language: 'typescript',
        description: 'Native React Link',
        content: `import React from 'react';
import styles from './Link.module.css';

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  underline?: boolean;
  external?: boolean;
}

export const Link: React.FC<LinkProps> = ({ 
  underline = false,
  external = false,
  children,
  className,
  target,
  rel,
  ...props 
}) => {
  return (
    <a 
      className={\`\${styles.link} \${underline ? styles.underline : ''} \${external ? styles.external : ''} \${className || ''}\`}
      target={target || (external ? '_blank' : undefined)}
      rel={rel || (external ? 'noopener noreferrer' : undefined)}
      {...props}
    >
      {children}
    </a>
  );
};`
    }
];

export const linkAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'link.component.css',
        language: 'css',
        description: 'Angular Styles',
        content: `.link {
  font-family: var(--ds-fontFamily);
  color: var(--ds-primary);
  text-decoration: none;
  transition: color 0.2s;
  cursor: pointer;
}

.link:hover {
  color: var(--ds-primaryHover);
}

.link:focus-visible {
  outline: 2px solid var(--ds-primary);
  outline-offset: 2px;
  border-radius: var(--ds-borderRadiusSmall);
}

.underline {
  text-decoration: underline;
}

.external::after {
  content: ' ↗';
  font-size: 0.875em;
}`
    },
    {
        fileName: 'link.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-link',
  standalone: true,
  imports: [CommonModule],
  template: \`
    <a 
      [href]="href"
      [target]="target || (external ? '_blank' : '')"
      [rel]="external ? 'noopener noreferrer' : ''"
      [class]="'link' + (underline ? ' underline' : '') + (external ? ' external' : '')"
    >
      <ng-content></ng-content>
    </a>
  \`,
  styleUrls: ['./link.component.css']
})
export class LinkComponent {
  @Input() href = '';
  @Input() target = '';
  @Input() underline = false;
  @Input() external = false;
}`
    }
];
