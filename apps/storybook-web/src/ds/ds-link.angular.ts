import { Directive, ElementRef, Input } from '@angular/core';
import './ds-link';

@Directive({
  selector: 'ds-link',
  standalone: true
})
export class DSLinkDirective {
  @Input() href = '';
  @Input() target = '';
  @Input() underline = false;
  @Input() external = false;

  constructor(private el: ElementRef) {}
}