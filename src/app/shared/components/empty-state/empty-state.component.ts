import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div class="card p-10 text-center">
      <h3 class="text-lg font-bold text-slate-900">{{ title }}</h3>
      <p class="mx-auto mt-2 max-w-md text-sm text-slate-500">{{ message }}</p>
    </div>
  `
})
export class EmptyStateComponent {
  @Input() title = 'No records yet';
  @Input() message = 'When data becomes available, it will appear here.';
}
