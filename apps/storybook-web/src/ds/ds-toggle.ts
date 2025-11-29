import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-toggle')
export class DSToggle extends LitElement {
  static styles = css`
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
  `;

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
    return html`
      <label>
        <div class="toggle-wrapper">
          <input 
            type="checkbox" 
            role="switch"
            .checked=${this.checked}
            ?disabled=${this.disabled}
            @change=${this._handleChange}
            aria-checked=${this.checked}
          />
          <span class="slider"></span>
        </div>
        ${this.label ? html`<span>${this.label}</span>` : ''}
      </label>
    `;
  }
}