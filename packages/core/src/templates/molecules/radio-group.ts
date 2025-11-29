import { DesignTokens, GeneratedFile } from '../types';

export const radioGroupLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-radio-group.ts',
        language: 'typescript',
        description: 'Lit RadioGroup',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-radio-group')
export class DSRadioGroup extends LitElement {
  static styles = css\`
    :host {
      display: block;
      font-family: var(--ds-fontFamily);
    }

    .radio-group {
      display: flex;
      flex-direction: column;
      gap: calc(var(--ds-spacingUnit) * 2);
    }

    .radio-group.horizontal {
      flex-direction: row;
    }

    .label {
      font-size: var(--ds-fontSizeSm);
      font-weight: var(--ds-fontWeightBold);
      color: var(--ds-text);
      margin-bottom: calc(var(--ds-spacingUnit) * 1);
    }

    .required {
      color: var(--ds-error);
      margin-left: calc(var(--ds-spacingUnit) * 0.5);
    }

    .error {
      color: var(--ds-error);
      font-size: var(--ds-fontSizeSm);
      margin-top: calc(var(--ds-spacingUnit) * 1);
    }
  \`;

  @property({ type: String }) label = '';
  @property({ type: String }) name = '';
  @property({ type: String }) value = '';
  @property({ type: Boolean }) required = false;
  @property({ type: Boolean }) disabled = false;
  @property({ type: String }) orientation: 'vertical' | 'horizontal' = 'vertical';
  @property({ type: String }) error = '';

  private handleChange(e: CustomEvent) {
    this.value = e.detail.value;
    this.dispatchEvent(new CustomEvent('ds-change', {
      detail: { value: this.value },
      bubbles: true,
      composed: true
    }));
  }

  render() {
    return html\`
      \${this.label ? html\`
        <div class="label">
          \${this.label}
          \${this.required ? html\`<span class="required">*</span>\` : ''}
        </div>
      \` : ''}
      <div class="radio-group \${this.orientation}" @ds-change=\${this.handleChange}>
        <slot></slot>
      </div>
      \${this.error ? html\`<div class="error">\${this.error}</div>\` : ''}
    \`;
  }
}`
    },
    {
        fileName: 'ds-radio-group.react.ts',
        language: 'typescript',
        description: 'React Wrapper',
        content: `import React from 'react';
import { createComponent } from '@lit/react';
import { DSRadioGroup as DSRadioGroupElement } from './ds-radio-group';

export const DSRadioGroup = createComponent({
  tagName: 'ds-radio-group',
  elementClass: DSRadioGroupElement,
  react: React,
  events: {
    onChange: 'ds-change',
  },
});`
    },
    {
        fileName: 'ds-radio-group.angular.ts',
        language: 'typescript',
        description: 'Angular Directive',
        content: `import { Directive, ElementRef, Input, Output, EventEmitter } from '@angular/core';
import './ds-radio-group';

@Directive({
  selector: 'ds-radio-group',
  standalone: true
})
export class DSRadioGroupDirective {
  @Input() label = '';
  @Input() name = '';
  @Input() value = '';
  @Input() required = false;
  @Input() disabled = false;
  @Input() orientation: 'vertical' | 'horizontal' = 'vertical';
  @Input() error = '';
  @Output() valueChange = new EventEmitter<{ value: string }>();

  constructor(private el: ElementRef) {
    el.nativeElement.addEventListener('ds-change', (e: CustomEvent) => {
      this.valueChange.emit(e.detail);
    });
  }
}`
    }
];

export const radioGroupReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'RadioGroup.module.css',
        language: 'css',
        description: 'CSS Module',
        content: `.container {
  display: block;
  font-family: var(--ds-fontFamily);
}

.radioGroup {
  display: flex;
  flex-direction: column;
  gap: calc(var(--ds-spacingUnit) * 2);
}

.horizontal {
  flex-direction: row;
}

.label {
  font-size: var(--ds-fontSizeSm);
  font-weight: var(--ds-fontWeightBold);
  color: var(--ds-text);
  margin-bottom: calc(var(--ds-spacingUnit) * 1);
}

.required {
  color: var(--ds-error);
  margin-left: calc(var(--ds-spacingUnit) * 0.5);
}

.error {
  color: var(--ds-error);
  font-size: var(--ds-fontSizeSm);
  margin-top: calc(var(--ds-spacingUnit) * 1);
}`
    },
    {
        fileName: 'RadioGroup.tsx',
        language: 'typescript',
        description: 'Native React RadioGroup',
        content: `import React from 'react';
import styles from './RadioGroup.module.css';

interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  name?: string;
  value?: string;
  required?: boolean;
  disabled?: boolean;
  orientation?: 'vertical' | 'horizontal';
  error?: string;
  onValueChange?: (value: string) => void;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({ 
  label,
  name,
  value,
  required = false,
  disabled = false,
  orientation = 'vertical',
  error,
  onValueChange,
  children,
  className,
  ...props 
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onValueChange) {
      onValueChange(e.target.value);
    }
  };

  return (
    <div className={\`\${styles.container} \${className || ''}\`} {...props}>
      {label && (
        <div className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </div>
      )}
      <div 
        className={\`\${styles.radioGroup} \${orientation === 'horizontal' ? styles.horizontal : ''}\`}
        onChange={handleChange}
      >
        {children}
      </div>
      {error && <div className={styles.error}>{error}</div>}
    </div>
  );
};`
    }
];

export const radioGroupAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'radio-group.component.css',
        language: 'css',
        description: 'Angular Styles',
        content: `.container {
  display: block;
  font-family: var(--ds-fontFamily);
}

.radio-group {
  display: flex;
  flex-direction: column;
  gap: calc(var(--ds-spacingUnit) * 2);
}

.horizontal {
  flex-direction: row;
}

.label {
  font-size: var(--ds-fontSizeSm);
  font-weight: var(--ds-fontWeightBold);
  color: var(--ds-text);
  margin-bottom: calc(var(--ds-spacingUnit) * 1);
}

.required {
  color: var(--ds-error);
  margin-left: calc(var(--ds-spacingUnit) * 0.5);
}

.error {
  color: var(--ds-error);
  font-size: var(--ds-fontSizeSm);
  margin-top: calc(var(--ds-spacingUnit) * 1);
}`
    },
    {
        fileName: 'radio-group.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-radio-group',
  standalone: true,
  imports: [CommonModule],
  template: \`
    <div class="container">
      <div *ngIf="label" class="label">
        {{ label }}
        <span class="required" *ngIf="required">*</span>
      </div>
      <div 
        [class]="'radio-group' + (orientation === 'horizontal' ? ' horizontal' : '')"
        (change)="handleChange($event)"
      >
        <ng-content></ng-content>
      </div>
      <div class="error" *ngIf="error">{{ error }}</div>
    </div>
  \`,
  styleUrls: ['./radio-group.component.css']
})
export class RadioGroupComponent {
  @Input() label = '';
  @Input() name = '';
  @Input() value = '';
  @Input() required = false;
  @Input() disabled = false;
  @Input() orientation: 'vertical' | 'horizontal' = 'vertical';
  @Input() error = '';
  @Output() valueChange = new EventEmitter<string>();

  handleChange(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.type === 'radio') {
      this.value = target.value;
      this.valueChange.emit(this.value);
    }
  }
}`
    }
];
