import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span [class]="'badge ' + variant">
      <ng-content></ng-content>
    </span>
  `,
  styleUrls: ['./badge.component.css']
})
export class BadgeComponent {
  @Input() variant: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline' = 'primary';
}