import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-label')
export class DSLabel extends LitElement {
  static styles = css`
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
  `;

  @property({ type: String }) for = '';
  @property({ type: Boolean }) required = false;

  render() {
    return html`
      <label for=${this.for}>
        <slot></slot>
        ${this.required ? html`<span class="required">*</span>` : ''}
      </label>
    `;
  }
}