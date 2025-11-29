import { DesignTokens, GeneratedFile } from '../types';

export const toggleLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-toggle.ts',
        language: 'typescript',
        description: 'Lit Toggle/Switch',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-toggle')
export class DSToggle extends LitElement {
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

    .toggle-wrapper {
      position: relative;
      width: 3rem;
      height: 1.5rem;
    }

    input {
      opacity: 0;
      width: 0;
      height: 0;
      position: absolute;
    }

    .slider {
      position: absolute;
      cursor: pointer;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: var(--ds-border);
      transition: 0.3s;
      border-radius: 1.5rem;
    }

    .slider:before {
      position: absolute;
      content: "";
      height: 1.125rem;
      width: 1.125rem;
      left: 0.1875rem;
      bottom: 0.1875rem;
      background-color: var(--ds-background);
      transition: 0.3s;
      border-radius: 50%;
    }

    input:checked + .slider {
      background-color: var(--ds-primary);
    }

    input:focus + .slider {
      box-shadow: 0 0 0 2px var(--ds-background), 0 0 0 4px var(--ds-primary);
    }

    input:checked + .slider:before {
      transform: translateX(1.5rem);
    }

    input:disabled + .slider {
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

  private _handleChange(e: Event) {
    const target = e.target as HTMLInputElement;
    this.checked = target.checked;
    this.dispatchEvent(new CustomEvent('ds-change', {
      detail: { checked: this.checked },
      bubbles: true,
      composed: true
    }));
  }

  render() {
    return html\`
      <label>
        <div class="toggle-wrapper">
          <input 
            type="checkbox" 
            role="switch"
            .checked=\${this.checked}
            ?disabled=\${this.disabled}
            @change=\${this._handleChange}
            aria-checked=\${this.checked}
          />
          <span class="slider"></span>
        </div>
        \${this.label ? html\`<span>\${this.label}</span>\` : ''}
      </label>
    \`;
  }
}`
    },
    {
        fileName: 'ds-toggle.react.ts',
        language: 'typescript',
        description: 'React Wrapper',
        content: `import React from 'react';
import { createComponent } from '@lit/react';
import { DSToggle as DSToggleElement } from './ds-toggle';

export const DSToggle = createComponent({
  tagName: 'ds-toggle',
  elementClass: DSToggleElement,
  react: React,
  events: {
    onChange: 'ds-change',
  },
});`
    },
    {
        fileName: 'ds-toggle.angular.ts',
        language: 'typescript',
        description: 'Angular Directive',
        content: `import { Directive, ElementRef, Input, Output, EventEmitter } from '@angular/core';
import './ds-toggle';

@Directive({
  selector: 'ds-toggle',
  standalone: true
})
export class DSToggleDirective {
  @Input() checked = false;
  @Input() disabled = false;
  @Input() label = '';
  @Output() checkedChange = new EventEmitter<{ checked: boolean }>();

  constructor(private el: ElementRef) {
    el.nativeElement.addEventListener('ds-change', (e: CustomEvent) => {
      this.checkedChange.emit(e.detail);
    });
  }
}`
    }
];

export const toggleReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'Toggle.module.css',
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

.toggleWrapper {
  position: relative;
  width: 3rem;
  height: 1.5rem;
}

.input {
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--ds-border);
  transition: 0.3s;
  border-radius: 1.5rem;
}

.slider:before {
  position: absolute;
  content: "";
  height: 1.125rem;
  width: 1.125rem;
  left: 0.1875rem;
  bottom: 0.1875rem;
  background-color: var(--ds-background);
  transition: 0.3s;
  border-radius: 50%;
}

.input:checked + .slider {
  background-color: var(--ds-primary);
}

.input:focus + .slider {
  box-shadow: 0 0 0 2px var(--ds-background), 0 0 0 4px var(--ds-primary);
}

.input:checked + .slider:before {
  transform: translateX(1.5rem);
}

.label {
  font-size: var(--ds-fontSizeMd);
  color: var(--ds-text);
}`
    },
    {
        fileName: 'Toggle.tsx',
        language: 'typescript',
        description: 'Native React Toggle',
        content: `import React from 'react';
import styles from './Toggle.module.css';

interface ToggleProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Toggle: React.FC<ToggleProps> = ({ 
  label, 
  disabled,
  checked,
  className, 
  ...props 
}) => {
  return (
    <label className={\`\${styles.container} \${disabled ? styles.disabled : ''} \${className || ''}\`}>
      <div className={styles.toggleWrapper}>
        <input 
          type="checkbox"
          role="switch"
          className={styles.input}
          disabled={disabled}
          checked={checked}
          aria-checked={checked}
          {...props} 
        />
        <span className={styles.slider}></span>
      </div>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};`
    }
];

export const toggleAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'toggle.component.css',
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

.toggle-wrapper {
  position: relative;
  width: 3rem;
  height: 1.5rem;
}

.input {
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--ds-border);
  transition: 0.3s;
  border-radius: 1.5rem;
}

.slider:before {
  position: absolute;
  content: "";
  height: 1.125rem;
  width: 1.125rem;
  left: 0.1875rem;
  bottom: 0.1875rem;
  background-color: var(--ds-background);
  transition: 0.3s;
  border-radius: 50%;
}

.input:checked + .slider {
  background-color: var(--ds-primary);
}

.input:focus + .slider {
  box-shadow: 0 0 0 2px var(--ds-background), 0 0 0 4px var(--ds-primary);
}

.input:checked + .slider:before {
  transform: translateX(1.5rem);
}

.label {
  font-size: var(--ds-fontSizeMd);
  color: var(--ds-text);
}`
    },
    {
        fileName: 'toggle.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toggle',
  standalone: true,
  imports: [CommonModule],
  template: \`
    <label [class]="'container' + (disabled ? ' disabled' : '')">
      <div class="toggle-wrapper">
        <input 
          type="checkbox"
          role="switch"
          class="input"
          [checked]="checked"
          [disabled]="disabled"
          [attr.aria-checked]="checked"
          (change)="onToggleChange($event)"
        />
        <span class="slider"></span>
      </div>
      <span class="label" *ngIf="label">{{ label }}</span>
    </label>
  \`,
  styleUrls: ['./toggle.component.css']
})
export class ToggleComponent {
  @Input() checked = false;
  @Input() disabled = false;
  @Input() label = '';
  @Output() checkedChange = new EventEmitter<{ checked: boolean }>();

  onToggleChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.checked = target.checked;
    this.checkedChange.emit({ checked: this.checked });
  }
}`
    }
];
