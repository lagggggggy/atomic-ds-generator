import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="'card' + (disabled ? ' disabled' : '')">
      <div class="header" *ngIf="title">{{ title }}</div>
      <div class="body">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styleUrls: ['./card.component.css']
})
export class CardComponent {
  @Input() title = '';
  @Input() disabled = false;
}