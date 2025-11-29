import { DesignTokens, GeneratedFile } from '../../types';

export const checkboxGroupLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-checkbox-group.ts',
        language: 'typescript',
        description: 'Lit Checkbox Group',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

@customElement('ds-checkbox-group')
export class DSCheckboxGroup extends LitElement {
  static styles = css\`
    :host {
      display: block;
      font-family: var(--ds-fontFamily);
    }

    fieldset {
      border: none;
      padding: 0;
      margin: 0;
    }

    legend {
      font-size: var(--ds-fontSizeSm);
      font-weight: var(--ds-fontWeightBold);
      color: var(--ds-text);
      margin-bottom: var(--ds-spacingUnit);
    }

    .group {
      display: flex;
      gap: calc(var(--ds-spacingUnit) * 2);
    }

    .group.vertical {
      flex-direction: column;
    }

    .group.horizontal {
      flex-direction: row;
      flex-wrap: wrap;
    }

    .error-msg {
      margin-top: var(--ds-spacingUnit);
      font-size: var(--ds-fontSizeSm);
      color: var(--ds-error);
    }
  \`;

  @property({ type: String }) label = '';
  @property({ type: String }) error = '';
  @property({ type: String }) direction: 'vertical' | 'horizontal' = 'vertical';

  render() {
    return html\`
      <fieldset>
        \${this.label ? html\`<legend>\${this.label}</legend>\` : ''}
        <div class=\${classMap({ group: true, [this.direction]: true })}>
          <slot></slot>
        </div>
        \${this.error ? html\`<div class="error-msg">\${this.error}</div>\` : ''}
      </fieldset>
    \`;
  }
}`
    },
    {
        fileName: 'ds-checkbox-group.react.ts',
        language: 'typescript',
        description: 'React Wrapper',
        content: `import React from 'react';
import { createComponent } from '@lit/react';
import { DSCheckboxGroup as DSCheckboxGroupElement } from './ds-checkbox-group';

export const DSCheckboxGroup = createComponent({
  tagName: 'ds-checkbox-group',
  elementClass: DSCheckboxGroupElement,
  react: React,
});`
    },
    {
        fileName: 'ds-checkbox-group.angular.ts',
        language: 'typescript',
        description: 'Angular Directive',
        content: `import { Directive, ElementRef, Input } from '@angular/core';
import './ds-checkbox-group';

@Directive({
  selector: 'ds-checkbox-group',
  standalone: true
})
export class DSCheckboxGroupDirective {
  @Input() label = '';
  @Input() error = '';
  @Input() direction: 'vertical' | 'horizontal' = 'vertical';
  
  constructor(private el: ElementRef) {}
}`
    }
];

export const checkboxGroupReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'CheckboxGroup.module.css',
        language: 'css',
        description: 'CSS Module',
        content: `.fieldset {
  border: none;
  padding: 0;
  margin: 0;
  font-family: var(--ds-fontFamily);
}

.legend {
  font-size: var(--ds-fontSizeSm);
  font-weight: var(--ds-fontWeightBold);
  color: var(--ds-text);
  margin-bottom: var(--ds-spacingUnit);
}

.group {
  display: flex;
  gap: calc(var(--ds-spacingUnit) * 2);
}

.vertical {
  flex-direction: column;
}

.horizontal {
  flex-direction: row;
  flex-wrap: wrap;
}

.error {
  margin-top: var(--ds-spacingUnit);
  font-size: var(--ds-fontSizeSm);
  color: var(--ds-error);
}`
    },
    {
        fileName: 'CheckboxGroup.tsx',
        language: 'typescript',
        description: 'Native React Checkbox Group',
        content: `import React from 'react';
import styles from './CheckboxGroup.module.css';

interface CheckboxGroupProps {
  label?: string;
  error?: string;
  direction?: 'vertical' | 'horizontal';
  children: React.ReactNode;
  className?: string;
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  label,
  error,
  direction = 'vertical',
  children,
  className
}) => {
  return (
    <fieldset className={\`\${styles.fieldset} \${className || ''}\`}>
      {label && <legend className={styles.legend}>{label}</legend>}
      <div className={\`\${styles.group} \${styles[direction]}\`}>
        {children}
      </div>
      {error && <div className={styles.error}>{error}</div>}
    </fieldset>
  );
};`
    }
];

export const checkboxGroupAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'checkbox-group.component.css',
        language: 'css',
        description: 'Angular Styles',
        content: `.fieldset {
  border: none;
  padding: 0;
  margin: 0;
  font-family: var(--ds-fontFamily);
}

.legend {
  font-size: var(--ds-fontSizeSm);
  font-weight: var(--ds-fontWeightBold);
  color: var(--ds-text);
  margin-bottom: var(--ds-spacingUnit);
}

.group {
  display: flex;
  gap: calc(var(--ds-spacingUnit) * 2);
}

.vertical {
  flex-direction: column;
}

.horizontal {
  flex-direction: row;
  flex-wrap: wrap;
}

.error {
  margin-top: var(--ds-spacingUnit);
  font-size: var(--ds-fontSizeSm);
  color: var(--ds-error);
}`
    },
    {
        fileName: 'checkbox-group.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-checkbox-group',
  standalone: true,
  imports: [CommonModule],
  template: \`
    <fieldset class="fieldset">
      <legend class="legend" *ngIf="label">{{ label }}</legend>
      <div [class]="'group ' + direction">
        <ng-content></ng-content>
      </div>
      <div class="error" *ngIf="error">{{ error }}</div>
    </fieldset>
  \`,
  styleUrls: ['./checkbox-group.component.css']
})
export class CheckboxGroupComponent {
  @Input() label = '';
  @Input() error = '';
  @Input() direction: 'vertical' | 'horizontal' = 'vertical';
}`
    }
];
