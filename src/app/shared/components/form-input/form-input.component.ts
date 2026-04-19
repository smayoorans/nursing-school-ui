import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-form-input',
  standalone: true,
  template: `
    <div>
      <label class="field-label">{{ label }}</label>
      <input class="field-input" [type]="type" [placeholder]="placeholder" [value]="value" readonly />
    </div>
  `
})
export class FormInputComponent {
  @Input() label = '';
  @Input() value = '';
  @Input() type = 'text';
  @Input() placeholder = '';
}
