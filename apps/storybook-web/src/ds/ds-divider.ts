import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-divider')
export class DSDivider extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .divider {
      border: none;
      border-top: var(--ds-borderWidth) solid var(--ds-border);
      margin: calc(var(--ds-spacingUnit) * 4) 0;
    }

    .divider.vertical {
      border-top: none;
      border-left: var(--ds-borderWidth) solid var(--ds-border);
      height: 100%;
      margin: 0 calc(var(--ds-spacingUnit) * 4);
      display: inline-block;
    }

    .divider.with-label {
      display: flex;
      align-items: center;
      text-align: center;
      margin: calc(var(--ds-spacingUnit) * 4) 0;
    }

    .divider.with-label::before,
    .divider.with-label::after {
      content: '';
      flex: 1;
      border-top: var(--ds-borderWidth) solid var(--ds-border);
    }

    .label {
      padding: 0 calc(var(--ds-spacingUnit) * 2);
      color: var(--ds-textSecondary);
      font-size: var(--ds-fontSizeSm);
      font-family: var(--ds-fontFamily);
    }
  `;

  @property({ type: String }) orientation: 'horizontal' | 'vertical' = 'horizontal';
  @property({ type: String }) label = '';

  render() {
    if (this.label) {
      return html`
        <div class="divider with-label">
          <span class="label"><slot>${this.label}</slot></span>
        </div>
      `;
    }

    return html`
      <hr class="divider ${this.orientation}" />
    `;
  }
}