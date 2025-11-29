import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-radio',
  standalone: true,
  imports: [CommonModule],
  template: `
    <label [class]="'container' + (disabled ? ' disabled' : '')">
      <input 
        type="radio"
        class="input"
        [checked]="checked"
        [value]="value"
        [name]="name"
        [disabled]="disabled"
        (change)="onRadioChange($event)"
      />
      <span class="label" *ngIf="label">{{ label }}</span>
    </label>
  `,
  styleUrls: ['./radio.component.css']
})
export class RadioComponent {
  @Input() checked = false;
  @Input() disabled = false;
  @Input() label = '';
  @Input() value = '';
  @Input() name = '';
  @Output() checkedChange = new EventEmitter<{ value: string; checked: boolean }>();

  onRadioChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.checked = target.checked;
    this.checkedChange.emit({ value: this.value, checked: this.checked });
  }
}