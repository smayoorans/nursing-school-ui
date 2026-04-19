import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-form-select',
  standalone: true,
  template: `
    <div>
      <label class="field-label">{{ label }}</label>
      <select class="field-input" disabled>
        <option>{{ value }}</option>
      </select>
    </div>
  `
})
export class FormSelectComponent {
  @Input() label = '';
  @Input() value = '';
}
