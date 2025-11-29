import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

@customElement('ds-spinner')
export class DSSpinner extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
    }

    .spinner {
      border: 3px solid var(--ds-border);
      border-top: 3px solid var(--ds-primary);
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    .sm {
      width: 1rem;
      height: 1rem;
      border-width: 2px;
    }

    .md {
      width: 2rem;
      height: 2rem;
    }

    .lg {
      width: 3rem;
      height: 3rem;
      border-width: 4px;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

  @property({ type: String }) size: 'sm' | 'md' | 'lg' = 'md';

  render() {
    const classes = {
      spinner: true,
      [this.size]: true,
    };

    return html`
      <div class=${classMap(classes)} role="status" aria-label="Loading"></div>
    `;
  }
}