import { Directive, ElementRef, Input } from '@angular/core';
import './ds-badge';

@Directive({
  selector: 'ds-badge',
  standalone: true
})
export class DSBadgeDirective {
  @Input() variant: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline' = 'primary';

  constructor(private el: ElementRef) {}
}