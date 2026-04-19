import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { FeeService } from '../../core/services/fee.service';
import { StudentService } from '../../core/services/student.service';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-fee-details-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ModalComponent, PageHeaderComponent, StatusBadgeComponent],
  template: `
    <app-page-header title="Fee Details" subtitle="Payment history, entry form, and printable receipt preview." />

    <section *ngIf="record" class="grid gap-4 lg:grid-cols-3">
      <article class="card p-5 lg:col-span-2">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-bold">{{ studentName }}</h3>
          <app-status-badge [value]="record.status" />
        </div>
        <p class="mt-2 text-sm text-slate-500">Semester {{ record.semester }} fee account</p>

        <div class="mt-4 grid gap-3 sm:grid-cols-3">
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Total fee</p><p class="font-bold">{{ currency(record.totalFee) }}</p></div>
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Paid</p><p class="font-bold">{{ currency(record.paidAmount) }}</p></div>
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Balance</p><p class="font-bold">{{ currency(record.totalFee - record.paidAmount) }}</p></div>
        </div>

        <h4 class="mt-6 text-sm font-bold">Payment history</h4>
        <div class="mt-2 space-y-2">
          <div *ngFor="let p of record.paymentHistory" class="rounded-xl border border-slate-200 p-3 text-sm">
            <p class="font-semibold">{{ currency(p.amount) }} · {{ p.method }}</p>
            <p class="text-xs text-slate-500">{{ p.paidOn }}</p>
          </div>
          <p *ngIf="!record.paymentHistory.length" class="text-sm text-slate-500">No payments yet.</p>
        </div>

        <button class="btn-primary mt-5" (click)="openPayment.set(true)">Record Payment</button>
      </article>

      <article class="card p-5">
        <h3 class="text-sm font-bold">Receipt Preview</h3>
        <div class="mt-3 rounded-xl border border-dashed border-slate-300 p-4 text-sm">
          <p class="font-bold">Nursing School Fee Receipt</p>
          <p class="mt-2">Student: {{ studentName }}</p>
          <p>Semester: {{ record.semester }}</p>
          <p>Outstanding: {{ currency(record.totalFee - record.paidAmount) }}</p>
          <hr class="my-3" />
          <p class="text-xs text-slate-500">Printable receipt component (UI-only)</p>
        </div>
      </article>
    </section>

    <app-modal [open]="openPayment()" title="Mock Payment Entry" (close)="openPayment.set(false)">
      <form [formGroup]="paymentForm" class="space-y-3" (ngSubmit)="submitPayment()">
        <div><label class="field-label">Amount</label><input type="number" class="field-input" formControlName="amount" /></div>
        <div><label class="field-label">Date</label><input type="date" class="field-input" formControlName="paidOn" /></div>
        <div><label class="field-label">Method</label><select class="field-input" formControlName="method"><option>Cash</option><option>Bank Transfer</option><option>Card</option></select></div>
        <div><label class="field-label">Note</label><input class="field-input" formControlName="note" /></div>
        <div class="flex justify-end gap-2"><button class="btn-secondary" type="button" (click)="openPayment.set(false)">Cancel</button><button class="btn-primary" type="submit">Save payment</button></div>
      </form>
    </app-modal>
  `
})
export class FeeDetailsPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  private readonly fees = inject(FeeService);
  private readonly students = inject(StudentService);
  private readonly toast = inject(ToastService);

  readonly openPayment = signal(false);
  readonly studentId = this.route.snapshot.paramMap.get('studentId') || '';
  readonly record = this.fees.getByStudentId(this.studentId);
  readonly studentName = (() => {
    const student = this.students.getById(this.studentId);
    return student ? `${student.firstName} ${student.lastName}` : this.studentId;
  })();

  readonly paymentForm = this.fb.nonNullable.group({
    amount: [10000, [Validators.required, Validators.min(1)]],
    paidOn: [new Date().toISOString().slice(0, 10), Validators.required],
    method: ['Cash' as const, Validators.required],
    note: ['']
  });

  submitPayment(): void {
    if (!this.record || this.paymentForm.invalid) {
      return;
    }

    this.fees.recordPayment(this.studentId, {
      id: `PAY-${Date.now()}`,
      ...this.paymentForm.getRawValue()
    });

    this.toast.push('success', 'Payment added');
    this.openPayment.set(false);
  }

  currency(value: number): string {
    return new Intl.NumberFormat('en-LK', { style: 'currency', currency: 'LKR', maximumFractionDigits: 0 }).format(value);
  }
}
