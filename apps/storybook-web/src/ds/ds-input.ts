import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

@customElement('ds-input')
export class DSInput extends LitElement {
  static styles = css`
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
  `;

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
    return html`
      ${this.label ? html`<label class=${classMap({ error: this.error })}>${this.label}</label>` : ''}
      <input
        class=${classMap({ error: this.error })}
        .type=${this.type}
        .value=${this.value}
        .placeholder=${this.placeholder}
        ?disabled=${this.disabled}
        @input=${this._handleInput}
      />
    `;
  }
}