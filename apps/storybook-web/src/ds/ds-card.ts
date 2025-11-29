import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-card')
export class DSCard extends LitElement {
  static styles = css`
    :host {
      display: block;
      background: var(--ds-surface);
      border-radius: var(--ds-borderRadiusLarge);
      border: var(--ds-borderWidth) solid var(--ds-border);
      font-family: var(--ds-fontFamily);
      color: var(--ds-text);
      overflow: hidden;
      box-shadow: var(--ds-shadowMd);
      transition: transform 0.2s, box-shadow 0.2s;
    }
    
    :host(:hover:not([disabled])) {
      transform: translateY(-2px);
      box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
    }

    :host([disabled]) {
      opacity: 0.7;
      pointer-events: none;
      filter: grayscale(0.5);
    }

    .header {
      padding: calc(var(--ds-spacingUnit) * 4);
      border-bottom: 1px solid var(--ds-border);
      font-weight: var(--ds-fontWeightBold);
      font-size: var(--ds-fontSizeLg);
    }

    .body {
      padding: calc(var(--ds-spacingUnit) * 4);
    }
  `;
  @property({ type: String }) title = '';
  @property({ type: Boolean }) disabled = false;
  
  render() { 
    return html`
      ${this.title ? html`<div class="header">${this.title}</div>` : ''}
      <div class="body"><slot></slot></div>
    `; 
  }
}