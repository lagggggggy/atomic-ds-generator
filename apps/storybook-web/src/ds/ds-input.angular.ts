import { Directive, ElementRef, Input, Output, EventEmitter } from '@angular/core';
import './ds-input';

@Directive({
  selector: 'ds-input',
  standalone: true
})
export class DSInputDirective {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() value = '';
  @Input() type = 'text';
  @Input() error = false;
  @Input() disabled = false;
  @Output() valueChange = new EventEmitter<string>();

  constructor(private el: ElementRef) {
    el.nativeElement.addEventListener('ds-input', (e: CustomEvent) => {
      this.valueChange.emit(e.detail.value);
    });
  }
}