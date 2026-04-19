import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentService } from '../../core/services/student.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-student-details-page',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeaderComponent, StatusBadgeComponent],
  template: `
    <app-page-header title="Student Details" subtitle="Profile, guardian, and enrollment data.">
      <div actions>
        <a [routerLink]="['/students', student.id, 'edit']" class="btn-primary" *ngIf="student">Edit profile</a>
      </div>
    </app-page-header>

    <section *ngIf="student as s" class="card p-6">
      <div class="grid gap-4 md:grid-cols-3">
        <div>
          <p class="text-xs uppercase tracking-wider text-slate-500">Student ID</p>
          <p class="mt-1 font-semibold text-slate-900">{{ s.id }}</p>
        </div>
        <div>
          <p class="text-xs uppercase tracking-wider text-slate-500">Name</p>
          <p class="mt-1 font-semibold text-slate-900">{{ s.firstName }} {{ s.lastName }}</p>
        </div>
        <div>
          <p class="text-xs uppercase tracking-wider text-slate-500">Status</p>
          <div class="mt-1"><app-status-badge [value]="s.status" /></div>
        </div>
        <div><p class="text-xs uppercase tracking-wider text-slate-500">Program</p><p class="mt-1 text-sm">{{ s.program }}</p></div>
        <div><p class="text-xs uppercase tracking-wider text-slate-500">Semester</p><p class="mt-1 text-sm">{{ s.semester }}</p></div>
        <div><p class="text-xs uppercase tracking-wider text-slate-500">Enrollment</p><p class="mt-1 text-sm">{{ s.enrollmentDate }}</p></div>
        <div><p class="text-xs uppercase tracking-wider text-slate-500">Email</p><p class="mt-1 text-sm">{{ s.email }}</p></div>
        <div><p class="text-xs uppercase tracking-wider text-slate-500">Phone</p><p class="mt-1 text-sm">{{ s.phone }}</p></div>
        <div><p class="text-xs uppercase tracking-wider text-slate-500">DOB</p><p class="mt-1 text-sm">{{ s.dateOfBirth }}</p></div>
        <div class="md:col-span-3"><p class="text-xs uppercase tracking-wider text-slate-500">Address</p><p class="mt-1 text-sm">{{ s.address }}</p></div>
        <div><p class="text-xs uppercase tracking-wider text-slate-500">Guardian</p><p class="mt-1 text-sm">{{ s.guardianName }}</p></div>
        <div><p class="text-xs uppercase tracking-wider text-slate-500">Guardian contact</p><p class="mt-1 text-sm">{{ s.guardianContact }}</p></div>
      </div>
    </section>
  `
})
export class StudentDetailsPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(StudentService);

  readonly student = this.store.getById(this.route.snapshot.paramMap.get('id') || '');
}
