import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

@customElement('ds-button')
export class DSButton extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
      --btn-font: var(--ds-fontFamily);
      --btn-radius: var(--ds-borderRadiusMedium);
      --btn-transition: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    button {
      font-family: var(--btn-font);
      border: var(--ds-borderWidth) solid transparent;
      border-radius: var(--btn-radius);
      cursor: pointer;
      font-weight: var(--ds-fontWeightBold);
      transition: all var(--btn-transition);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--ds-spacingUnit);
      outline: none;
      position: relative;
    }

    button:focus-visible {
      box-shadow: 0 0 0 2px var(--ds-background), 0 0 0 4px var(--ds-primary);
    }

    button:active:not([disabled]) {
      transform: scale(0.97);
    }
    
    button:hover:not([disabled]) {
       transform: translateY(-1px);
       box-shadow: var(--ds-shadowSm);
    }

    /* SIZES */
    .sm {
      font-size: var(--ds-fontSizeSm);
      padding: calc(var(--ds-spacingUnit) * 1.5) calc(var(--ds-spacingUnit) * 3);
    }
    .md {
      font-size: var(--ds-fontSizeMd);
      padding: calc(var(--ds-spacingUnit) * 2.5) calc(var(--ds-spacingUnit) * 4);
    }
    .lg {
      font-size: var(--ds-fontSizeLg);
      padding: calc(var(--ds-spacingUnit) * 3.5) calc(var(--ds-spacingUnit) * 6);
    }

    /* VARIANTS */
    .primary {
      background-color: var(--ds-primary);
      color: var(--ds-textInverse);
    }
    .primary:hover:not([disabled]) {
      background-color: var(--ds-primaryHover);
    }

    .secondary {
      background-color: var(--ds-secondary);
      color: var(--ds-textInverse);
    }
    .secondary:hover:not([disabled]) {
      background-color: var(--ds-secondaryHover);
    }

    .outline {
      background-color: transparent;
      border-color: var(--ds-border);
      color: var(--ds-text);
    }
    .outline:hover:not([disabled]) {
      background-color: var(--ds-surface);
      border-color: var(--ds-primary);
      color: var(--ds-primary);
    }

    .ghost {
      background-color: transparent;
      color: var(--ds-text);
    }
    .ghost:hover:not([disabled]) {
      background-color: var(--ds-surface);
      color: var(--ds-primary);
    }

    .link {
      background-color: transparent;
      color: var(--ds-primary);
      text-decoration: underline;
      padding-left: 0;
      padding-right: 0;
    }
    .link:hover:not([disabled]) {
      color: var(--ds-primaryHover);
      box-shadow: none;
      transform: none;
    }

    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
      box-shadow: none;
    }
  `;

  @property({ type: String }) variant: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' = 'primary';
  @property({ type: String }) size: 'sm' | 'md' | 'lg' = 'md';
  @property({ type: Boolean }) disabled = false;
  @property({ type: String }) type: 'button' | 'submit' | 'reset' = 'button';

  render() {
    const classes = {
      [this.variant]: true,
      [this.size]: true,
    };

    return html`
      <button 
        class=${classMap(classes)} 
        ?disabled=${this.disabled} 
        type=${this.type}
        part="button"
      >
        <slot></slot>
      </button>
    `;
  }
}