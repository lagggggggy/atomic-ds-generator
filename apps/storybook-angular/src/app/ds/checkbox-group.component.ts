import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-checkbox-group',
  standalone: true,
  imports: [CommonModule],
  template: `
    <fieldset class="fieldset">
      <legend class="legend" *ngIf="label">{{ label }}</legend>
      <div [class]="'group ' + direction">
        <ng-content></ng-content>
      </div>
      <div class="error" *ngIf="error">{{ error }}</div>
    </fieldset>
  `,
  styleUrls: ['./checkbox-group.component.css']
})
export class CheckboxGroupComponent {
  @Input() label = '';
  @Input() error = '';
  @Input() direction: 'vertical' | 'horizontal' = 'vertical';
}