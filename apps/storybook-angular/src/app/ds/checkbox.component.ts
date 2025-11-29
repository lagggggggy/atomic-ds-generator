import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkbox',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <label [class]="'container' + (disabled ? ' disabled' : '')">
      <input 
        type="checkbox"
        class="input"
        [checked]="checked"
        [disabled]="disabled"
        (change)="onCheckboxChange($event)"
      />
      <span class="label" *ngIf="label">{{ label }}</span>
    </label>
  `,
  styleUrls: ['./checkbox.component.css']
})
export class CheckboxComponent {
  @Input() checked = false;
  @Input() indeterminate = false;
  @Input() disabled = false;
  @Input() label = '';
  @Input() value = '';
  @Output() checkedChange = new EventEmitter<boolean>();

  onCheckboxChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.checked = target.checked;
    this.checkedChange.emit(this.checked);
  }
}