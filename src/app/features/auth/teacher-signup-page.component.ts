import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-teacher-signup-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-100 via-white to-brand-50 p-4">
      <div class="mx-auto max-w-xl pt-10">
        <section class="card p-6 lg:p-8">
          <h1 class="text-2xl font-extrabold text-slate-900">Create Teacher Account</h1>
          <p class="mt-1 text-sm text-slate-500">
            Create login credentials for teachers/lecturers. Use a valid teacher Staff ID.
          </p>

          <form [formGroup]="form" class="mt-6 space-y-4" (ngSubmit)="submit()">
            <div>
              <label class="field-label">Staff ID</label>
              <input class="field-input" formControlName="staffId" placeholder="STF-001" />
            </div>
            <div>
              <label class="field-label">Full Name</label>
              <input class="field-input" formControlName="fullName" placeholder="Teacher full name" />
            </div>
            <div>
              <label class="field-label">Email</label>
              <input class="field-input" formControlName="email" placeholder="teacher@ns.edu" />
            </div>
            <div>
              <label class="field-label">Password</label>
              <input class="field-input" type="password" formControlName="password" placeholder="Create password" />
            </div>
            <div>
              <label class="field-label">Confirm Password</label>
              <input class="field-input" type="password" formControlName="confirmPassword" placeholder="Re-enter password" />
            </div>

            <p *ngIf="error()" class="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">{{ error() }}</p>

            <div class="flex items-center justify-between gap-2">
              <a routerLink="/login" class="text-sm font-semibold text-brand-700 hover:underline">Back to login</a>
              <button class="btn-primary" type="submit">Create Account</button>
            </div>
          </form>
        </section>
      </div>
    </div>
  `
})
export class TeacherSignupPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly error = signal('');

  readonly form = this.fb.nonNullable.group({
    staffId: ['', Validators.required],
    fullName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required]
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    if (value.password !== value.confirmPassword) {
      this.error.set('Passwords do not match.');
      return;
    }

    const result = this.auth.createTeacherAccount({
      staffId: value.staffId,
      fullName: value.fullName,
      email: value.email,
      password: value.password
    });

    if (!result.ok) {
      this.error.set(result.message);
      return;
    }

    this.error.set('');
    this.router.navigateByUrl('/login');
  }
}
