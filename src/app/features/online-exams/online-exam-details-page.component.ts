import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ExamService } from '../../core/services/exam.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-online-exam-details-page',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent, StatusBadgeComponent],
  template: `
    <app-page-header title="Exam Details" subtitle="Exam instructions and question builder preview." />

    <section *ngIf="exam" class="card p-5">
      <div class="flex items-center justify-between">
        <h2 class="text-lg font-bold">{{ exam.title }}</h2>
        <app-status-badge [value]="exam.status" />
      </div>
      <p class="mt-2 text-sm text-slate-500">{{ exam.subject }} · Semester {{ exam.semester }} · {{ exam.durationMinutes }} mins</p>
      <div class="mt-4 rounded-xl bg-slate-50 p-3 text-sm">{{ exam.instructions }}</div>

      <h3 class="mt-5 text-sm font-bold">Question sections</h3>
      <div class="mt-2 space-y-2">
        <div *ngFor="let q of exam.questions; index as i" class="rounded-xl border border-slate-200 p-3 text-sm">
          <p class="font-semibold">Q{{ i + 1 }} · {{ q.type }} · {{ q.marks }} marks</p>
          <p class="mt-1">{{ q.prompt }}</p>
          <ul *ngIf="q.options?.length" class="mt-2 list-disc pl-5 text-xs text-slate-500"><li *ngFor="let o of q.options">{{ o }}</li></ul>
        </div>
      </div>
    </section>
  `
})
export class OnlineExamDetailsPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(ExamService);

  readonly exam = this.store.getExamById(this.route.snapshot.paramMap.get('id') || '');
}
