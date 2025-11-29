import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import './ds/ds-button'
import './ds/ds-input'
import './ds/ds-checkbox'
import './ds/ds-checkbox-group'
import './ds/ds-card'

@customElement('my-element')
export class MyElement extends LitElement {
  static styles = css`
    :host {
      display: block;
      padding: 2rem;
      font-family: sans-serif;
      background-color: #f8fafc;
      min-height: 100vh;
      color: #0f172a;
    }
    h1 { font-size: 1.5rem; font-weight: bold; margin-bottom: 0.5rem; }
    h2 { font-size: 1.25rem; font-weight: 600; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.5rem; margin-top: 2rem; margin-bottom: 1rem; }
    p { color: #64748b; margin-bottom: 2rem; }
    .row { display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem; align-items: center; }
    .col { display: flex; flex-direction: column; gap: 1rem; max-width: 400px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
  `

  @property({ type: String }) inputValue = ''
  @property({ type: Boolean }) checked = false

  render() {
    return html`
      <header>
        <h1>Web Components Playbook</h1>
        <p>Verifying generated Lit components.</p>
      </header>

      <section>
        <h2>Buttons</h2>
        <div class="row">
          <ds-button variant="primary">Primary</ds-button>
          <ds-button variant="secondary">Secondary</ds-button>
          <ds-button variant="outline">Outline</ds-button>
          <ds-button variant="ghost">Ghost</ds-button>
          <ds-button variant="link">Link</ds-button>
          <ds-button variant="primary" disabled>Disabled</ds-button>
        </div>
        <div class="row">
          <ds-button size="sm">Small</ds-button>
          <ds-button size="md">Medium</ds-button>
          <ds-button size="lg">Large</ds-button>
        </div>
      </section>

      <section>
        <h2>Inputs</h2>
        <div class="col">
          <ds-input 
            label="Username" 
            placeholder="Enter username" 
            .value=${this.inputValue}
            @ds-input=${(e: CustomEvent) => this.inputValue = e.detail.value}
          ></ds-input>
          <div style="font-size: 0.75rem; color: #64748b">Value: ${this.inputValue}</div>

          <ds-input label="Error State" error value="Invalid input"></ds-input>
          <ds-input label="Disabled" disabled placeholder="Cannot type here"></ds-input>
        </div>
      </section>

      <section>
        <h2>Checkboxes</h2>
        <div class="col">
          <ds-checkbox 
            label="Accept Terms" 
            .checked=${this.checked}
            @change=${(e: Event) => this.checked = (e.target as HTMLInputElement).checked}
          ></ds-checkbox>
          <div style="font-size: 0.75rem; color: #64748b">Checked: ${this.checked}</div>

          <ds-checkbox label="Disabled Checked" checked disabled></ds-checkbox>
          <ds-checkbox label="Disabled Unchecked" disabled></ds-checkbox>
        </div>
      </section>

      <section>
        <h2>Checkbox Group</h2>
        <div class="col">
          <ds-checkbox-group label="Interests" direction="vertical">
            <ds-checkbox label="Coding"></ds-checkbox>
            <ds-checkbox label="Design"></ds-checkbox>
            <ds-checkbox label="Music"></ds-checkbox>
          </ds-checkbox-group>
        </div>
        <div class="col">
          <ds-checkbox-group label="Notifications (Horizontal)" direction="horizontal">
            <ds-checkbox label="Email"></ds-checkbox>
            <ds-checkbox label="SMS"></ds-checkbox>
            <ds-checkbox label="Push"></ds-checkbox>
          </ds-checkbox-group>
        </div>
      </section>

      <section>
        <h2>Card</h2>
        <div class="grid">
          <ds-card title="Interactive Card">
            <div style="margin-bottom: 1rem">This card uses the generated styles and structure.</div>
            <ds-button variant="outline" size="sm">Action</ds-button>
          </ds-card>
          <ds-card title="Disabled Card" disabled>
            <div>This content is disabled.</div>
          </ds-card>
        </div>
      </section>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'my-element': MyElement
  }
}
