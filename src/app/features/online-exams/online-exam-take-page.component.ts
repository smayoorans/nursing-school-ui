import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ExamService } from '../../core/services/exam.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-online-exam-take-page',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent],
  template: `
    <app-page-header title="Take Exam" subtitle="Student view with timer and question navigation." />

    <section *ngIf="exam && !submitted()" class="grid gap-4 lg:grid-cols-4">
      <aside class="card p-4">
        <p class="text-xs uppercase tracking-wider text-slate-500">Countdown</p>
        <p class="mt-1 text-2xl font-extrabold text-rose-600">{{ timeLeft() }}</p>
        <p class="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Questions</p>
        <div class="mt-2 grid grid-cols-5 gap-2">
          <button *ngFor="let q of exam.questions; index as i" class="rounded-lg border border-slate-300 px-2 py-1 text-xs hover:bg-slate-50" (click)="selectedIndex.set(i)">{{ i + 1 }}</button>
        </div>
      </aside>

      <article class="card p-5 lg:col-span-3">
        <h3 class="text-sm font-bold">Instructions</h3>
        <p class="mt-2 text-sm text-slate-600">{{ exam.instructions }}</p>

        <div class="mt-5 rounded-xl border border-slate-200 p-4" *ngIf="currentQuestion() as q">
          <p class="text-xs text-slate-500">Question {{ selectedIndex() + 1 }} of {{ exam.questions.length }}</p>
          <p class="mt-2 font-semibold">{{ q.prompt }}</p>
          <div class="mt-3 space-y-2" *ngIf="q.options?.length">
            <label *ngFor="let option of q.options" class="flex items-center gap-2 text-sm"><input type="radio" name="q{{ q.id }}" /> {{ option }}</label>
          </div>
          <textarea *ngIf="!q.options?.length" class="field-input mt-3" rows="4" placeholder="Write your answer"></textarea>
        </div>

        <div class="mt-5 flex justify-between">
          <button class="btn-secondary" (click)="prev()">Previous</button>
          <button class="btn-primary" (click)="nextOrSubmit()">{{ selectedIndex() === exam.questions.length - 1 ? 'Submit exam' : 'Next' }}</button>
        </div>
      </article>
    </section>

    <section *ngIf="submitted()" class="card mx-auto max-w-xl p-10 text-center">
      <h3 class="text-2xl font-extrabold text-brand-700">Submission Successful</h3>
      <p class="mt-2 text-sm text-slate-500">Your responses are recorded in this prototype flow. Teacher review is now pending.</p>
    </section>
  `
})
export class OnlineExamTakePageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(ExamService);

  readonly exam = this.store.getExamById(this.route.snapshot.paramMap.get('id') || '');
  readonly selectedIndex = signal(0);
  readonly submitted = signal(false);

  readonly timeLeft = signal('42:18');

  currentQuestion() {
    return this.exam?.questions[this.selectedIndex()];
  }

  prev(): void {
    this.selectedIndex.update((v) => Math.max(v - 1, 0));
  }

  nextOrSubmit(): void {
    if (!this.exam) {
      return;
    }

    if (this.selectedIndex() >= this.exam.questions.length - 1) {
      this.submitted.set(true);
      return;
    }

    this.selectedIndex.update((v) => v + 1);
  }
}
