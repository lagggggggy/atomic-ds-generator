import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';

@customElement('ds-icon')
export class DSIcon extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    svg {
      width: 100%;
      height: 100%;
      fill: currentColor;
    }

    .sm {
      width: 1rem;
      height: 1rem;
    }

    .md {
      width: 1.5rem;
      height: 1.5rem;
    }

    .lg {
      width: 2rem;
      height: 2rem;
    }
  `;

  @property({ type: String }) size: 'sm' | 'md' | 'lg' = 'md';
  @property({ type: String }) name = '';
  @property({ type: String }) svg = '';

  render() {
    return html`
      <div class=${this.size} role="img" aria-label=${this.name}>
        ${this.svg ? unsafeHTML(this.svg) : html`<slot></slot>`}
      </div>
    `;
  }
}