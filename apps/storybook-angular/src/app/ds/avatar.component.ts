import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="'avatar ' + size">
      <img 
        *ngIf="src && !imageError" 
        [src]="src" 
        [alt]="alt"
        (error)="handleImageError()"
      />
      <span *ngIf="!src || imageError">{{ initials }}</span>
      <div *ngIf="status" [class]="'status ' + status"></div>
    </div>
  `,
  styleUrls: ['./avatar.component.css']
})
export class AvatarComponent {
  @Input() src = '';
  @Input() alt = '';
  @Input() initials = '';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() status: 'online' | 'offline' | 'busy' | '' = '';
  
  imageError = false;

  handleImageError() {
    this.imageError = true;
  }
}