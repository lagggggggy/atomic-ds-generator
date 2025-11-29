import { html, css, LitElement } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

@customElement('ds-avatar')
export class DSAvatar extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
      position: relative;
    }

    .avatar {
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      overflow: hidden;
      background-color: var(--ds-surface);
      color: var(--ds-text);
      font-family: var(--ds-fontFamily);
      font-weight: var(--ds-fontWeightBold);
      position: relative;
    }

    .sm {
      width: 2rem;
      height: 2rem;
      font-size: var(--ds-fontSizeSm);
    }

    .md {
      width: 3rem;
      height: 3rem;
      font-size: var(--ds-fontSizeMd);
    }

    .lg {
      width: 4rem;
      height: 4rem;
      font-size: var(--ds-fontSizeLg);
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .status {
      position: absolute;
      bottom: 0;
      right: 0;
      width: 25%;
      height: 25%;
      border-radius: 50%;
      border: 2px solid var(--ds-background);
    }

    .status.online {
      background-color: #10b981;
    }

    .status.offline {
      background-color: #6b7280;
    }

    .status.busy {
      background-color: #ef4444;
    }
  `;

  @property({ type: String }) src = '';
  @property({ type: String }) alt = '';
  @property({ type: String }) initials = '';
  @property({ type: String }) size: 'sm' | 'md' | 'lg' = 'md';
  @property({ type: String }) status: 'online' | 'offline' | 'busy' | '' = '';
  @state() imageError = false;

  private handleImageError() {
    this.imageError = true;
  }

  render() {
    const showImage = this.src && !this.imageError;
    
    return html`
      <div class="avatar ${this.size}">
        ${showImage 
          ? html`<img src=${this.src} alt=${this.alt} @error=${this.handleImageError} />`
          : html`<span>${this.initials}</span>`
        }
        ${this.status ? html`<div class="status ${this.status}"></div>` : ''}
      </div>
    `;
  }
}