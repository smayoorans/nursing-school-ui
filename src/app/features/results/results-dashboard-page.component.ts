import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ResultService } from '../../core/services/result.service';
import { StudentService } from '../../core/services/student.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-results-dashboard-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, PageHeaderComponent, StatCardComponent, StatusBadgeComponent],
  template: `
    <app-page-header title="Exam Results" subtitle="Subject-wise performance and result entry.">
      <div actions><button class="btn-primary" (click)="showForm = !showForm">{{ showForm ? 'Hide form' : 'Add result' }}</button></div>
    </app-page-header>

    <section class="grid gap-4 sm:grid-cols-3">
      <app-stat-card label="Total records" [value]="results.results().length" trend="Current semester" />
      <app-stat-card label="Pass rate" [value]="results.passRate() + '%'" trend="Across all subjects" tone="good" />
      <app-stat-card label="Avg marks" [value]="averageMarks()" trend="Calculated" />
    </section>

    <section *ngIf="showForm" class="card mt-6 p-5">
      <h3 class="text-sm font-bold">Result entry</h3>
      <form [formGroup]="form" class="mt-3 grid gap-3 md:grid-cols-3" (ngSubmit)="submit()">
        <select class="field-input" formControlName="studentId"><option *ngFor="let s of students.students()" [value]="s.id">{{ s.firstName }} {{ s.lastName }}</option></select>
        <input class="field-input" formControlName="subject" placeholder="Subject" />
        <input class="field-input" type="number" formControlName="marks" placeholder="Marks" />
        <input class="field-input" formControlName="grade" placeholder="Grade" />
        <input class="field-input" type="number" formControlName="semester" placeholder="Semester" />
        <select class="field-input" formControlName="passed"><option [ngValue]="true">Pass</option><option [ngValue]="false">Fail</option></select>
        <div class="md:col-span-3 flex justify-end"><button class="btn-primary" type="submit">Save result</button></div>
      </form>
    </section>

    <section class="card mt-6 p-4 overflow-x-auto">
      <table class="min-w-full text-sm">
        <thead class="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">
          <tr>
            <th class="px-4 py-3">Student</th><th class="px-4 py-3">Subject</th><th class="px-4 py-3">Marks</th><th class="px-4 py-3">Grade</th><th class="px-4 py-3">Result</th><th class="px-4 py-3">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let item of results.results()" class="border-t border-slate-100">
            <td class="px-4 py-3">{{ studentName(item.studentId) }}</td>
            <td class="px-4 py-3">{{ item.subject }}</td>
            <td class="px-4 py-3">{{ item.marks }}</td>
            <td class="px-4 py-3">{{ item.grade }}</td>
            <td class="px-4 py-3"><app-status-badge [value]="item.passed ? 'Pass' : 'Fail'" /></td>
            <td class="px-4 py-3"><a [routerLink]="['/results', item.studentId]" class="text-brand-700 hover:underline">View student</a></td>
          </tr>
        </tbody>
      </table>
    </section>
  `
})
export class ResultsDashboardPageComponent {
  readonly results = inject(ResultService);
  readonly students = inject(StudentService);
  readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  showForm = false;

  readonly form = this.fb.group({
    studentId: [this.students.students()[0]?.id || '', Validators.required],
    subject: ['', Validators.required],
    marks: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
    grade: ['C', Validators.required],
    semester: [1, [Validators.required, Validators.min(1)]],
    passed: [true, Validators.required]
  });

  readonly averageMarks = computed(() => {
    const list = this.results.results();
    if (!list.length) {
      return 0;
    }
    return Math.round(list.reduce((sum, item) => sum + item.marks, 0) / list.length);
  });

  studentName(id: string): string {
    const found = this.students.getById(id);
    return found ? `${found.firstName} ${found.lastName}` : id;
  }

  submit(): void {
    if (this.form.invalid) {
      return;
    }

    this.results.add({
      id: `RES-${Date.now()}`,
      examId: 'MANUAL',
      rank: undefined,
      ...(this.form.getRawValue() as any)
    });

    this.toast.push('success', 'Result saved');
    this.form.patchValue({ marks: 0, subject: '', grade: 'C' });
  }
}
