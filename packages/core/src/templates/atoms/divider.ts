import { DesignTokens, GeneratedFile } from '../types';

export const dividerLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-divider.ts',
        language: 'typescript',
        description: 'Lit Divider',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-divider')
export class DSDivider extends LitElement {
  static styles = css\`
    :host {
      display: block;
    }

    .divider {
      border: none;
      border-top: var(--ds-borderWidth) solid var(--ds-border);
      margin: calc(var(--ds-spacingUnit) * 4) 0;
    }

    .divider.vertical {
      border-top: none;
      border-left: var(--ds-borderWidth) solid var(--ds-border);
      height: 100%;
      margin: 0 calc(var(--ds-spacingUnit) * 4);
      display: inline-block;
    }

    .divider.with-label {
      display: flex;
      align-items: center;
      text-align: center;
      margin: calc(var(--ds-spacingUnit) * 4) 0;
    }

    .divider.with-label::before,
    .divider.with-label::after {
      content: '';
      flex: 1;
      border-top: var(--ds-borderWidth) solid var(--ds-border);
    }

    .label {
      padding: 0 calc(var(--ds-spacingUnit) * 2);
      color: var(--ds-textSecondary);
      font-size: var(--ds-fontSizeSm);
      font-family: var(--ds-fontFamily);
    }
  \`;

  @property({ type: String }) orientation: 'horizontal' | 'vertical' = 'horizontal';
  @property({ type: String }) label = '';

  render() {
    if (this.label) {
      return html\`
        <div class="divider with-label">
          <span class="label"><slot>\${this.label}</slot></span>
        </div>
      \`;
    }

    return html\`
      <hr class="divider \${this.orientation}" />
    \`;
  }
}`
    },
    {
        fileName: 'ds-divider.react.ts',
        language: 'typescript',
        description: 'React Wrapper',
        content: `import React from 'react';
import { createComponent } from '@lit/react';
import { DSDivider as DSDividerElement } from './ds-divider';

export const DSDivider = createComponent({
  tagName: 'ds-divider',
  elementClass: DSDividerElement,
  react: React,
});`
    },
    {
        fileName: 'ds-divider.angular.ts',
        language: 'typescript',
        description: 'Angular Directive',
        content: `import { Directive, ElementRef, Input } from '@angular/core';
import './ds-divider';

@Directive({
  selector: 'ds-divider',
  standalone: true
})
export class DSDividerDirective {
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
  @Input() label = '';

  constructor(private el: ElementRef) {}
}`
    }
];

export const dividerReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'Divider.module.css',
        language: 'css',
        description: 'CSS Module',
        content: `.divider {
  border: none;
  border-top: var(--ds-borderWidth) solid var(--ds-border);
  margin: calc(var(--ds-spacingUnit) * 4) 0;
}

.vertical {
  border-top: none;
  border-left: var(--ds-borderWidth) solid var(--ds-border);
  height: 100%;
  margin: 0 calc(var(--ds-spacingUnit) * 4);
  display: inline-block;
}

.withLabel {
  display: flex;
  align-items: center;
  text-align: center;
  margin: calc(var(--ds-spacingUnit) * 4) 0;
}

.withLabel::before,
.withLabel::after {
  content: '';
  flex: 1;
  border-top: var(--ds-borderWidth) solid var(--ds-border);
}

.label {
  padding: 0 calc(var(--ds-spacingUnit) * 2);
  color: var(--ds-textSecondary);
  font-size: var(--ds-fontSizeSm);
  font-family: var(--ds-fontFamily);
}`
    },
    {
        fileName: 'Divider.tsx',
        language: 'typescript',
        description: 'Native React Divider',
        content: `import React from 'react';
import styles from './Divider.module.css';

interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical';
  label?: string;
}

export const Divider: React.FC<DividerProps> = ({ 
  orientation = 'horizontal',
  label,
  children,
  className,
  ...props 
}) => {
  if (label || children) {
    return (
      <div className={\`\${styles.divider} \${styles.withLabel} \${className || ''}\`}>
        <span className={styles.label}>{children || label}</span>
      </div>
    );
  }

  return (
    <hr 
      className={\`\${styles.divider} \${orientation === 'vertical' ? styles.vertical : ''} \${className || ''}\`}
      {...props}
    />
  );
};`
    }
];

export const dividerAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'divider.component.css',
        language: 'css',
        description: 'Angular Styles',
        content: `.divider {
  border: none;
  border-top: var(--ds-borderWidth) solid var(--ds-border);
  margin: calc(var(--ds-spacingUnit) * 4) 0;
}

.vertical {
  border-top: none;
  border-left: var(--ds-borderWidth) solid var(--ds-border);
  height: 100%;
  margin: 0 calc(var(--ds-spacingUnit) * 4);
  display: inline-block;
}

.with-label {
  display: flex;
  align-items: center;
  text-align: center;
  margin: calc(var(--ds-spacingUnit) * 4) 0;
}

.with-label::before,
.with-label::after {
  content: '';
  flex: 1;
  border-top: var(--ds-borderWidth) solid var(--ds-border);
}

.label {
  padding: 0 calc(var(--ds-spacingUnit) * 2);
  color: var(--ds-textSecondary);
  font-size: var(--ds-fontSizeSm);
  font-family: var(--ds-fontFamily);
}`
    },
    {
        fileName: 'divider.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-divider',
  standalone: true,
  imports: [CommonModule],
  template: \`
    <div *ngIf="label; else noLabel" class="divider with-label">
      <span class="label">{{ label }}<ng-content></ng-content></span>
    </div>
    <ng-template #noLabel>
      <hr [class]="'divider' + (orientation === 'vertical' ? ' vertical' : '')" />
    </ng-template>
  \`,
  styleUrls: ['./divider.component.css']
})
export class DividerComponent {
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
  @Input() label = '';
}`
    }
];
