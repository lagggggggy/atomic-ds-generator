import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toggle',
  standalone: true,
  imports: [CommonModule],
  template: `
    <label [class]="'container' + (disabled ? ' disabled' : '')">
      <div class="toggle-wrapper">
        <input 
          type="checkbox"
          role="switch"
          class="input"
          [checked]="checked"
          [disabled]="disabled"
          [attr.aria-checked]="checked"
          (change)="onToggleChange($event)"
        />
        <span class="slider"></span>
      </div>
      <span class="label" *ngIf="label">{{ label }}</span>
    </label>
  `,
  styleUrls: ['./toggle.component.css']
})
export class ToggleComponent {
  @Input() checked = false;
  @Input() disabled = false;
  @Input() label = '';
  @Output() checkedChange = new EventEmitter<{ checked: boolean }>();

  onToggleChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.checked = target.checked;
    this.checkedChange.emit({ checked: this.checked });
  }
}