import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StaffService } from '../../core/services/staff.service';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-staff-list-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, EmptyStateComponent, PageHeaderComponent, StatusBadgeComponent],
  template: `
    <app-page-header title="Staff Management" subtitle="Manage faculty and operational staff.">
      <div actions><a routerLink="/staff/new" class="btn-primary">Add Staff</a></div>
    </app-page-header>

    <section class="card p-4">
      <div class="mb-4 grid gap-3 md:grid-cols-2">
        <input class="field-input" [(ngModel)]="query" placeholder="Search by name or department" />
        <select class="field-input" [(ngModel)]="groupFilter">
          <option value="">All groups</option>
          <option value="teaching">Teaching team</option>
          <option value="operations">Operations team</option>
        </select>
      </div>

      <div *ngIf="filtered().length; else empty" class="overflow-x-auto">
        <table class="min-w-full text-sm">
          <thead class="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th class="px-4 py-3">Name</th>
              <th class="px-4 py-3">Role</th>
              <th class="px-4 py-3">Department</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3">Group</th>
              <th class="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let item of filtered()" class="border-t border-slate-100 hover:bg-slate-50">
              <td class="px-4 py-3 font-semibold text-slate-800">{{ item.fullName }}</td>
              <td class="px-4 py-3">{{ item.role }}</td>
              <td class="px-4 py-3">{{ item.department }}</td>
              <td class="px-4 py-3"><app-status-badge [value]="item.status" /></td>
              <td class="px-4 py-3">
                <span class="rounded-full px-2 py-1 text-xs font-semibold" [class]="isTeacher(item.role) ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-700'">
                  {{ isTeacher(item.role) ? 'Teacher' : 'Staff' }}
                </span>
              </td>
              <td class="px-4 py-3">
                <div class="flex gap-2 text-xs">
                  <a [routerLink]="['/staff', item.id]" class="rounded-lg border border-slate-300 px-2 py-1 hover:bg-slate-50">View</a>
                  <a [routerLink]="['/staff', item.id, 'edit']" class="rounded-lg border border-brand-300 px-2 py-1 text-brand-700 hover:bg-brand-50">Edit</a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <ng-template #empty>
      <app-empty-state title="No staff records" message="Create records for lecturers and staff members." />
    </ng-template>
  `
})
export class StaffListPageComponent {
  readonly store = inject(StaffService);
  query = '';
  groupFilter = '';

  readonly filtered = computed(() => {
    const q = this.query.trim().toLowerCase();

    return this.store.staff().filter((item) => {
      const matchText = `${item.fullName} ${item.department} ${item.role}`.toLowerCase().includes(q);
      const teaching = this.isTeacher(item.role);
      const matchGroup = !this.groupFilter ||
        (this.groupFilter === 'teaching' && teaching) ||
        (this.groupFilter === 'operations' && !teaching);

      return matchText && matchGroup;
    });
  });

  isTeacher(role: string): boolean {
    return role === 'Teacher' || role === 'Lecturer';
  }
}
