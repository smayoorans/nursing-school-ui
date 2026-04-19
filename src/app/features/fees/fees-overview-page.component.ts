import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FeeService } from '../../core/services/fee.service';
import { StudentService } from '../../core/services/student.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-fees-overview-page',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeaderComponent, StatCardComponent, StatusBadgeComponent],
  template: `
    <app-page-header title="Semester Fees" subtitle="Track dues, payment history, and receipts." />

    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <app-stat-card label="Total receivable" [value]="currency(totalReceivable())" trend="Semester target" />
      <app-stat-card label="Collected" [value]="currency(totalCollected())" trend="Updated today" tone="good" />
      <app-stat-card label="Pending" [value]="currency(fee.pendingAmount())" trend="Needs follow-up" tone="warn" />
      <app-stat-card label="Overdue records" [value]="overdueCount()" trend="Action required" tone="warn" />
    </section>

    <section class="card mt-6 p-4 overflow-x-auto">
      <table class="min-w-full text-sm">
        <thead class="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">
          <tr>
            <th class="px-4 py-3">Student</th>
            <th class="px-4 py-3">Semester</th>
            <th class="px-4 py-3">Total</th>
            <th class="px-4 py-3">Paid</th>
            <th class="px-4 py-3">Due Date</th>
            <th class="px-4 py-3">Status</th>
            <th class="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let row of fee.fees()" class="border-t border-slate-100">
            <td class="px-4 py-3 font-semibold">{{ studentName(row.studentId) }}</td>
            <td class="px-4 py-3">{{ row.semester }}</td>
            <td class="px-4 py-3">{{ currency(row.totalFee) }}</td>
            <td class="px-4 py-3">{{ currency(row.paidAmount) }}</td>
            <td class="px-4 py-3">{{ row.dueDate }}</td>
            <td class="px-4 py-3"><app-status-badge [value]="row.status" /></td>
            <td class="px-4 py-3"><a [routerLink]="['/fees', row.studentId]" class="text-brand-700 hover:underline">View details</a></td>
          </tr>
        </tbody>
      </table>
    </section>
  `
})
export class FeesOverviewPageComponent {
  readonly fee = inject(FeeService);
  readonly students = inject(StudentService);

  readonly totalReceivable = computed(() => this.fee.fees().reduce((acc, row) => acc + row.totalFee, 0));
  readonly totalCollected = computed(() => this.fee.fees().reduce((acc, row) => acc + row.paidAmount, 0));
  readonly overdueCount = computed(() => this.fee.fees().filter((row) => row.status === 'Overdue').length);

  studentName(studentId: string): string {
    const found = this.students.getById(studentId);
    return found ? `${found.firstName} ${found.lastName}` : studentId;
  }

  currency(value: number): string {
    return new Intl.NumberFormat('en-LK', { style: 'currency', currency: 'LKR', maximumFractionDigits: 0 }).format(value);
  }
}
