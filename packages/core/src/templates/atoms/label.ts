import { DesignTokens, GeneratedFile } from '../types';

export const labelLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-label.ts',
        language: 'typescript',
        description: 'Lit Label',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-label')
export class DSLabel extends LitElement {
  static styles = css\`
    :host {
      display: inline-block;
      font-family: var(--ds-fontFamily);
      font-size: var(--ds-fontSizeSm);
      font-weight: var(--ds-fontWeightBold);
      color: var(--ds-text);
      margin-bottom: calc(var(--ds-spacingUnit) * 1);
    }

    .required {
      color: var(--ds-error);
      margin-left: calc(var(--ds-spacingUnit) * 0.5);
    }
  \`;

  @property({ type: String }) for = '';
  @property({ type: Boolean }) required = false;

  render() {
    return html\`
      <label for=\${this.for}>
        <slot></slot>
        \${this.required ? html\`<span class="required">*</span>\` : ''}
      </label>
    \`;
  }
}`
    },
    {
        fileName: 'ds-label.react.ts',
        language: 'typescript',
        description: 'React Wrapper',
        content: `import React from 'react';
import { createComponent } from '@lit/react';
import { DSLabel as DSLabelElement } from './ds-label';

export const DSLabel = createComponent({
  tagName: 'ds-label',
  elementClass: DSLabelElement,
  react: React,
});`
    },
    {
        fileName: 'ds-label.angular.ts',
        language: 'typescript',
        description: 'Angular Directive',
        content: `import { Directive, ElementRef, Input } from '@angular/core';
import './ds-label';

@Directive({
  selector: 'ds-label',
  standalone: true
})
export class DSLabelDirective {
  @Input() for = '';
  @Input() required = false;

  constructor(private el: ElementRef) {}
}`
    }
];

export const labelReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'Label.module.css',
        language: 'css',
        description: 'CSS Module',
        content: `.label {
  display: inline-block;
  font-family: var(--ds-fontFamily);
  font-size: var(--ds-fontSizeSm);
  font-weight: var(--ds-fontWeightBold);
  color: var(--ds-text);
  margin-bottom: calc(var(--ds-spacingUnit) * 1);
}

.required {
  color: var(--ds-error);
  margin-left: calc(var(--ds-spacingUnit) * 0.5);
}`
    },
    {
        fileName: 'Label.tsx',
        language: 'typescript',
        description: 'Native React Label',
        content: `import React from 'react';
import styles from './Label.module.css';

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export const Label: React.FC<LabelProps> = ({ 
  required,
  children,
  className,
  ...props 
}) => {
  return (
    <label className={\`\${styles.label} \${className || ''}\`} {...props}>
      {children}
      {required && <span className={styles.required}>*</span>}
    </label>
  );
};`
    }
];

export const labelAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'label.component.css',
        language: 'css',
        description: 'Angular Styles',
        content: `.label {
  display: inline-block;
  font-family: var(--ds-fontFamily);
  font-size: var(--ds-fontSizeSm);
  font-weight: var(--ds-fontWeightBold);
  color: var(--ds-text);
  margin-bottom: calc(var(--ds-spacingUnit) * 1);
}

.required {
  color: var(--ds-error);
  margin-left: calc(var(--ds-spacingUnit) * 0.5);
}`
    },
    {
        fileName: 'label.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-label',
  standalone: true,
  imports: [CommonModule],
  template: \`
    <label [for]="for" class="label">
      <ng-content></ng-content>
      <span class="required" *ngIf="required">*</span>
    </label>
  \`,
  styleUrls: ['./label.component.css']
})
export class LabelComponent {
  @Input() for = '';
  @Input() required = false;
}`
    }
];
