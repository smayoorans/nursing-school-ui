import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ExamService } from '../../core/services/exam.service';
import { FeeService } from '../../core/services/fee.service';
import { MaterialService } from '../../core/services/material.service';
import { ResultService } from '../../core/services/result.service';
import { StudentService } from '../../core/services/student.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-student-portal-page',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeaderComponent, StatCardComponent, StatusBadgeComponent],
  template: `
    <app-page-header title="Student Portal" [subtitle]="'Welcome back, ' + studentName()" kicker="My Learning" />

    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <app-stat-card label="My Semester" [value]="student()?.semester || '-'" trend="Current" />
      <app-stat-card label="Available Materials" [value]="materialsForMe().length" trend="Updated" tone="good" />
      <app-stat-card label="Upcoming Exams" [value]="exams.exams().length" trend="Plan ahead" tone="warn" />
      <app-stat-card label="Average Marks" [value]="avgMarks()" trend="Latest results" />
    </section>

    <section class="mt-6 grid gap-4 lg:grid-cols-3">
      <article class="card p-5 lg:col-span-2">
        <h3 class="text-sm font-bold text-slate-900">My Study Materials</h3>
        <div class="mt-3 space-y-2">
          <div *ngFor="let item of materialsForMe()" class="rounded-xl border border-slate-200 p-3">
            <p class="text-sm font-semibold">{{ item.title }}</p>
            <p class="text-xs text-slate-500">{{ item.subject }} · Semester {{ item.semester }}</p>
            <a [href]="item.resourceLink" class="mt-1 inline-block text-xs text-brand-700 hover:underline">Open resource</a>
          </div>
          <p *ngIf="!materialsForMe().length" class="text-sm text-slate-500">No materials assigned yet.</p>
        </div>
      </article>

      <article class="card p-5">
        <h3 class="text-sm font-bold text-slate-900">Fee Status</h3>
        <div *ngIf="myFee() as fee" class="mt-3 space-y-2 text-sm">
          <p>Total: <strong>{{ currency(fee.totalFee) }}</strong></p>
          <p>Paid: <strong>{{ currency(fee.paidAmount) }}</strong></p>
          <p>Balance: <strong>{{ currency(fee.totalFee - fee.paidAmount) }}</strong></p>
          <app-status-badge [value]="fee.status" />
          <a [routerLink]="['/fees', fee.studentId]" class="mt-2 inline-block text-xs text-brand-700 hover:underline">View fee details</a>
        </div>
      </article>
    </section>

    <section class="mt-6 card p-5">
      <h3 class="text-sm font-bold text-slate-900">My Results</h3>
      <div class="mt-3 overflow-x-auto">
        <table class="min-w-full text-sm">
          <thead class="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th class="px-3 py-2">Subject</th>
              <th class="px-3 py-2">Marks</th>
              <th class="px-3 py-2">Grade</th>
              <th class="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let row of myResults()" class="border-t border-slate-100">
              <td class="px-3 py-2">{{ row.subject }}</td>
              <td class="px-3 py-2">{{ row.marks }}</td>
              <td class="px-3 py-2">{{ row.grade }}</td>
              <td class="px-3 py-2"><app-status-badge [value]="row.passed ? 'Pass' : 'Fail'" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `
})
export class StudentPortalPageComponent {
  private readonly auth = inject(AuthService);
  private readonly students = inject(StudentService);
  readonly materials = inject(MaterialService);
  readonly exams = inject(ExamService);
  readonly results = inject(ResultService);
  readonly fees = inject(FeeService);

  readonly student = computed(() => {
    const id = this.auth.user()?.id;
    return id ? this.students.getById(id) : undefined;
  });

  readonly studentName = computed(() => this.student() ? `${this.student()!.firstName} ${this.student()!.lastName}` : 'Student');

  readonly materialsForMe = computed(() => {
    const sem = this.student()?.semester;
    return sem ? this.materials.materials().filter((m) => m.semester === sem) : [];
  });

  readonly myResults = computed(() => {
    const id = this.student()?.id;
    return id ? this.results.byStudent(id) : [];
  });

  readonly myFee = computed(() => {
    const id = this.student()?.id;
    return id ? this.fees.getByStudentId(id) : undefined;
  });

  readonly avgMarks = computed(() => {
    const rows = this.myResults();
    if (!rows.length) {
      return '-';
    }
    return Math.round(rows.reduce((sum, row) => sum + row.marks, 0) / rows.length);
  });

  currency(value: number): string {
    return new Intl.NumberFormat('en-LK', { style: 'currency', currency: 'LKR', maximumFractionDigits: 0 }).format(value);
  }
}
