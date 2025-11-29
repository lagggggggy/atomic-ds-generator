import { DesignTokens, GeneratedFile } from '../types';

export const badgeLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-badge.ts',
        language: 'typescript',
        description: 'Lit Badge',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

@customElement('ds-badge')
export class DSBadge extends LitElement {
  static styles = css\`
    :host {
      display: inline-flex;
      font-family: var(--ds-fontFamily);
    }

    .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: calc(var(--ds-spacingUnit) * 0.5) calc(var(--ds-spacingUnit) * 2);
      border-radius: var(--ds-borderRadiusLarge);
      font-size: var(--ds-fontSizeSm);
      font-weight: var(--ds-fontWeightBold);
      line-height: 1;
    }

    .primary {
      background-color: var(--ds-primary);
      color: var(--ds-textInverse);
    }

    .secondary {
      background-color: var(--ds-secondary);
      color: var(--ds-textInverse);
    }

    .success {
      background-color: #10b981;
      color: white;
    }

    .warning {
      background-color: #f59e0b;
      color: white;
    }

    .error {
      background-color: var(--ds-error);
      color: white;
    }

    .outline {
      background-color: transparent;
      border: var(--ds-borderWidth) solid var(--ds-border);
      color: var(--ds-text);
    }
  \`;

  @property({ type: String }) variant: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline' = 'primary';

  render() {
    const classes = {
      badge: true,
      [this.variant]: true,
    };

    return html\`
      <span class=\${classMap(classes)}>
        <slot></slot>
      </span>
    \`;
  }
}`
    },
    {
        fileName: 'ds-badge.react.ts',
        language: 'typescript',
        description: 'React Wrapper',
        content: `import React from 'react';
import { createComponent } from '@lit/react';
import { DSBadge as DSBadgeElement } from './ds-badge';

export const DSBadge = createComponent({
  tagName: 'ds-badge',
  elementClass: DSBadgeElement,
  react: React,
});`
    },
    {
        fileName: 'ds-badge.angular.ts',
        language: 'typescript',
        description: 'Angular Directive',
        content: `import { Directive, ElementRef, Input } from '@angular/core';
import './ds-badge';

@Directive({
  selector: 'ds-badge',
  standalone: true
})
export class DSBadgeDirective {
  @Input() variant: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline' = 'primary';

  constructor(private el: ElementRef) {}
}`
    }
];

export const badgeReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'Badge.module.css',
        language: 'css',
        description: 'CSS Module',
        content: `.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: calc(var(--ds-spacingUnit) * 0.5) calc(var(--ds-spacingUnit) * 2);
  border-radius: var(--ds-borderRadiusLarge);
  font-size: var(--ds-fontSizeSm);
  font-weight: var(--ds-fontWeightBold);
  font-family: var(--ds-fontFamily);
  line-height: 1;
}

.primary {
  background-color: var(--ds-primary);
  color: var(--ds-textInverse);
}

.secondary {
  background-color: var(--ds-secondary);
  color: var(--ds-textInverse);
}

.success {
  background-color: #10b981;
  color: white;
}

.warning {
  background-color: #f59e0b;
  color: white;
}

.error {
  background-color: var(--ds-error);
  color: white;
}

.outline {
  background-color: transparent;
  border: var(--ds-borderWidth) solid var(--ds-border);
  color: var(--ds-text);
}`
    },
    {
        fileName: 'Badge.tsx',
        language: 'typescript',
        description: 'Native React Badge',
        content: `import React from 'react';
import styles from './Badge.module.css';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline';
}

export const Badge: React.FC<BadgeProps> = ({ 
  variant = 'primary',
  children,
  className,
  ...props 
}) => {
  return (
    <span className={\`\${styles.badge} \${styles[variant]} \${className || ''}\`} {...props}>
      {children}
    </span>
  );
};`
    }
];

export const badgeAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'badge.component.css',
        language: 'css',
        description: 'Angular Styles',
        content: `.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: calc(var(--ds-spacingUnit) * 0.5) calc(var(--ds-spacingUnit) * 2);
  border-radius: var(--ds-borderRadiusLarge);
  font-size: var(--ds-fontSizeSm);
  font-weight: var(--ds-fontWeightBold);
  font-family: var(--ds-fontFamily);
  line-height: 1;
}

.primary {
  background-color: var(--ds-primary);
  color: var(--ds-textInverse);
}

.secondary {
  background-color: var(--ds-secondary);
  color: var(--ds-textInverse);
}

.success {
  background-color: #10b981;
  color: white;
}

.warning {
  background-color: #f59e0b;
  color: white;
}

.error {
  background-color: var(--ds-error);
  color: white;
}

.outline {
  background-color: transparent;
  border: var(--ds-borderWidth) solid var(--ds-border);
  color: var(--ds-text);
}`
    },
    {
        fileName: 'badge.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: \`
    <span [class]="'badge ' + variant">
      <ng-content></ng-content>
    </span>
  \`,
  styleUrls: ['./badge.component.css']
})
export class BadgeComponent {
  @Input() variant: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline' = 'primary';
}`
    }
];
