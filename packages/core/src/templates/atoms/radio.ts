import { DesignTokens, GeneratedFile } from '../types';

export const radioLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-radio.ts',
        language: 'typescript',
        description: 'Lit Radio',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-radio')
export class DSRadio extends LitElement {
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
  @property({ type: Boolean }) disabled = false;
  @property({ type: String }) label = '';
  @property({ type: String }) value = '';
  @property({ type: String }) name = '';

  private _handleChange(e: Event) {
    const target = e.target as HTMLInputElement;
    this.checked = target.checked;
    this.dispatchEvent(new CustomEvent('ds-change', {
      detail: { value: this.value, checked: this.checked },
      bubbles: true,
      composed: true
    }));
  }

  render() {
    return html\`
      <label>
        <input 
          type="radio" 
          .checked=\${this.checked}
          .value=\${this.value}
          .name=\${this.name}
          ?disabled=\${this.disabled}
          @change=\${this._handleChange}
        />
        <span>\${this.label}</span>
      </label>
    \`;
  }
}`
    },
    {
        fileName: 'ds-radio.react.ts',
        language: 'typescript',
        description: 'React Wrapper',
        content: `import React from 'react';
import { createComponent } from '@lit/react';
import { DSRadio as DSRadioElement } from './ds-radio';

export const DSRadio = createComponent({
  tagName: 'ds-radio',
  elementClass: DSRadioElement,
  react: React,
  events: {
    onChange: 'ds-change',
  },
});`
    },
    {
        fileName: 'ds-radio.angular.ts',
        language: 'typescript',
        description: 'Angular Directive',
        content: `import { Directive, ElementRef, Input, Output, EventEmitter } from '@angular/core';
import './ds-radio';

@Directive({
  selector: 'ds-radio',
  standalone: true
})
export class DSRadioDirective {
  @Input() checked = false;
  @Input() disabled = false;
  @Input() label = '';
  @Input() value = '';
  @Input() name = '';
  @Output() checkedChange = new EventEmitter<{ value: string; checked: boolean }>();

  constructor(private el: ElementRef) {
    el.nativeElement.addEventListener('ds-change', (e: CustomEvent) => {
      this.checkedChange.emit(e.detail);
    });
  }
}`
    }
];

export const radioReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'Radio.module.css',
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
        fileName: 'Radio.tsx',
        language: 'typescript',
        description: 'Native React Radio',
        content: `import React from 'react';
import styles from './Radio.module.css';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Radio: React.FC<RadioProps> = ({ 
  label, 
  disabled,
  className, 
  ...props 
}) => {
  return (
    <label className={\`\${styles.container} \${disabled ? styles.disabled : ''} \${className || ''}\`}>
      <input 
        type="radio"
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

export const radioAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'radio.component.css',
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
        fileName: 'radio.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-radio',
  standalone: true,
  imports: [CommonModule],
  template: \`
    <label [class]="'container' + (disabled ? ' disabled' : '')">
      <input 
        type="radio"
        class="input"
        [checked]="checked"
        [value]="value"
        [name]="name"
        [disabled]="disabled"
        (change)="onRadioChange($event)"
      />
      <span class="label" *ngIf="label">{{ label }}</span>
    </label>
  \`,
  styleUrls: ['./radio.component.css']
})
export class RadioComponent {
  @Input() checked = false;
  @Input() disabled = false;
  @Input() label = '';
  @Input() value = '';
  @Input() name = '';
  @Output() checkedChange = new EventEmitter<{ value: string; checked: boolean }>();

  onRadioChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.checked = target.checked;
    this.checkedChange.emit({ value: this.value, checked: this.checked });
  }
}`
    }
];
