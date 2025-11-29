import { Directive, ElementRef, Input } from '@angular/core';
import './ds-divider';

@Directive({
  selector: 'ds-divider',
  standalone: true
})
export class DSDividerDirective {
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
  @Input() label = '';

  constructor(private el: ElementRef) {}
}