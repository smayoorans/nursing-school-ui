import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../core/services/student.service';
import { Student } from '../../models/student.model';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-students-list-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    PageHeaderComponent,
    StatusBadgeComponent,
    EmptyStateComponent,
    ConfirmDialogComponent
  ],
  template: `
    <app-page-header title="Student Management" subtitle="Manage student records, status, and progression.">
      <div actions>
        <a routerLink="/students/new" class="btn-primary">Add Student</a>
      </div>
    </app-page-header>

    <section class="card p-4">
      <div class="mb-4 grid gap-3 md:grid-cols-3">
        <input class="field-input" [(ngModel)]="query" placeholder="Search by name, email, ID" />
        <select class="field-input" [(ngModel)]="statusFilter">
          <option value="">All statuses</option>
          <option>Active</option>
          <option>On Leave</option>
          <option>Graduated</option>
          <option>Suspended</option>
        </select>
      </div>

      <div *ngIf="filtered().length; else empty" class="overflow-x-auto">
        <table class="min-w-full text-sm">
          <thead class="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th class="px-4 py-3">Student</th>
              <th class="px-4 py-3">Program</th>
              <th class="px-4 py-3">Semester</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let item of filtered()" class="border-t border-slate-100 hover:bg-slate-50">
              <td class="px-4 py-3">
                <p class="font-semibold text-slate-900">{{ item.firstName }} {{ item.lastName }}</p>
                <p class="text-xs text-slate-500">{{ item.id }} · {{ item.email }}</p>
              </td>
              <td class="px-4 py-3">{{ item.program }}</td>
              <td class="px-4 py-3">Semester {{ item.semester }}</td>
              <td class="px-4 py-3"><app-status-badge [value]="item.status" /></td>
              <td class="px-4 py-3">
                <div class="flex gap-2 text-xs">
                  <a [routerLink]="['/students', item.id]" class="rounded-lg border border-slate-300 px-2 py-1 hover:bg-slate-50">View</a>
                  <a [routerLink]="['/students', item.id, 'edit']" class="rounded-lg border border-brand-300 px-2 py-1 text-brand-700 hover:bg-brand-50">Edit</a>
                  <button class="rounded-lg border border-rose-300 px-2 py-1 text-rose-700 hover:bg-rose-50" (click)="openDelete(item)">Delete</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <ng-template #empty>
      <app-empty-state title="No students match this filter" message="Try clearing filters or adding a new student." />
    </ng-template>

    <app-confirm-dialog
      [open]="!!selectedDelete"
      title="Delete student"
      message="This action only removes local mock data from the prototype."
      (cancel)="selectedDelete = null"
      (confirm)="confirmDelete()"
    />
  `
})
export class StudentsListPageComponent {
  readonly store = inject(StudentService);
  readonly toast = inject(ToastService);

  query = '';
  statusFilter = '';
  selectedDelete: Student | null = null;

  readonly filtered = computed(() => {
    const q = this.query.trim().toLowerCase();
    return this.store.students().filter((student) => {
      const matchesStatus = this.statusFilter ? student.status === this.statusFilter : true;
      const combined = `${student.id} ${student.firstName} ${student.lastName} ${student.email}`.toLowerCase();
      return matchesStatus && (!q || combined.includes(q));
    });
  });

  openDelete(item: Student): void {
    this.selectedDelete = item;
  }

  confirmDelete(): void {
    if (!this.selectedDelete) {
      return;
    }

    this.store.delete(this.selectedDelete.id);
    this.toast.push('success', `Deleted ${this.selectedDelete.firstName} ${this.selectedDelete.lastName}`);
    this.selectedDelete = null;
  }
}
