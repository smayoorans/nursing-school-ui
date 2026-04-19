import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ExamService } from '../../core/services/exam.service';
import { MaterialService } from '../../core/services/material.service';
import { ResultService } from '../../core/services/result.service';
import { StudentService } from '../../core/services/student.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';

@Component({
  selector: 'app-teacher-portal-page',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeaderComponent, StatCardComponent],
  template: `
    <app-page-header
      title="Teacher Portal"
      [subtitle]="'Welcome, ' + (auth.user()?.name || 'Teacher') + '. Manage teaching activities and assessments.'"
      kicker="Teaching Workspace"
    />

    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <app-stat-card label="Students" [value]="students.students().length" trend="Active learners" />
      <app-stat-card label="Exam Banks" [value]="exams.exams().length" trend="Create and publish" tone="good" />
      <app-stat-card label="Results Entries" [value]="results.results().length" trend="Grading activity" />
      <app-stat-card label="Study Materials" [value]="materials.materials().length" trend="Latest uploads" tone="good" />
    </section>

    <section class="mt-6 grid gap-4 lg:grid-cols-3">
      <article class="card p-5">
        <h3 class="text-sm font-bold">Quick Actions</h3>
        <div class="mt-4 space-y-2 text-sm">
          <a routerLink="/online-exams/new" class="block rounded-xl border border-slate-200 px-3 py-2 hover:bg-slate-50">Create Online Exam</a>
          <a routerLink="/results" class="block rounded-xl border border-slate-200 px-3 py-2 hover:bg-slate-50">Enter / Review Results</a>
          <a routerLink="/materials/new" class="block rounded-xl border border-slate-200 px-3 py-2 hover:bg-slate-50">Upload Study Material</a>
          <a routerLink="/students" class="block rounded-xl border border-slate-200 px-3 py-2 hover:bg-slate-50">View Students</a>
        </div>
      </article>

      <article class="card p-5 lg:col-span-2">
        <h3 class="text-sm font-bold">Upcoming Teaching Timeline</h3>
        <div class="mt-4 space-y-3">
          <div *ngFor="let item of timeline()" class="rounded-xl border border-slate-200 p-3 text-sm">
            <p class="font-semibold text-slate-800">{{ item.title }}</p>
            <p class="mt-1 text-xs text-slate-500">{{ item.time }}</p>
          </div>
        </div>
      </article>
    </section>
  `
})
export class TeacherPortalPageComponent {
  readonly auth = inject(AuthService);
  readonly students = inject(StudentService);
  readonly exams = inject(ExamService);
  readonly results = inject(ResultService);
  readonly materials = inject(MaterialService);

  readonly timeline = computed(() => [
    { title: 'Publish Maternal Health quiz by 4:00 PM', time: 'Today' },
    { title: 'Review Adult Nursing submissions', time: 'Tomorrow · 10:00 AM' },
    { title: 'Upload next week clinical handouts', time: 'Apr 23, 2026' },
    { title: 'Finalize Semester 4 result sheet', time: 'Apr 25, 2026' }
  ]);
}
