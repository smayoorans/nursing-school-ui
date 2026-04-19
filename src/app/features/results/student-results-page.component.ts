import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ResultService } from '../../core/services/result.service';
import { StudentService } from '../../core/services/student.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-student-results-page',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent, StatusBadgeComponent],
  template: `
    <app-page-header title="Student Results" [subtitle]="studentName" />

    <section class="card p-4 overflow-x-auto">
      <table class="min-w-full text-sm">
        <thead class="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">
          <tr><th class="px-4 py-3">Subject</th><th class="px-4 py-3">Marks</th><th class="px-4 py-3">Grade</th><th class="px-4 py-3">Semester</th><th class="px-4 py-3">Status</th></tr>
        </thead>
        <tbody>
          <tr *ngFor="let item of rows()" class="border-t border-slate-100">
            <td class="px-4 py-3">{{ item.subject }}</td>
            <td class="px-4 py-3">{{ item.marks }}</td>
            <td class="px-4 py-3">{{ item.grade }}</td>
            <td class="px-4 py-3">{{ item.semester }}</td>
            <td class="px-4 py-3"><app-status-badge [value]="item.passed ? 'Pass' : 'Fail'" /></td>
          </tr>
        </tbody>
      </table>
    </section>
  `
})
export class StudentResultsPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly results = inject(ResultService);
  private readonly students = inject(StudentService);

  readonly studentId = this.route.snapshot.paramMap.get('studentId') || '';
  readonly rows = computed(() => this.results.byStudent(this.studentId));
  readonly studentName = (() => {
    const student = this.students.getById(this.studentId);
    return student ? `${student.firstName} ${student.lastName}` : this.studentId;
  })();
}
