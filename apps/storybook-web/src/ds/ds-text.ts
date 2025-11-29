import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

@customElement('ds-text')
export class DSText extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .text {
      font-family: var(--ds-fontFamily);
      color: var(--ds-text);
      margin: 0;
    }

    /* Sizes */
    .xs { font-size: var(--ds-fontSizeXs); }
    .sm { font-size: var(--ds-fontSizeSm); }
    .md { font-size: var(--ds-fontSizeMd); }
    .lg { font-size: var(--ds-fontSizeLg); }
    .xl { font-size: var(--ds-fontSizeXl); }

    /* Weights */
    .normal { font-weight: var(--ds-fontWeightNormal); }
    .medium { font-weight: var(--ds-fontWeightMedium); }
    .bold { font-weight: var(--ds-fontWeightBold); }

    /* Variants */
    .secondary { color: var(--ds-textSecondary); }
    .muted { color: var(--ds-textSecondary); opacity: 0.7; }
    .error { color: var(--ds-error); }
    .success { color: #10b981; }
  `;

  @property({ type: String }) size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @property({ type: String }) weight: 'normal' | 'medium' | 'bold' = 'normal';
  @property({ type: String }) variant: 'primary' | 'secondary' | 'muted' | 'error' | 'success' = 'primary';
  @property({ type: String }) as: 'p' | 'span' | 'div' = 'p';

  render() {
    const classes = {
      text: true,
      [this.size]: true,
      [this.weight]: true,
      [this.variant]: this.variant !== 'primary',
    };

    const content = html`<slot></slot>`;

    switch (this.as) {
      case 'span':
        return html`<span class=${classMap(classes)}>${content}</span>`;
      case 'div':
        return html`<div class=${classMap(classes)}>${content}</div>`;
      default:
        return html`<p class=${classMap(classes)}>${content}</p>`;
    }
  }
}