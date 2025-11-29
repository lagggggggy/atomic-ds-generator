import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-icon',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="'icon ' + size" role="img" [attr.aria-label]="name">
      <div *ngIf="svg" [innerHTML]="sanitizedSvg"></div>
      <ng-content *ngIf="!svg"></ng-content>
    </div>
  `,
  styleUrls: ['./icon.component.css']
})
export class IconComponent {
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() name = '';
  @Input() svg = '';

  constructor(private sanitizer: DomSanitizer) {}

  get sanitizedSvg(): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(this.svg);
  }
}