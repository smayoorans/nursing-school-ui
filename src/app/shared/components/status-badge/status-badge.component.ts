import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `
    <span class="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold" [class]="badgeClass">
      {{ value }}
    </span>
  `
})
export class StatusBadgeComponent {
  @Input({ required: true }) value!: string;

  get badgeClass(): string {
    const current = this.value.toLowerCase();
    if (['active', 'paid', 'pass', 'published', 'live'].some((word) => current.includes(word))) {
      return 'bg-emerald-50 text-emerald-700';
    }
    if (['pending', 'partially', 'draft', 'scheduled', 'leave'].some((word) => current.includes(word))) {
      return 'bg-amber-50 text-amber-700';
    }
    if (['overdue', 'fail', 'inactive', 'suspended'].some((word) => current.includes(word))) {
      return 'bg-rose-50 text-rose-700';
    }
    return 'bg-slate-100 text-slate-700';
  }
}
