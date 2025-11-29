import { Directive, ElementRef, Input, Output, EventEmitter } from '@angular/core';
import './ds-radio';

@Directive({
  selector: 'ds-radio',
  standalone: true
})
export class DSRadioDirective {
  @Input() checked = false;
  @Input() disabled = false;
  @Input() label = '';
  @Input() value = '';
  @Input() name = '';
  @Output() checkedChange = new EventEmitter<{ value: string; checked: boolean }>();

  constructor(private el: ElementRef) {
    el.nativeElement.addEventListener('ds-change', (e: CustomEvent) => {
      this.checkedChange.emit(e.detail);
    });
  }
}