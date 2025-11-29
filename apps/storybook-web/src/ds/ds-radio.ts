import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-radio')
export class DSRadio extends LitElement {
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
  `;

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
    return html`
      <label>
        <input 
          type="radio" 
          .checked=${this.checked}
          .value=${this.value}
          .name=${this.name}
          ?disabled=${this.disabled}
          @change=${this._handleChange}
        />
        <span>${this.label}</span>
      </label>
    `;
  }
}