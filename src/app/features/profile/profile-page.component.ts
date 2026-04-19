import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { StudentService } from '../../core/services/student.service';
import { UiStateService } from '../../core/services/ui-state.service';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PageHeaderComponent, StatusBadgeComponent],
  template: `
    <app-page-header title="Profile & Settings" subtitle="Editable profile, notification preferences, and theme-ready controls." />

    <section class="grid gap-4 lg:grid-cols-3">
      <article *ngIf="isStudentView(); else staffProfile" class="card p-5 lg:col-span-2">
        <h3 class="text-sm font-bold">Student Profile</h3>
        <div *ngIf="studentProfile() as s" class="mt-4 grid gap-3 md:grid-cols-2">
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Student ID</p><p class="font-semibold">{{ s.id }}</p></div>
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Status</p><app-status-badge [value]="s.status" /></div>
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Full Name</p><p class="font-semibold">{{ s.firstName }} {{ s.lastName }}</p></div>
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Gender</p><p class="font-semibold">{{ s.gender }}</p></div>
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Date of Birth</p><p class="font-semibold">{{ s.dateOfBirth }}</p></div>
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Enrollment Date</p><p class="font-semibold">{{ s.enrollmentDate }}</p></div>
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Program</p><p class="font-semibold">{{ s.program }}</p></div>
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Semester</p><p class="font-semibold">Semester {{ s.semester }}</p></div>
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Email</p><p class="font-semibold">{{ s.email }}</p></div>
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Phone</p><p class="font-semibold">{{ s.phone }}</p></div>
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Guardian Name</p><p class="font-semibold">{{ s.guardianName }}</p></div>
          <div class="rounded-xl bg-slate-50 p-3"><p class="text-xs text-slate-500">Guardian Contact</p><p class="font-semibold">{{ s.guardianContact }}</p></div>
          <div class="rounded-xl bg-slate-50 p-3 md:col-span-2"><p class="text-xs text-slate-500">Address</p><p class="font-semibold">{{ s.address }}</p></div>
        </div>
      </article>

      <ng-template #staffProfile>
        <form [formGroup]="profileForm" class="card p-5 lg:col-span-2" (ngSubmit)="save()">
          <h3 class="text-sm font-bold">Profile</h3>
          <div class="mt-3 grid gap-3 md:grid-cols-2">
            <input class="field-input" formControlName="fullName" placeholder="Full name" />
            <input class="field-input" formControlName="email" placeholder="Email" />
            <input class="field-input" formControlName="phone" placeholder="Phone" />
            <input class="field-input" formControlName="department" placeholder="Department" />
          </div>
          <div class="mt-4 flex justify-end"><button class="btn-primary" type="submit">Save profile</button></div>
        </form>
      </ng-template>

      <article class="card p-5">
        <h3 class="text-sm font-bold">Preferences</h3>
        <div class="mt-3 space-y-3 text-sm">
          <label class="flex items-center justify-between rounded-xl border border-slate-200 p-3"><span>Fee due reminders</span><input type="checkbox" checked /></label>
          <label class="flex items-center justify-between rounded-xl border border-slate-200 p-3"><span>Exam alerts</span><input type="checkbox" checked /></label>
          <label class="flex items-center justify-between rounded-xl border border-slate-200 p-3"><span>Result publication</span><input type="checkbox" checked /></label>
        </div>
        <div class="mt-4 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">Theme-ready structure: add theme tokens here for future dark/light switch.</div>
      </article>
    </section>
  `
})
export class ProfilePageComponent {
  private readonly auth = inject(AuthService);
  private readonly students = inject(StudentService);
  private readonly fb = inject(FormBuilder);
  private readonly toast = inject(ToastService);
  readonly ui = inject(UiStateService);
  readonly studentProfile = computed(() => {
    const user = this.auth.user();
    if (!user || user.role !== 'Student') {
      return undefined;
    }

    return this.students.getById(user.id);
  });

  readonly profileForm = this.fb.nonNullable.group({
    fullName: ['Dr. Admin User'],
    email: ['admin@nursing.edu'],
    phone: ['+94 71 000 1111'],
    department: ['Administration']
  });

  save(): void {
    this.toast.push('success', 'Profile settings saved');
  }

  isStudentView(): boolean {
    return this.auth.userRole() === 'Student' && !!this.studentProfile();
  }
}
