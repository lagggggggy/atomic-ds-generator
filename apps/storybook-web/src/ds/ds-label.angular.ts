import { Directive, ElementRef, Input } from '@angular/core';
import './ds-label';

@Directive({
  selector: 'ds-label',
  standalone: true
})
export class DSLabelDirective {
  @Input() for = '';
  @Input() required = false;

  constructor(private el: ElementRef) {}
}