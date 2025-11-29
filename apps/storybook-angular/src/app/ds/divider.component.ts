import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-divider',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="label; else noLabel" class="divider with-label">
      <span class="label">{{ label }}<ng-content></ng-content></span>
    </div>
    <ng-template #noLabel>
      <hr [class]="'divider' + (orientation === 'vertical' ? ' vertical' : '')" />
    </ng-template>
  `,
  styleUrls: ['./divider.component.css']
})
export class DividerComponent {
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
  @Input() label = '';
}