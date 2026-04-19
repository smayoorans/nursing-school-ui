import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ModalComponent } from '../modal/modal.component';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [ModalComponent],
  template: `
    <app-modal [open]="open" [title]="title" (close)="cancel.emit()">
      <p class="text-sm text-slate-600">{{ message }}</p>
      <div class="mt-6 flex justify-end gap-2">
        <button class="btn-secondary" (click)="cancel.emit()">Cancel</button>
        <button class="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700" (click)="confirm.emit()">
          Confirm
        </button>
      </div>
    </app-modal>
  `
})
export class ConfirmDialogComponent {
  @Input() open = false;
  @Input() title = 'Confirm action';
  @Input() message = 'Are you sure?';
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
}
