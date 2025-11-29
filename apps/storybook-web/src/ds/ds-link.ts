import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

@customElement('ds-link')
export class DSLink extends LitElement {
  static styles = css`
    :host {
      display: inline;
    }

    a {
      font-family: var(--ds-fontFamily);
      color: var(--ds-primary);
      text-decoration: none;
      transition: color 0.2s;
      cursor: pointer;
    }

    a:hover {
      color: var(--ds-primaryHover);
    }

    a:focus-visible {
      outline: 2px solid var(--ds-primary);
      outline-offset: 2px;
      border-radius: var(--ds-borderRadiusSmall);
    }

    .underline {
      text-decoration: underline;
    }

    .external::after {
      content: ' ↗';
      font-size: 0.875em;
    }
  `;

  @property({ type: String }) href = '';
  @property({ type: String }) target = '';
  @property({ type: Boolean }) underline = false;
  @property({ type: Boolean }) external = false;

  render() {
    const classes = {
      underline: this.underline,
      external: this.external,
    };

    return html`
      <a 
        href=${this.href}
        target=${this.target || (this.external ? '_blank' : '')}
        rel=${this.external ? 'noopener noreferrer' : ''}
        class=${classMap(classes)}
      >
        <slot></slot>
      </a>
    `;
  }
}