import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="open" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" (click)="close.emit()">
      <div class="card w-full max-w-2xl p-6" (click)="$event.stopPropagation()">
        <div class="mb-4 flex items-center justify-between">
          <h2 class="text-lg font-bold text-slate-900">{{ title }}</h2>
          <button class="text-slate-400 hover:text-slate-600" (click)="close.emit()">✕</button>
        </div>
        <ng-content />
      </div>
    </div>
  `
})
export class ModalComponent {
  @Input() open = false;
  @Input() title = 'Dialog';
  @Output() close = new EventEmitter<void>();
}
