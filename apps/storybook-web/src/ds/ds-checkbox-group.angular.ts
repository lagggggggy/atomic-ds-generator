import { Directive, ElementRef, Input } from '@angular/core';
import './ds-checkbox-group';

@Directive({
  selector: 'ds-checkbox-group',
  standalone: true
})
export class DSCheckboxGroupDirective {
  @Input() label = '';
  @Input() error = '';
  @Input() direction: 'vertical' | 'horizontal' = 'vertical';
  
  constructor(private el: ElementRef) {}
}