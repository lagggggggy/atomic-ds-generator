import { Directive, ElementRef, Input } from '@angular/core';
import './ds-icon';

@Directive({
  selector: 'ds-icon',
  standalone: true
})
export class DSIconDirective {
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() name = '';
  @Input() svg = '';

  constructor(private el: ElementRef) {}
}