import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MaterialService } from '../../core/services/material.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-material-form-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PageHeaderComponent],
  template: `
    <app-page-header
      title="Upload Study Material"
      subtitle="Create a material in a few guided steps with file/link validation and preview."
    />

    <div class="grid gap-5 xl:grid-cols-3">
      <form [formGroup]="form" class="card space-y-6 p-6 xl:col-span-2" (ngSubmit)="submit()">
        <section>
          <p class="text-xs font-bold uppercase tracking-wider text-brand-600">Step 1</p>
          <h2 class="mt-1 text-lg font-bold text-slate-900">Choose Upload Type</h2>
          <div class="mt-4 grid gap-3 md:grid-cols-2">
            <button
              *ngFor="let mode of uploadModes"
              type="button"
              class="rounded-xl border p-4 text-left transition hover:border-brand-300 hover:bg-brand-50/40"
              [class.border-brand-500]="form.controls.uploadMode.value === mode.value"
              [class.bg-brand-50]="form.controls.uploadMode.value === mode.value"
              [class.border-slate-200]="form.controls.uploadMode.value !== mode.value"
              (click)="selectMode(mode.value)"
            >
              <p class="text-sm font-bold text-slate-900">{{ mode.label }}</p>
              <p class="mt-1 text-xs text-slate-500">{{ mode.help }}</p>
            </button>
          </div>
        </section>

        <section>
          <p class="text-xs font-bold uppercase tracking-wider text-brand-600">Step 2</p>
          <h2 class="mt-1 text-lg font-bold text-slate-900">Material Metadata</h2>
          <div class="mt-4 grid gap-4 md:grid-cols-2">
            <div class="md:col-span-2">
              <label class="field-label">Title</label>
              <input class="field-input" formControlName="title" placeholder="e.g., Infection Control Essentials" />
              <p class="mt-1 text-xs text-rose-600" *ngIf="isInvalid('title')">Title is required.</p>
            </div>

            <div class="md:col-span-2">
              <label class="field-label">Description</label>
              <textarea class="field-input" rows="3" formControlName="description" placeholder="Short summary for students"></textarea>
              <p class="mt-1 text-xs text-rose-600" *ngIf="isInvalid('description')">Description is required.</p>
            </div>

            <div>
              <label class="field-label">Subject</label>
              <input class="field-input" formControlName="subject" placeholder="e.g., Clinical Practice" />
              <p class="mt-1 text-xs text-rose-600" *ngIf="isInvalid('subject')">Subject is required.</p>
            </div>

            <div>
              <label class="field-label">Semester</label>
              <select class="field-input" formControlName="semester">
                <option *ngFor="let sem of semesters" [value]="sem">Semester {{ sem }}</option>
              </select>
            </div>

            <div>
              <label class="field-label">Uploaded By</label>
              <input class="field-input" formControlName="uploadedBy" />
            </div>
          </div>
        </section>

        <section>
          <p class="text-xs font-bold uppercase tracking-wider text-brand-600">Step 3</p>
          <h2 class="mt-1 text-lg font-bold text-slate-900">Attach Content</h2>

          <div class="mt-4" *ngIf="isFileMode(); else linkMode">
            <label class="field-label">Select file</label>
            <div class="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4">
              <input class="field-input bg-white" type="file" [accept]="acceptedTypes()" (change)="onFileSelected($event)" />
              <p class="mt-2 text-xs text-slate-500">{{ fileHint() }}</p>
              <p class="mt-2 rounded-lg bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700" *ngIf="selectedFileName">
                Selected: {{ selectedFileName }}
              </p>
              <p class="mt-1 text-xs text-rose-600" *ngIf="submitted && !selectedFile">A file is required for this mode.</p>
            </div>
          </div>

          <ng-template #linkMode>
            <label class="field-label">{{ isVideoLinkMode() ? 'Video URL' : 'Resource URL' }}</label>
            <input
              class="field-input"
              formControlName="resourceLink"
              [placeholder]="isVideoLinkMode() ? 'https://youtube.com/watch?v=...' : 'https://example.com/resource'"
            />
            <p class="mt-1 text-xs text-slate-500">Use full URL including https://</p>
            <p class="mt-1 text-xs text-rose-600" *ngIf="isInvalid('resourceLink')">A valid URL is required for this mode.</p>
          </ng-template>
        </section>

        <div class="flex flex-wrap justify-end gap-2 border-t border-slate-200 pt-4">
          <button class="btn-secondary" type="button" (click)="resetForm()">Reset</button>
          <button class="btn-primary" type="submit">Save Material</button>
        </div>
      </form>

      <aside class="card h-fit p-5">
        <p class="text-xs font-bold uppercase tracking-wider text-brand-600">Live Preview</p>
        <h3 class="mt-1 text-lg font-bold text-slate-900">{{ form.controls.title.value || 'Untitled Material' }}</h3>
        <p class="mt-2 text-sm text-slate-600">{{ form.controls.description.value || 'Description preview appears here.' }}</p>

        <div class="mt-4 space-y-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
          <p><strong>Mode:</strong> {{ activeModeLabel() }}</p>
          <p><strong>Subject:</strong> {{ form.controls.subject.value || '-' }}</p>
          <p><strong>Semester:</strong> {{ form.controls.semester.value }}</p>
          <p><strong>File:</strong> {{ selectedFileName || 'No file selected' }}</p>
          <p><strong>Link:</strong> {{ form.controls.resourceLink.value || '-' }}</p>
        </div>

        <div class="mt-4 rounded-xl border border-slate-200 p-3">
          <p class="text-xs font-bold uppercase tracking-wider text-slate-500">Checklist</p>
          <ul class="mt-2 space-y-1 text-xs">
            <li [class.text-emerald-700]="!!form.controls.title.value">Title provided</li>
            <li [class.text-emerald-700]="!!form.controls.description.value">Description provided</li>
            <li [class.text-emerald-700]="isFileMode() ? !!selectedFile : !!form.controls.resourceLink.value">Content attached</li>
          </ul>
        </div>
      </aside>
    </div>
  `
})
export class MaterialFormPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(MaterialService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    subject: ['', Validators.required],
    semester: [1, Validators.required],
    uploadedBy: ['Current User', Validators.required],
    uploadDate: [new Date().toISOString().slice(0, 10), Validators.required],
    uploadMode: ['pdf-file', Validators.required],
    resourceLink: ['']
  });
  readonly semesters = [1, 2, 3, 4, 5, 6, 7, 8];
  readonly uploadModes = [
    { value: 'pdf-file', label: 'PDF File', help: 'Upload lecture notes and handouts.' },
    { value: 'video-file', label: 'Video File', help: 'Upload MP4 or other video files.' },
    { value: 'video-link', label: 'Video Link', help: 'Attach YouTube or LMS-hosted video URLs.' },
    { value: 'resource-link', label: 'Resource Link', help: 'External references and reading links.' }
  ];
  submitted = false;
  selectedFileName = '';
  selectedFile: File | null = null;

  constructor() {
    this.applyModeValidators(this.form.controls.uploadMode.value);
    this.form.controls.uploadMode.valueChanges.subscribe((mode) => this.applyModeValidators(mode));
  }

  isFileMode(): boolean {
    const mode = this.form.controls.uploadMode.value;
    return mode === 'pdf-file' || mode === 'video-file';
  }

  isVideoLinkMode(): boolean {
    return this.form.controls.uploadMode.value === 'video-link';
  }

  acceptedTypes(): string {
    return this.form.controls.uploadMode.value === 'video-file' ? 'video/*' : '.pdf,application/pdf';
  }

  fileHint(): string {
    return this.form.controls.uploadMode.value === 'video-file'
      ? 'Accepted: MP4, MOV, AVI (prototype UI only).'
      : 'Accepted: PDF documents only.';
  }

  selectMode(mode: string): void {
    this.form.controls.uploadMode.setValue(mode);
  }

  activeModeLabel(): string {
    return this.uploadModes.find((mode) => mode.value === this.form.controls.uploadMode.value)?.label || '-';
  }

  isInvalid(control: 'title' | 'description' | 'subject' | 'resourceLink'): boolean {
    const field = this.form.controls[control];
    return field.invalid && (field.touched || this.submitted);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files && input.files.length ? input.files[0] : null;
    this.selectedFile = file;
    this.selectedFileName = file?.name || '';
  }

  resetForm(): void {
    this.form.reset({
      title: '',
      description: '',
      subject: '',
      semester: 1,
      uploadedBy: 'Current User',
      uploadDate: new Date().toISOString().slice(0, 10),
      uploadMode: 'pdf-file',
      resourceLink: ''
    });
    this.submitted = false;
    this.selectedFile = null;
    this.selectedFileName = '';
  }

  private applyModeValidators(mode: string): void {
    if (mode === 'video-link' || mode === 'resource-link') {
      this.form.controls.resourceLink.setValidators([
        Validators.required,
        Validators.pattern(/^https?:\/\/.+/i)
      ]);
    } else {
      this.form.controls.resourceLink.clearValidators();
      this.form.controls.resourceLink.setValue('', { emitEvent: false });
    }

    this.form.controls.resourceLink.updateValueAndValidity({ emitEvent: false });

    if (mode === 'video-link' || mode === 'resource-link') {
      this.selectedFile = null;
      this.selectedFileName = '';
    }
  }

  submit(): void {
    this.submitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const isFileMode = value.uploadMode === 'pdf-file' || value.uploadMode === 'video-file';

    if (isFileMode && !this.selectedFile) {
      this.toast.push('error', 'Please choose a file to upload');
      return;
    }

    if (!isFileMode && !value.resourceLink.trim()) {
      this.toast.push('error', 'Please provide a valid link');
      return;
    }

    const fileType =
      value.uploadMode === 'pdf-file'
        ? 'PDF'
        : value.uploadMode === 'video-file' || value.uploadMode === 'video-link'
          ? 'Video'
          : 'Link';

    this.store.add({
      id: `MAT-${Date.now()}`,
      title: value.title,
      description: value.description,
      subject: value.subject,
      semester: value.semester,
      uploadedBy: value.uploadedBy,
      uploadDate: value.uploadDate,
      fileType,
      fileName: this.selectedFile?.name,
      resourceLink: isFileMode ? '#' : value.resourceLink
    });
    this.toast.push('success', 'Material uploaded');
    this.router.navigate(['/materials']);
  }
}
