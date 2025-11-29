import { Directive, ElementRef, Input, Output, EventEmitter } from '@angular/core';
import './ds-toggle';

@Directive({
  selector: 'ds-toggle',
  standalone: true
})
export class DSToggleDirective {
  @Input() checked = false;
  @Input() disabled = false;
  @Input() label = '';
  @Output() checkedChange = new EventEmitter<{ checked: boolean }>();

  constructor(private el: ElementRef) {
    el.nativeElement.addEventListener('ds-change', (e: CustomEvent) => {
      this.checkedChange.emit(e.detail);
    });
  }
}