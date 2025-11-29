import { DesignTokens, GeneratedFile } from '../../types';

export const inputLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-input.ts',
        language: 'typescript',
        description: 'Lit Input Atom',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

@customElement('ds-input')
export class DSInput extends LitElement {
  static styles = css\`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--ds-spacingUnit);
      font-family: var(--ds-fontFamily);
      width: 100%;
    }

    :host([disabled]) {
      opacity: 0.6;
      pointer-events: none;
    }

    label {
      font-size: var(--ds-fontSizeSm);
      font-weight: var(--ds-fontWeightBold);
      color: var(--ds-text);
      transition: color 0.2s;
    }

    label.error {
      color: var(--ds-error);
    }

    input {
      width: 100%;
      padding: calc(var(--ds-spacingUnit) * 2.5) calc(var(--ds-spacingUnit) * 3);
      border: var(--ds-borderWidth) solid var(--ds-border);
      border-radius: var(--ds-borderRadiusMedium);
      background: var(--ds-surface);
      color: var(--ds-text);
      font-family: inherit;
      outline: none;
      transition: all 0.2s;
      box-sizing: border-box;
      font-size: var(--ds-fontSizeMd);
    }

    input:focus {
      border-color: var(--ds-primary);
      box-shadow: 0 0 0 2px var(--ds-primary); 
    }

    input.error {
      border-color: var(--ds-error);
    }

    input.error:focus {
      box-shadow: 0 0 0 2px var(--ds-error); 
    }
  \`;

  @property({ type: String }) label = '';
  @property({ type: String }) placeholder = '';
  @property({ type: String }) value = '';
  @property({ type: String }) type = 'text';
  @property({ type: Boolean }) error = false;
  @property({ type: Boolean }) disabled = false;

  private _handleInput(e: Event) {
    const target = e.target as HTMLInputElement;
    this.value = target.value;
    this.dispatchEvent(new CustomEvent('ds-input', {
      detail: { value: this.value },
      bubbles: true,
      composed: true
    }));
  }

  render() {
    return html\`
      \${this.label ? html\`<label class=\${classMap({ error: this.error })}>\${this.label}</label>\` : ''}
      <input
        class=\${classMap({ error: this.error })}
        .type=\${this.type}
        .value=\${this.value}
        .placeholder=\${this.placeholder}
        ?disabled=\${this.disabled}
        @input=\${this._handleInput}
      />
    \`;
  }
}`
    },
    {
        fileName: 'ds-input.react.ts',
        language: 'typescript',
        description: 'React Wrapper',
        content: `import React from 'react';
import { createComponent } from '@lit/react';
import { DSInput as DSInputElement } from './ds-input';

export const DSInput = createComponent({
  tagName: 'ds-input',
  elementClass: DSInputElement,
  react: React,
  events: {
    onInput: 'ds-input',
  },
});`
    },
    {
        fileName: 'ds-input.angular.ts',
        language: 'typescript',
        description: 'Angular Directive',
        content: `import { Directive, ElementRef, Input, Output, EventEmitter } from '@angular/core';
import './ds-input';

@Directive({
  selector: 'ds-input',
  standalone: true
})
export class DSInputDirective {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() value = '';
  @Input() type = 'text';
  @Input() error = false;
  @Input() disabled = false;
  @Output() valueChange = new EventEmitter<string>();

  constructor(private el: ElementRef) {
    el.nativeElement.addEventListener('ds-input', (e: CustomEvent) => {
      this.valueChange.emit(e.detail.value);
    });
  }
}`
    }
];

export const inputReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'Input.module.css',
        language: 'css',
        description: 'CSS Module',
        content: `.container {
  display: flex;
  flex-direction: column;
  gap: var(--ds-spacingUnit);
  font-family: var(--ds-fontFamily);
  width: 100%;
}

.container.disabled {
  opacity: 0.6;
  pointer-events: none;
}

.label {
  font-size: var(--ds-fontSizeSm);
  font-weight: var(--ds-fontWeightBold);
  color: var(--ds-text);
  transition: color 0.2s;
}

.label.error {
  color: var(--ds-error);
}

.input {
  width: 100%;
  padding: calc(var(--ds-spacingUnit) * 2.5) calc(var(--ds-spacingUnit) * 3);
  border: var(--ds-borderWidth) solid var(--ds-border);
  border-radius: var(--ds-borderRadiusMedium);
  background: var(--ds-surface);
  color: var(--ds-text);
  font-family: inherit;
  outline: none;
  transition: all 0.2s;
  box-sizing: border-box;
  font-size: var(--ds-fontSizeMd);
}

.input:focus {
  border-color: var(--ds-primary);
  box-shadow: 0 0 0 2px var(--ds-primary); 
}

.input.error {
  border-color: var(--ds-error);
}

.input.error:focus {
  box-shadow: 0 0 0 2px var(--ds-error); 
}`
    },
    {
        fileName: 'Input.tsx',
        language: 'typescript',
        description: 'Native React Input',
        content: `import React from 'react';
import styles from './Input.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: boolean;
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  error, 
  disabled,
  className, 
  ...props 
}) => {
  return (
    <div className={\`\${styles.container} \${disabled ? styles.disabled : ''}\`}>
      {label && (
        <label className={\`\${styles.label} \${error ? styles.error : ''}\`}>
          {label}
        </label>
      )}
      <input 
        className={\`\${styles.input} \${error ? styles.error : ''} \${className || ''}\`}
        disabled={disabled}
        {...props} 
      />
    </div>
  );
};`
    }
];

export const inputAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'input.component.css',
        language: 'css',
        description: 'Angular Styles',
        content: `.container {
  display: flex;
  flex-direction: column;
  gap: var(--ds-spacingUnit);
  font-family: var(--ds-fontFamily);
  width: 100%;
}

.container.disabled {
  opacity: 0.6;
  pointer-events: none;
}

.label {
  font-size: var(--ds-fontSizeSm);
  font-weight: var(--ds-fontWeightBold);
  color: var(--ds-text);
  transition: color 0.2s;
}

.label.error {
  color: var(--ds-error);
}

.input {
  width: 100%;
  padding: calc(var(--ds-spacingUnit) * 2.5) calc(var(--ds-spacingUnit) * 3);
  border: var(--ds-borderWidth) solid var(--ds-border);
  border-radius: var(--ds-borderRadiusMedium);
  background: var(--ds-surface);
  color: var(--ds-text);
  font-family: inherit;
  outline: none;
  transition: all 0.2s;
  box-sizing: border-box;
  font-size: var(--ds-fontSizeMd);
}

.input:focus {
  border-color: var(--ds-primary);
  box-shadow: 0 0 0 2px var(--ds-primary); 
}

.input.error {
  border-color: var(--ds-error);
}

.input.error:focus {
  box-shadow: 0 0 0 2px var(--ds-error); 
}`
    },
    {
        fileName: 'input.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: \`
    <div [class]="'container' + (disabled ? ' disabled' : '')">
      <label *ngIf="label" [class]="'label' + (error ? ' error' : '')">
        {{ label }}
      </label>
      <input 
        [class]="'input' + (error ? ' error' : '')"
        [type]="type"
        [placeholder]="placeholder"
        [disabled]="disabled"
        [(ngModel)]="value"
        (ngModelChange)="valueChange.emit($event)"
      />
    </div>
  \`,
  styleUrls: ['./input.component.css']
})
export class InputComponent {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() value = '';
  @Input() type = 'text';
  @Input() error = false;
  @Input() disabled = false;
  @Output() valueChange = new EventEmitter<string>();
}`
    }
];
