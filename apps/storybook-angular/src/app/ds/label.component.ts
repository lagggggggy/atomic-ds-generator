import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-label',
  standalone: true,
  imports: [CommonModule],
  template: `
    <label [for]="for" class="label">
      <ng-content></ng-content>
      <span class="required" *ngIf="required">*</span>
    </label>
  `,
  styleUrls: ['./label.component.css']
})
export class LabelComponent {
  @Input() for = '';
  @Input() required = false;
}