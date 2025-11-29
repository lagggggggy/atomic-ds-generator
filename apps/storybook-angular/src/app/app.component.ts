import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from './ds/button.component';
import { InputComponent } from './ds/input.component';
import { CheckboxComponent } from './ds/checkbox.component';
import { CheckboxGroupComponent } from './ds/checkbox-group.component';
import { CardComponent } from './ds/card.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        CommonModule,
        ButtonComponent,
        InputComponent,
        CheckboxComponent,
        CheckboxGroupComponent,
        CardComponent
    ],
    template: `
    <div class="p-8 space-y-8 bg-slate-50 min-h-screen font-sans text-slate-900">
      <header>
        <h1 class="text-2xl font-bold mb-2">Angular Playbook</h1>
        <p class="text-slate-500">Verifying generated Native Angular components.</p>
      </header>

      <section class="space-y-4">
        <h2 class="text-lg font-semibold border-b pb-2">Buttons</h2>
        <div class="flex gap-4 flex-wrap">
          <app-button variant="primary">Primary</app-button>
          <app-button variant="secondary">Secondary</app-button>
          <app-button variant="outline">Outline</app-button>
          <app-button variant="ghost">Ghost</app-button>
          <app-button variant="link">Link</app-button>
          <app-button variant="primary" [disabled]="true">Disabled</app-button>
        </div>
        <div class="flex gap-4 items-center">
          <app-button size="sm">Small</app-button>
          <app-button size="md">Medium</app-button>
          <app-button size="lg">Large</app-button>
        </div>
      </section>

      <section class="space-y-4">
        <h2 class="text-lg font-semibold border-b pb-2">Inputs</h2>
        <div class="max-w-md space-y-4">
          <app-input 
            label="Username" 
            placeholder="Enter username" 
            [value]="inputValue"
            (valueChange)="inputValue = $event"
          ></app-input>
          <p class="text-xs text-slate-500">Value: {{ inputValue }}</p>
          
          <app-input 
            label="Error State" 
            [error]="true" 
            value="Invalid input"
          ></app-input>
          
          <app-input 
            label="Disabled" 
            [disabled]="true" 
            placeholder="Cannot type here"
          ></app-input>
        </div>
      </section>

      <section class="space-y-4">
        <h2 class="text-lg font-semibold border-b pb-2">Checkboxes</h2>
        <div class="flex flex-col gap-2">
          <app-checkbox 
            label="Accept Terms" 
            [checked]="checked"
            (checkedChange)="checked = $event"
          ></app-checkbox>
          <p class="text-xs text-slate-500">Checked: {{ checked }}</p>

          <app-checkbox label="Disabled Checked" [checked]="true" [disabled]="true"></app-checkbox>
          <app-checkbox label="Disabled Unchecked" [disabled]="true"></app-checkbox>
        </div>
      </section>

      <section class="space-y-4">
        <h2 class="text-lg font-semibold border-b pb-2">Checkbox Group</h2>
        <div class="max-w-md">
          <app-checkbox-group label="Interests" direction="vertical">
            <app-checkbox label="Coding"></app-checkbox>
            <app-checkbox label="Design"></app-checkbox>
            <app-checkbox label="Music"></app-checkbox>
          </app-checkbox-group>
        </div>
        <div class="max-w-md">
          <app-checkbox-group label="Notifications (Horizontal)" direction="horizontal">
            <app-checkbox label="Email"></app-checkbox>
            <app-checkbox label="SMS"></app-checkbox>
            <app-checkbox label="Push"></app-checkbox>
          </app-checkbox-group>
        </div>
      </section>

      <section class="space-y-4">
        <h2 class="text-lg font-semibold border-b pb-2">Card</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <app-card title="Interactive Card">
            <p class="mb-4">This card uses the generated styles and structure.</p>
            <app-button variant="outline" size="sm">Action</app-button>
          </app-card>
          <app-card title="Disabled Card" [disabled]="true">
            <p>This content is disabled.</p>
          </app-card>
        </div>
      </section>
    </div>
  `
})
export class AppComponent {
    inputValue = '';
    checked = false;
}
