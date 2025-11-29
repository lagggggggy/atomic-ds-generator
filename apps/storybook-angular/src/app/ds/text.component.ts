import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-text',
  standalone: true,
  imports: [CommonModule],
  template: `
    <p *ngIf="as === 'p'" [class]="getClasses()">
      <ng-content></ng-content>
    </p>
    <span *ngIf="as === 'span'" [class]="getClasses()">
      <ng-content></ng-content>
    </span>
    <div *ngIf="as === 'div'" [class]="getClasses()">
      <ng-content></ng-content>
    </div>
  `,
  styleUrls: ['./text.component.css']
})
export class TextComponent {
  @Input() size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() weight: 'normal' | 'medium' | 'bold' = 'normal';
  @Input() variant: 'primary' | 'secondary' | 'muted' | 'error' | 'success' = 'primary';
  @Input() as: 'p' | 'span' | 'div' = 'p';

  getClasses(): string {
    const classes = ['text', this.size, this.weight];
    if (this.variant !== 'primary') {
      classes.push(this.variant);
    }
    return classes.join(' ');
  }
}