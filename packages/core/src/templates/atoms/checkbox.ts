import { DesignTokens, GeneratedFile } from '../../types';

export const checkboxLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-checkbox.ts',
        language: 'typescript',
        description: 'Lit Checkbox',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-checkbox')
export class DSCheckbox extends LitElement {
  static styles = css\`
    :host {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--ds-spacingUnit) * 2);
      font-family: var(--ds-fontFamily);
      cursor: pointer;
    }
    
    :host([disabled]) {
      opacity: 0.5;
      pointer-events: none;
      cursor: not-allowed;
    }

    input {
      appearance: auto;
      -webkit-appearance: auto;
      accent-color: var(--ds-primary);
      width: 1.25rem;
      height: 1.25rem;
      cursor: pointer;
    }
    
    input:disabled {
      cursor: not-allowed;
    }

    span {
      font-size: var(--ds-fontSizeMd);
      color: var(--ds-text);
    }
  \`;

  @property({ type: Boolean }) checked = false;
  @property({ type: Boolean }) indeterminate = false;
  @property({ type: Boolean }) disabled = false;
  @property({ type: String }) label = '';
  @property({ type: String }) value = '';

  render() {
    return html\`
      <label>
        <input 
          type="checkbox" 
          .checked=\${this.checked} 
          .indeterminate=\${this.indeterminate}
          ?disabled=\${this.disabled}
        />
        <span>\${this.label}</span>
      </label>
    \`;
  }
}`
    }
];

export const checkboxReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'Checkbox.module.css',
        language: 'css',
        description: 'CSS Module',
        content: `.container {
  display: inline-flex;
  align-items: center;
  gap: calc(var(--ds-spacingUnit) * 2);
  font-family: var(--ds-fontFamily);
  cursor: pointer;
}

.container.disabled {
  opacity: 0.5;
  pointer-events: none;
  cursor: not-allowed;
}

.input {
  appearance: auto;
  -webkit-appearance: auto;
  accent-color: var(--ds-primary);
  width: 1.25rem;
  height: 1.25rem;
  cursor: pointer;
}

.label {
  font-size: var(--ds-fontSizeMd);
  color: var(--ds-text);
}`
    },
    {
        fileName: 'Checkbox.tsx',
        language: 'typescript',
        description: 'Native React Checkbox',
        content: `import React, { useEffect, useRef } from 'react';
import styles from './Checkbox.module.css';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  indeterminate?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({ 
  label, 
  indeterminate,
  disabled,
  className,
  ...props 
}) => {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.indeterminate = !!indeterminate;
    }
  }, [indeterminate]);

  return (
    <label className={\`\${styles.container} \${disabled ? styles.disabled : ''} \${className || ''}\`}>
      <input 
        ref={ref}
        type="checkbox" 
        className={styles.input}
        disabled={disabled}
        {...props} 
      />
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};`
    }
];

export const checkboxAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'checkbox.component.css',
        language: 'css',
        description: 'Angular Styles',
        content: `.container {
  display: inline-flex;
  align-items: center;
  gap: calc(var(--ds-spacingUnit) * 2);
  font-family: var(--ds-fontFamily);
  cursor: pointer;
}

.container.disabled {
  opacity: 0.5;
  pointer-events: none;
  cursor: not-allowed;
}

.input {
  appearance: auto;
  -webkit-appearance: auto;
  accent-color: var(--ds-primary);
  width: 1.25rem;
  height: 1.25rem;
  cursor: pointer;
}

.label {
  font-size: var(--ds-fontSizeMd);
  color: var(--ds-text);
}`
    },
    {
        fileName: 'checkbox.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkbox',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: \`
    <label [class]="'container' + (disabled ? ' disabled' : '')">
      <input 
        type="checkbox"
        class="input"
        [checked]="checked"
        [disabled]="disabled"
        (change)="onCheckboxChange($event)"
      />
      <span class="label" *ngIf="label">{{ label }}</span>
    </label>
  \`,
  styleUrls: ['./checkbox.component.css']
})
export class CheckboxComponent {
  @Input() checked = false;
  @Input() indeterminate = false;
  @Input() disabled = false;
  @Input() label = '';
  @Input() value = '';
  @Output() checkedChange = new EventEmitter<boolean>();

  onCheckboxChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.checked = target.checked;
    this.checkedChange.emit(this.checked);
  }
}`
    }
];
