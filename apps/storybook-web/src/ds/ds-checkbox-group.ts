import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';

@customElement('ds-checkbox-group')
export class DSCheckboxGroup extends LitElement {
  static styles = css`
    :host {
      display: block;
      font-family: var(--ds-fontFamily);
    }

    fieldset {
      border: none;
      padding: 0;
      margin: 0;
    }

    legend {
      font-size: var(--ds-fontSizeSm);
      font-weight: var(--ds-fontWeightBold);
      color: var(--ds-text);
      margin-bottom: var(--ds-spacingUnit);
    }

    .group {
      display: flex;
      gap: calc(var(--ds-spacingUnit) * 2);
    }

    .group.vertical {
      flex-direction: column;
    }

    .group.horizontal {
      flex-direction: row;
      flex-wrap: wrap;
    }

    .error-msg {
      margin-top: var(--ds-spacingUnit);
      font-size: var(--ds-fontSizeSm);
      color: var(--ds-error);
    }
  `;

  @property({ type: String }) label = '';
  @property({ type: String }) error = '';
  @property({ type: String }) direction: 'vertical' | 'horizontal' = 'vertical';

  render() {
    return html`
      <fieldset>
        ${this.label ? html`<legend>${this.label}</legend>` : ''}
        <div class=${classMap({ group: true, [this.direction]: true })}>
          <slot></slot>
        </div>
        ${this.error ? html`<div class="error-msg">${this.error}</div>` : ''}
      </fieldset>
    `;
  }
}