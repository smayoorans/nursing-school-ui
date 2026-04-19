import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MaterialService } from '../../core/services/material.service';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-materials-list-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ModalComponent, PageHeaderComponent],
  template: `
    <app-page-header title="Study Materials" subtitle="Upload and browse learning resources.">
      <div actions><a routerLink="/materials/new" class="btn-primary">Upload Material</a></div>
    </app-page-header>

    <section class="mb-4 grid gap-3 md:grid-cols-3">
      <input class="field-input" [(ngModel)]="query" placeholder="Search title or subject" />
      <select class="field-input" [(ngModel)]="semesterFilter">
        <option value="0">All semesters</option>
        <option *ngFor="let sem of [1,2,3,4,5,6,7,8]" [value]="sem">Semester {{ sem }}</option>
      </select>
      <input class="field-input" [(ngModel)]="subjectFilter" placeholder="Subject" />
    </section>

    <section class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <article *ngFor="let item of filtered()" class="card p-5">
        <p class="text-xs font-semibold uppercase tracking-wide text-brand-600">{{ item.fileType }}</p>
        <h3 class="mt-1 text-base font-bold">{{ item.title }}</h3>
        <p class="mt-2 text-sm text-slate-500">{{ item.description }}</p>
        <p class="mt-3 text-xs text-slate-500">{{ item.subject }} · Semester {{ item.semester }}</p>
        <p class="text-xs text-slate-500">Uploaded by {{ item.uploadedBy }} on {{ item.uploadDate }}</p>
        <p class="text-xs text-slate-500" *ngIf="item.fileName">File: {{ item.fileName }}</p>
        <div class="mt-4 flex gap-2 text-xs">
          <button class="rounded-lg border border-slate-300 px-2 py-1 hover:bg-slate-50" (click)="view(item.id)">View</button>
          <a
            class="rounded-lg border border-brand-300 px-2 py-1 text-brand-700 hover:bg-brand-50"
            [href]="item.resourceLink"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ item.fileType === 'Video' ? 'Open Video' : 'Download' }}
          </a>
        </div>
      </article>
    </section>

    <app-modal [open]="!!selected()" title="Material Details" (close)="selected.set('')">
      <div *ngIf="activeItem() as item" class="space-y-2 text-sm">
        <p><strong>Title:</strong> {{ item.title }}</p>
        <p><strong>Description:</strong> {{ item.description }}</p>
        <p><strong>Subject:</strong> {{ item.subject }}</p>
        <p><strong>Semester:</strong> {{ item.semester }}</p>
        <p><strong>Uploaded by:</strong> {{ item.uploadedBy }}</p>
        <p><strong>Upload date:</strong> {{ item.uploadDate }}</p>
      </div>
    </app-modal>
  `
})
export class MaterialsListPageComponent {
  readonly store = inject(MaterialService);
  readonly selected = signal('');

  query = '';
  subjectFilter = '';
  semesterFilter = 0;

  readonly filtered = computed(() => {
    const q = this.query.toLowerCase();
    const subject = this.subjectFilter.toLowerCase();

    return this.store.materials().filter((item) => {
      const matchesQ = `${item.title} ${item.subject}`.toLowerCase().includes(q);
      const matchesSubject = !subject || item.subject.toLowerCase().includes(subject);
      const matchesSemester = !this.semesterFilter || item.semester === Number(this.semesterFilter);
      return matchesQ && matchesSubject && matchesSemester;
    });
  });

  activeItem = computed(() => this.store.materials().find((item) => item.id === this.selected()));

  view(id: string): void {
    this.selected.set(id);
  }
}
