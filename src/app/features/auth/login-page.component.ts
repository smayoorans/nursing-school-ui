import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-[radial-gradient(circle_at_top_right,_#dbeafe_0%,_#f8fafc_40%,_#f1f5f9_100%)] p-4 lg:p-8">
      <div class="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section class="relative overflow-hidden rounded-3xl bg-slate-900 p-8 text-white shadow-soft">
          <div class="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-400/25 blur-2xl"></div>
          <div class="absolute -bottom-24 left-0 h-56 w-56 rounded-full bg-accent-400/25 blur-2xl"></div>

          <p class="relative inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.24em] text-brand-200">
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2v20M2 12h20" />
            </svg>
            Nursing LMS
          </p>
          <h1 class="relative mt-3 text-4xl font-extrabold leading-tight text-white lg:text-5xl">Nursing LMS</h1>
          <p class="relative mt-2 text-sm font-semibold text-brand-100">Welcome Back</p>
          <p class="relative mt-3 max-w-xl text-sm text-slate-300">
            Access your learning space, exams, materials, grades, and role-based workflows from one secure portal.
          </p>

          <div class="relative mt-8 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              class="rounded-2xl border border-white/15 bg-white/10 p-4 text-left transition hover:bg-white/20"
              (click)="quickLogin('Student')"
            >
              <p class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-100">
                <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3z" />
                  <path d="M5 13v4.5C5 19.43 8.13 21 12 21s7-1.57 7-3.5V13" />
                </svg>
                Student Demo
              </p>
              <p class="mt-2 text-sm font-semibold">NS-2024-001</p>
              <p class="text-xs text-slate-300">Password: student123</p>
            </button>

            <button
              type="button"
              class="rounded-2xl border border-white/15 bg-white/10 p-4 text-left transition hover:bg-white/20"
              (click)="quickLogin('Teacher')"
            >
              <p class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-100">
                <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
                Teacher Demo
              </p>
              <p class="mt-2 text-sm font-semibold">STF-001</p>
              <p class="text-xs text-slate-300">Password: teacher123</p>
            </button>
          </div>

          <div class="relative mt-4 rounded-2xl border border-white/15 bg-white/10 p-4 text-xs text-slate-200">
            Staff/Admin demo password: <strong>demo123</strong>
          </div>
        </section>

        <section class="card p-6 lg:p-8">
          <div class="mb-2 inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2v20M2 12h20" />
            </svg>
            Nursing LMS
          </div>
          <h2 class="text-2xl font-extrabold text-slate-900">Sign In</h2>
          <p class="mt-1 text-sm text-slate-500">Enter your account details to continue.</p>

          <form [formGroup]="form" class="mt-6 space-y-5" (ngSubmit)="submit()">
            <div>
              <label class="field-label inline-flex items-center gap-1.5 leading-none">
                <span class="inline-flex h-4 w-4 shrink-0 items-center justify-center">
                  <svg class="h-3.5 w-3.5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <path d="M7 8h10M7 12h6" />
                  </svg>
                </span>
                ID / Email / Username
              </label>
              <input class="field-input" formControlName="identifier" placeholder="NS-2024-001 or STF-001 or admin" />
            </div>

            <div>
              <label class="field-label inline-flex items-center gap-1.5 leading-none">
                <span class="inline-flex h-4 w-4 shrink-0 items-center justify-center">
                  <svg class="h-3.5 w-3.5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="11" width="18" height="10" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                Password
              </label>
              <input class="field-input" type="password" formControlName="password" placeholder="Enter password" />
            </div>

            <p *ngIf="error()" class="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">{{ error() }}</p>

            <button class="btn-primary inline-flex w-full items-center justify-center gap-2 py-2.5" type="submit">
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <path d="M10 17l5-5-5-5" />
                <path d="M15 12H3" />
              </svg>
              Login
            </button>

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
    identifier: ['', Validators.required],
    password: ['', Validators.required]
  });

  quickLogin(type: 'Student' | 'Teacher'): void {
    if (type === 'Student') {
      this.form.patchValue({ identifier: 'NS-2024-001', password: 'student123' });
      return;
    }

    this.form.patchValue({ identifier: 'STF-001', password: 'teacher123' });
  }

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
    const role = this.auth.userRole();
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
