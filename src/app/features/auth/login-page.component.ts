import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { UserRole } from '../../models/student.model';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-100 via-white to-brand-50 p-4">
      <div class="mx-auto grid max-w-5xl gap-6 pt-8 lg:grid-cols-2 lg:pt-16">
        <section class="hidden rounded-3xl bg-slate-900 p-8 text-white shadow-soft lg:block">
          <p class="text-xs font-bold uppercase tracking-[0.2em] text-brand-200">Nursing LMS</p>
          <h1 class="mt-4 text-3xl font-extrabold leading-tight">Student Portal Access</h1>
          <p class="mt-3 text-sm text-slate-300">Sign in as a student to see your courses, upcoming exams, materials, grades, and fee status in one dashboard.</p>

          <div class="mt-8 space-y-3 text-sm text-slate-200">
            <p>Student demo login:</p>
            <p><strong>ID:</strong> NS-2024-001</p>
            <p><strong>Password:</strong> student123</p>
          </div>

          <div class="mt-6 rounded-2xl bg-white/10 p-4 text-xs text-slate-200">
            Teacher demo login: <strong>STF-001 / teacher123</strong><br />
            Staff/Admin demo password: <strong>demo123</strong>
          </div>
        </section>

        <section class="card p-6 lg:p-8">
          <h2 class="text-2xl font-extrabold text-slate-900">Sign In</h2>
          <p class="mt-1 text-sm text-slate-500">Access your nursing school management portal.</p>

          <form [formGroup]="form" class="mt-6 space-y-4" (ngSubmit)="submit()">
            <div>
              <label class="field-label">Role</label>
              <select class="field-input" formControlName="role">
                <option>Student</option>
                <option>Teacher</option>
                <option>Staff</option>
                <option>Admin</option>
              </select>
            </div>

            <div>
              <label class="field-label">{{ form.controls.role.value === 'Student' ? 'Student ID' : 'Username' }}</label>
              <input class="field-input" formControlName="identifier" [placeholder]="form.controls.role.value === 'Student' ? 'NS-2024-001' : 'username'" />
            </div>

            <div>
              <label class="field-label">Password</label>
              <input class="field-input" type="password" formControlName="password" placeholder="Enter password" />
            </div>

            <p *ngIf="error()" class="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">{{ error() }}</p>

            <button class="btn-primary w-full" type="submit">Login</button>

            <a
              *ngIf="form.controls.role.value === 'Teacher'"
              routerLink="/register-teacher"
              class="block text-center text-sm font-semibold text-brand-700 hover:underline"
            >
              Create new teacher account
            </a>
          </form>
        </section>
      </div>
    </div>
  `
})
export class LoginPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly error = signal('');

  readonly form = this.fb.nonNullable.group({
    role: ['Student' as UserRole, Validators.required],
    identifier: ['', Validators.required],
    password: ['', Validators.required]
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const result = this.auth.login(this.form.getRawValue());
    if (!result.ok) {
      this.error.set(result.message);
      return;
    }

    this.error.set('');
    const role = this.form.controls.role.value;
    if (role === 'Student') {
      this.router.navigateByUrl('/student-portal');
      return;
    }

    if (role === 'Teacher') {
      this.router.navigateByUrl('/teacher-portal');
      return;
    }

    this.router.navigateByUrl('/dashboard');
  }
}
