import { Directive, ElementRef, Input } from '@angular/core';
import './ds-spinner';

@Directive({
  selector: 'ds-spinner',
  standalone: true
})
export class DSSpinnerDirective {
  @Input() size: 'sm' | 'md' | 'lg' = 'md';

  constructor(private el: ElementRef) {}
}