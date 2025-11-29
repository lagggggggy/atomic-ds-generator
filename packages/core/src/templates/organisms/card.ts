import { DesignTokens, GeneratedFile } from '../../types';

export const cardLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-card.ts',
        language: 'typescript',
        description: 'Lit Card',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ds-card')
export class DSCard extends LitElement {
  static styles = css\`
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
  \`;
  @property({ type: String }) title = '';
  @property({ type: Boolean }) disabled = false;
  
  render() { 
    return html\`
      \${this.title ? html\`<div class="header">\${this.title}</div>\` : ''}
      <div class="body"><slot></slot></div>
    \`; 
  }
}`
    }
];

export const cardReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'Card.module.css',
        language: 'css',
        description: 'CSS Module',
        content: `.card {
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

.card:hover:not(.disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}

.card.disabled {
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
}`
    },
    {
        fileName: 'Card.tsx',
        language: 'typescript',
        description: 'Native React Card',
        content: `import React from 'react';
import styles from './Card.module.css';

interface CardProps {
  title?: string;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ 
  title, 
  disabled,
  children,
  className,
}) => {
  return (
    <div className={\`\${styles.card} \${disabled ? styles.disabled : ''} \${className || ''}\`}>
      {title && <div className={styles.header}>{title}</div>}
      <div className={styles.body}>{children}</div>
    </div>
  );
};`
    }
];

export const cardAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'card.component.css',
        language: 'css',
        description: 'Angular Styles',
        content: `.card {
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

.card:hover:not(.disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}

.card.disabled {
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
}`
    },
    {
        fileName: 'card.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: \`
    <div [class]="'card' + (disabled ? ' disabled' : '')">
      <div class="header" *ngIf="title">{{ title }}</div>
      <div class="body">
        <ng-content></ng-content>
      </div>
    </div>
  \`,
  styleUrls: ['./card.component.css']
})
export class CardComponent {
  @Input() title = '';
  @Input() disabled = false;
}`
    }
];
