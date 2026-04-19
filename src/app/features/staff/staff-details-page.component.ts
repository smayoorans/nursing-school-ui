import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StaffService } from '../../core/services/staff.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-staff-details-page',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeaderComponent, StatusBadgeComponent],
  template: `
    <app-page-header title="Staff Details" subtitle="Role and department profile.">
      <div actions>
        <a *ngIf="staff" [routerLink]="['/staff', staff.id, 'edit']" class="btn-primary">Edit</a>
      </div>
    </app-page-header>

    <section *ngIf="staff as s" class="card grid gap-4 p-6 md:grid-cols-3">
      <div><p class="text-xs uppercase tracking-wider text-slate-500">Staff ID</p><p class="mt-1 font-semibold">{{ s.id }}</p></div>
      <div><p class="text-xs uppercase tracking-wider text-slate-500">Full name</p><p class="mt-1 font-semibold">{{ s.fullName }}</p></div>
      <div><p class="text-xs uppercase tracking-wider text-slate-500">Status</p><div class="mt-1"><app-status-badge [value]="s.status" /></div></div>
      <div><p class="text-xs uppercase tracking-wider text-slate-500">Role</p><p class="mt-1">{{ s.role }}</p></div>
      <div><p class="text-xs uppercase tracking-wider text-slate-500">Department</p><p class="mt-1">{{ s.department }}</p></div>
      <div><p class="text-xs uppercase tracking-wider text-slate-500">Joined date</p><p class="mt-1">{{ s.joinedDate }}</p></div>
      <div><p class="text-xs uppercase tracking-wider text-slate-500">Phone</p><p class="mt-1">{{ s.phone }}</p></div>
      <div><p class="text-xs uppercase tracking-wider text-slate-500">Email</p><p class="mt-1">{{ s.email }}</p></div>
    </section>
  `
})
export class StaffDetailsPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(StaffService);

  readonly staff = this.store.getById(this.route.snapshot.paramMap.get('id') || '');
}
