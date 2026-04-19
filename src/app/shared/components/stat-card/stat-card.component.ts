import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="card p-5">
      <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">{{ label }}</p>
      <div class="mt-2 flex items-end justify-between gap-3">
        <h3 class="text-3xl font-extrabold text-slate-900">{{ value }}</h3>
        <span class="rounded-full px-2.5 py-1 text-xs font-semibold" [class]="toneClass">{{ trend }}</span>
      </div>
      <p *ngIf="hint" class="mt-2 text-xs text-slate-500">{{ hint }}</p>
    </article>
  `
})
export class StatCardComponent {
  @Input({ required: true }) label!: string;
  @Input({ required: true }) value!: string | number;
  @Input() trend = 'Stable';
  @Input() hint = '';
  @Input() tone: 'good' | 'warn' | 'neutral' = 'neutral';

  get toneClass(): string {
    if (this.tone === 'good') {
      return 'bg-emerald-50 text-emerald-700';
    }

    if (this.tone === 'warn') {
      return 'bg-amber-50 text-amber-700';
    }

    return 'bg-slate-100 text-slate-700';
  }
}
