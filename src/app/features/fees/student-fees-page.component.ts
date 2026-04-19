import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { FeeService } from '../../core/services/fee.service';
import { StudentService } from '../../core/services/student.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-student-fees-page',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeaderComponent, StatusBadgeComponent],
  template: `
    <app-page-header title="My Fees" subtitle="View your semester fee summary and payment history." kicker="Student Finance" />

    <section class="grid gap-4 lg:grid-cols-3" *ngIf="feeRecord() as fee; else noFee">
      <article class="card p-5 lg:col-span-2">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-bold">{{ studentName() }}</h3>
          <app-status-badge [value]="fee.status" />
        </div>

        <div class="mt-4 grid gap-3 sm:grid-cols-3">
          <div class="rounded-xl bg-slate-50 p-3">
            <p class="text-xs text-slate-500">Semester</p>
            <p class="font-bold">{{ fee.semester }}</p>
          </div>
          <div class="rounded-xl bg-slate-50 p-3">
            <p class="text-xs text-slate-500">Total Fee</p>
            <p class="font-bold">{{ currency(fee.totalFee) }}</p>
          </div>
          <div class="rounded-xl bg-slate-50 p-3">
            <p class="text-xs text-slate-500">Paid Amount</p>
            <p class="font-bold">{{ currency(fee.paidAmount) }}</p>
          </div>
        </div>

        <div class="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
          Outstanding Balance: <strong>{{ currency(fee.totalFee - fee.paidAmount) }}</strong>
        </div>

        <h4 class="mt-6 text-sm font-bold">Payment History</h4>
        <div class="mt-2 space-y-2">
          <div *ngFor="let p of fee.paymentHistory" class="rounded-xl border border-slate-200 p-3 text-sm">
            <p class="font-semibold">{{ currency(p.amount) }} · {{ p.method }}</p>
            <p class="text-xs text-slate-500">{{ p.paidOn }}</p>
          </div>
          <p *ngIf="!fee.paymentHistory.length" class="text-sm text-slate-500">No payments recorded yet.</p>
        </div>
      </article>

      <article class="card p-5">
        <h3 class="text-sm font-bold">Need Help?</h3>
        <p class="mt-2 text-sm text-slate-600">Contact finance office for installment or due date support.</p>
        <a routerLink="/profile" class="mt-4 inline-block text-sm font-semibold text-brand-700 hover:underline">Update contact details</a>
      </article>
    </section>

    <ng-template #noFee>
      <section class="card p-8 text-center">
        <h3 class="text-lg font-bold text-slate-900">No Fee Record Found</h3>
        <p class="mt-2 text-sm text-slate-500">Your semester fee record is not available yet. Please contact administration.</p>
      </section>
    </ng-template>
  `
})
export class StudentFeesPageComponent {
  private readonly auth = inject(AuthService);
  private readonly students = inject(StudentService);
  private readonly fees = inject(FeeService);

  readonly studentId = computed(() => this.auth.user()?.id || '');
  readonly feeRecord = computed(() => {
    const id = this.studentId();
    return id ? this.fees.getByStudentId(id) : undefined;
  });
  readonly studentName = computed(() => {
    const id = this.studentId();
    const student = id ? this.students.getById(id) : undefined;
    return student ? `${student.firstName} ${student.lastName}` : 'Student';
  });

  currency(value: number): string {
    return new Intl.NumberFormat('en-LK', { style: 'currency', currency: 'LKR', maximumFractionDigits: 0 }).format(value);
  }
}
