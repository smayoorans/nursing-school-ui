import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <p *ngIf="kicker" class="mb-1 text-xs font-semibold uppercase tracking-wider text-brand-600">{{ kicker }}</p>
        <h1 class="text-2xl font-extrabold text-slate-900">{{ title }}</h1>
        <p *ngIf="subtitle" class="mt-1 text-sm text-slate-500">{{ subtitle }}</p>
      </div>
      <div class="flex items-center gap-2">
        <ng-content select="[actions]" />
      </div>
    </div>
  `
})
export class PageHeaderComponent {
  @Input({ required: true }) title!: string;
  @Input() subtitle = '';
  @Input() kicker = '';
}
