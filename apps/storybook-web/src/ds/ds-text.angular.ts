import { Directive, ElementRef, Input } from '@angular/core';
import './ds-text';

@Directive({
  selector: 'ds-text',
  standalone: true
})
export class DSTextDirective {
  @Input() size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() weight: 'normal' | 'medium' | 'bold' = 'normal';
  @Input() variant: 'primary' | 'secondary' | 'muted' | 'error' | 'success' = 'primary';
  @Input() as: 'p' | 'span' | 'div' = 'p';

  constructor(private el: ElementRef) {}
}