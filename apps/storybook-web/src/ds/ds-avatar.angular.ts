import { Directive, ElementRef, Input } from '@angular/core';
import './ds-avatar';

@Directive({
  selector: 'ds-avatar',
  standalone: true
})
export class DSAvatarDirective {
  @Input() src = '';
  @Input() alt = '';
  @Input() initials = '';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() status: 'online' | 'offline' | 'busy' | '' = '';

  constructor(private el: ElementRef) {}
}