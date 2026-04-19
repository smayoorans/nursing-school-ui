import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExamService } from '../../core/services/exam.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-online-exam-list-page',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeaderComponent, StatusBadgeComponent],
  template: `
    <app-page-header title="Online Exams" subtitle="Create, publish, and review online assessments.">
      <div actions><a routerLink="/online-exams/new" class="btn-primary">Create Exam</a></div>
    </app-page-header>

    <section class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <article *ngFor="let exam of exams.exams()" class="card p-5">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-bold">{{ exam.title }}</h3>
          <app-status-badge [value]="exam.status" />
        </div>
        <p class="mt-2 text-sm text-slate-500">{{ exam.subject }} · Semester {{ exam.semester }}</p>
        <p class="mt-1 text-xs text-slate-500">Duration: {{ exam.durationMinutes }} mins</p>
        <div class="mt-4 flex gap-2 text-xs">
          <a [routerLink]="['/online-exams', exam.id]" class="rounded-lg border border-slate-300 px-2 py-1 hover:bg-slate-50">Details</a>
          <a [routerLink]="['/online-exams', exam.id, 'take']" class="rounded-lg border border-brand-300 px-2 py-1 text-brand-700 hover:bg-brand-50">Take exam</a>
        </div>
      </article>
    </section>

    <section class="card mt-6 p-5">
      <h3 class="text-sm font-bold">Submission review queue</h3>
      <div class="mt-3 space-y-2">
        <div *ngFor="let item of reviewQueue()" class="rounded-xl border border-slate-200 p-3 text-sm">
          <p class="font-semibold">{{ item.student }}</p>
          <p class="text-xs text-slate-500">{{ item.exam }} · Submitted {{ item.submittedAt }}</p>
        </div>
      </div>
    </section>
  `
})
export class OnlineExamListPageComponent {
  readonly exams = inject(ExamService);
  readonly reviewQueue = computed(() => [
    { student: 'Amina Perera', exam: 'Adult Care Midterm', submittedAt: '2026-04-18 11:30' },
    { student: 'Kavindu Fernando', exam: 'Maternal Health Quiz', submittedAt: '2026-04-18 12:05' }
  ]);
}
