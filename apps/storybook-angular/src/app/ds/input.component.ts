import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div [class]="'container' + (disabled ? ' disabled' : '')">
      <label *ngIf="label" [class]="'label' + (error ? ' error' : '')">
        {{ label }}
      </label>
      <input 
        [class]="'input' + (error ? ' error' : '')"
        [type]="type"
        [placeholder]="placeholder"
        [disabled]="disabled"
        [(ngModel)]="value"
        (ngModelChange)="valueChange.emit($event)"
      />
    </div>
  `,
  styleUrls: ['./input.component.css']
})
export class InputComponent {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() value = '';
  @Input() type = 'text';
  @Input() error = false;
  @Input() disabled = false;
  @Output() valueChange = new EventEmitter<string>();
}