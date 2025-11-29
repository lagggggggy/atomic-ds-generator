import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-link',
  standalone: true,
  imports: [CommonModule],
  template: `
    <a 
      [href]="href"
      [target]="target || (external ? '_blank' : '')"
      [rel]="external ? 'noopener noreferrer' : ''"
      [class]="'link' + (underline ? ' underline' : '') + (external ? ' external' : '')"
    >
      <ng-content></ng-content>
    </a>
  `,
  styleUrls: ['./link.component.css']
})
export class LinkComponent {
  @Input() href = '';
  @Input() target = '';
  @Input() underline = false;
  @Input() external = false;
}