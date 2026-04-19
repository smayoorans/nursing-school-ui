import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pointer-events-none fixed right-4 top-4 z-[60] space-y-2">
      <div
        *ngFor="let item of toast.messages()"
        class="pointer-events-auto rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-soft"
        [class.bg-emerald-600]="item.type === 'success'"
        [class.bg-rose-600]="item.type === 'error'"
      >
        {{ item.text }}
      </div>
    </div>
  `
})
export class ToastComponent {
  readonly toast = inject(ToastService);
}
