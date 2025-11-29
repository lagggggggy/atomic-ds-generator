import { Directive, ElementRef, Input } from '@angular/core';
import './ds-button';

@Directive({
  selector: 'ds-button',
  standalone: true
})
export class DSButtonDirective {
  @Input() variant: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' = 'primary';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() disabled: boolean = false;
  
  constructor(private el: ElementRef) {}
}