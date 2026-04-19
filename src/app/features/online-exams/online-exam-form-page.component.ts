import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ExamService } from '../../core/services/exam.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-online-exam-form-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PageHeaderComponent],
  template: `
    <app-page-header title="Create Online Exam" subtitle="Exam builder supports MCQ, True/False, and short answer." />

    <form [formGroup]="form" class="card p-5" (ngSubmit)="submit()">
      <div class="grid gap-3 md:grid-cols-3">
        <input class="field-input" formControlName="title" placeholder="Exam title" />
        <input class="field-input" formControlName="subject" placeholder="Subject" />
        <input class="field-input" type="number" formControlName="semester" placeholder="Semester" />
        <input class="field-input" type="number" formControlName="durationMinutes" placeholder="Duration (mins)" />
        <input class="field-input" type="datetime-local" formControlName="startDate" />
        <input class="field-input" type="datetime-local" formControlName="endDate" />
      </div>

      <textarea class="field-input mt-3" rows="3" formControlName="instructions" placeholder="Exam instructions"></textarea>

      <div class="mt-5">
        <div class="mb-3 flex items-center justify-between">
          <h3 class="text-sm font-bold">Question sections</h3>
          <button type="button" class="btn-secondary" (click)="addQuestion()">Add question</button>
        </div>

        <div formArrayName="questions" class="space-y-3">
          <div *ngFor="let q of questions.controls; index as i" [formGroupName]="i" class="rounded-xl border border-slate-200 p-3">
            <div class="grid gap-2 md:grid-cols-4">
              <select class="field-input" formControlName="type"><option>MCQ</option><option>TrueFalse</option><option>ShortAnswer</option></select>
              <input class="field-input md:col-span-2" formControlName="prompt" placeholder="Question prompt" />
              <input class="field-input" type="number" formControlName="marks" placeholder="Marks" />
            </div>
            <input class="field-input mt-2" formControlName="optionsText" placeholder="Options (comma separated for MCQ)" />
          </div>
        </div>
      </div>

      <div class="mt-5 flex justify-end"><button class="btn-primary" type="submit">Save exam</button></div>
    </form>
  `
})
export class OnlineExamFormPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly exams = inject(ExamService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    subject: ['', Validators.required],
    semester: [1, Validators.required],
    durationMinutes: [60, Validators.required],
    startDate: [new Date().toISOString().slice(0, 16), Validators.required],
    endDate: [new Date(Date.now() + 3600_000).toISOString().slice(0, 16), Validators.required],
    instructions: ['Answer all mandatory questions.', Validators.required],
    questions: this.fb.array([
      this.fb.group({
        type: ['MCQ', Validators.required],
        prompt: ['', Validators.required],
        marks: [2, Validators.required],
        optionsText: ['Option A, Option B, Option C, Option D']
      })
    ])
  });

  get questions(): FormArray {
    return this.form.controls.questions;
  }

  addQuestion(): void {
    this.questions.push(
      this.fb.group({
        type: ['ShortAnswer', Validators.required],
        prompt: ['', Validators.required],
        marks: [3, Validators.required],
        optionsText: ['']
      })
    );
  }

  submit(): void {
    if (this.form.invalid) {
      return;
    }

    const value = this.form.getRawValue();
    this.exams.createExam({
      id: `EX-${Date.now()}`,
      title: value.title,
      subject: value.subject,
      semester: Number(value.semester),
      durationMinutes: Number(value.durationMinutes),
      startDate: value.startDate,
      endDate: value.endDate,
      createdBy: 'Current Teacher',
      instructions: value.instructions,
      status: 'Draft',
      questions: value.questions.map((q, index) => ({
        id: `Q-${index + 1}`,
        type: q.type as any,
        prompt: q.prompt || '',
        marks: Number(q.marks),
        options: q.optionsText ? q.optionsText.split(',').map((o) => o.trim()) : undefined
      }))
    });

    this.toast.push('success', 'Exam created');
    this.router.navigate(['/online-exams']);
  }
}
