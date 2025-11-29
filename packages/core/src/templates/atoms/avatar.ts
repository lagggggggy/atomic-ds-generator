import { DesignTokens, GeneratedFile } from '../types';

export const avatarLitTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'ds-avatar.ts',
        language: 'typescript',
        description: 'Lit Avatar',
        content: `import { html, css, LitElement } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

@customElement('ds-avatar')
export class DSAvatar extends LitElement {
  static styles = css\`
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
  \`;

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
    
    return html\`
      <div class="avatar \${this.size}">
        \${showImage 
          ? html\`<img src=\${this.src} alt=\${this.alt} @error=\${this.handleImageError} />\`
          : html\`<span>\${this.initials}</span>\`
        }
        \${this.status ? html\`<div class="status \${this.status}"></div>\` : ''}
      </div>
    \`;
  }
}`
    },
    {
        fileName: 'ds-avatar.react.ts',
        language: 'typescript',
        description: 'React Wrapper',
        content: `import React from 'react';
import { createComponent } from '@lit/react';
import { DSAvatar as DSAvatarElement } from './ds-avatar';

export const DSAvatar = createComponent({
  tagName: 'ds-avatar',
  elementClass: DSAvatarElement,
  react: React,
});`
    },
    {
        fileName: 'ds-avatar.angular.ts',
        language: 'typescript',
        description: 'Angular Directive',
        content: `import { Directive, ElementRef, Input } from '@angular/core';
import './ds-avatar';

@Directive({
  selector: 'ds-avatar',
  standalone: true
})
export class DSAvatarDirective {
  @Input() src = '';
  @Input() alt = '';
  @Input() initials = '';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() status: 'online' | 'offline' | 'busy' | '' = '';

  constructor(private el: ElementRef) {}
}`
    }
];

export const avatarReactTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'Avatar.module.css',
        language: 'css',
        description: 'CSS Module',
        content: `.avatar {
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

.avatar img {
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

.online {
  background-color: #10b981;
}

.offline {
  background-color: #6b7280;
}

.busy {
  background-color: #ef4444;
}`
    },
    {
        fileName: 'Avatar.tsx',
        language: 'typescript',
        description: 'Native React Avatar',
        content: `import React, { useState } from 'react';
import styles from './Avatar.module.css';

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
  status?: 'online' | 'offline' | 'busy' | '';
}

export const Avatar: React.FC<AvatarProps> = ({ 
  src,
  alt = '',
  initials = '',
  size = 'md',
  status = '',
  className,
  ...props 
}) => {
  const [imageError, setImageError] = useState(false);
  const showImage = src && !imageError;

  return (
    <div className={\`\${styles.avatar} \${styles[size]} \${className || ''}\`} {...props}>
      {showImage ? (
        <img 
          src={src} 
          alt={alt} 
          onError={() => setImageError(true)}
        />
      ) : (
        <span>{initials}</span>
      )}
      {status && <div className={\`\${styles.status} \${styles[status]}\`} />}
    </div>
  );
};`
    }
];

export const avatarAngularTemplate = (tokens: DesignTokens): GeneratedFile[] => [
    {
        fileName: 'avatar.component.css',
        language: 'css',
        description: 'Angular Styles',
        content: `.avatar {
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

.avatar img {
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

.online {
  background-color: #10b981;
}

.offline {
  background-color: #6b7280;
}

.busy {
  background-color: #ef4444;
}`
    },
    {
        fileName: 'avatar.component.ts',
        language: 'typescript',
        description: 'Angular Component',
        content: `import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  template: \`
    <div [class]="'avatar ' + size">
      <img 
        *ngIf="src && !imageError" 
        [src]="src" 
        [alt]="alt"
        (error)="handleImageError()"
      />
      <span *ngIf="!src || imageError">{{ initials }}</span>
      <div *ngIf="status" [class]="'status ' + status"></div>
    </div>
  \`,
  styleUrls: ['./avatar.component.css']
})
export class AvatarComponent {
  @Input() src = '';
  @Input() alt = '';
  @Input() initials = '';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() status: 'online' | 'offline' | 'busy' | '' = '';
  
  imageError = false;

  handleImageError() {
    this.imageError = true;
  }
}`
    }
];
