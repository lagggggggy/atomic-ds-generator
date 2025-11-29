import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

@customElement('ds-badge')
export class DSBadge extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
      font-family: var(--ds-fontFamily);
    }

    .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: calc(var(--ds-spacingUnit) * 0.5) calc(var(--ds-spacingUnit) * 2);
      border-radius: var(--ds-borderRadiusLarge);
      font-size: var(--ds-fontSizeSm);
      font-weight: var(--ds-fontWeightBold);
      line-height: 1;
    }

    .primary {
      background-color: var(--ds-primary);
      color: var(--ds-textInverse);
    }

    .secondary {
      background-color: var(--ds-secondary);
      color: var(--ds-textInverse);
    }

    .success {
      background-color: #10b981;
      color: white;
    }

    .warning {
      background-color: #f59e0b;
      color: white;
    }

    .error {
      background-color: var(--ds-error);
      color: white;
    }

    .outline {
      background-color: transparent;
      border: var(--ds-borderWidth) solid var(--ds-border);
      color: var(--ds-text);
    }
  `;

  @property({ type: String }) variant: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline' = 'primary';

  render() {
    const classes = {
      badge: true,
      [this.variant]: true,
    };

    return html`
      <span class=${classMap(classes)}>
        <slot></slot>
      </span>
    `;
  }
}