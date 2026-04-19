import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-3" *ngIf="show">
      <div *ngFor="let i of [1, 2, 3]" class="h-16 animate-pulse rounded-2xl bg-slate-200"></div>
    </div>
  `
})
export class LoadingSkeletonComponent {
  @Input() show = false;
}
