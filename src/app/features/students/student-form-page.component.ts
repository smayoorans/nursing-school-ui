import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StudentService } from '../../core/services/student.service';
import { Student } from '../../models/student.model';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-student-form-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, PageHeaderComponent],
  template: `
    <app-page-header [title]="isEdit ? 'Edit Student' : 'Create Student'" subtitle="Use reactive form validation for clean and consistent data." />

    <form [formGroup]="form" class="card grid gap-4 p-5 md:grid-cols-2" (ngSubmit)="submit()">
      <div>
        <label class="field-label">Student ID</label>
        <input class="field-input" formControlName="id" [readonly]="isEdit" />
      </div>
      <div>
        <label class="field-label">First name</label>
        <input class="field-input" formControlName="firstName" />
      </div>
      <div>
        <label class="field-label">Last name</label>
        <input class="field-input" formControlName="lastName" />
      </div>
      <div>
        <label class="field-label">Gender</label>
        <select class="field-input" formControlName="gender"><option>Female</option><option>Male</option><option>Other</option></select>
      </div>
      <div>
        <label class="field-label">Date of birth</label>
        <input class="field-input" type="date" formControlName="dateOfBirth" />
      </div>
      <div>
        <label class="field-label">Enrollment date</label>
        <input class="field-input" type="date" formControlName="enrollmentDate" />
      </div>
      <div class="md:col-span-2">
        <label class="field-label">Address</label>
        <input class="field-input" formControlName="address" />
      </div>
      <div>
        <label class="field-label">Phone</label>
        <input class="field-input" formControlName="phone" />
      </div>
      <div>
        <label class="field-label">Email</label>
        <input class="field-input" formControlName="email" />
      </div>
      <div>
        <label class="field-label">Program</label>
        <input class="field-input" formControlName="program" />
      </div>
      <div>
        <label class="field-label">Semester</label>
        <input class="field-input" type="number" min="1" max="8" formControlName="semester" />
      </div>
      <div>
        <label class="field-label">Guardian name</label>
        <input class="field-input" formControlName="guardianName" />
      </div>
      <div>
        <label class="field-label">Guardian contact</label>
        <input class="field-input" formControlName="guardianContact" />
      </div>
      <div>
        <label class="field-label">Status</label>
        <select class="field-input" formControlName="status">
          <option>Active</option><option>On Leave</option><option>Graduated</option><option>Suspended</option>
        </select>
      </div>

      <div class="md:col-span-2 flex justify-end gap-2">
        <a routerLink="/students" class="btn-secondary">Cancel</a>
        <button class="btn-primary" type="submit" [disabled]="form.invalid">{{ isEdit ? 'Save changes' : 'Create student' }}</button>
      </div>
    </form>
  `
})
export class StudentFormPageComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly store = inject(StudentService);
  private readonly toast = inject(ToastService);

  isEdit = false;

  readonly form = this.fb.group({
    id: ['', Validators.required],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    gender: ['Female', Validators.required],
    dateOfBirth: ['', Validators.required],
    address: ['', Validators.required],
    phone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    enrollmentDate: ['', Validators.required],
    program: ['', Validators.required],
    semester: [1, [Validators.required, Validators.min(1), Validators.max(8)]],
    guardianName: ['', Validators.required],
    guardianContact: ['', Validators.required],
    status: ['Active', Validators.required]
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      return;
    }

    const existing = this.store.getById(id);
    if (!existing) {
      return;
    }

    this.isEdit = true;
    this.form.patchValue(existing as any);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.store.upsert(this.form.getRawValue() as Student);
    this.toast.push('success', this.isEdit ? 'Student updated' : 'Student created');
    this.router.navigate(['/students']);
  }
}
