import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StaffService } from '../../core/services/staff.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { Staff } from '../../models/staff.model';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-staff-form-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, PageHeaderComponent],
  template: `
    <app-page-header [title]="isEdit ? 'Edit Staff Member' : 'Create Staff Member'" subtitle="Teachers and staff are managed in the same form flow." />

    <form [formGroup]="form" class="card grid gap-4 p-5 md:grid-cols-2" (ngSubmit)="submit()">
      <div><label class="field-label">Staff ID</label><input class="field-input" formControlName="id" [readonly]="isEdit" /></div>
      <div><label class="field-label">Full name</label><input class="field-input" formControlName="fullName" /></div>
      <div>
        <label class="field-label">Role</label>
        <select class="field-input" formControlName="role">
          <option>Teacher</option><option>Lecturer</option><option>Lab Assistant</option><option>Administrator</option><option>Finance Officer</option>
        </select>
      </div>
      <div><label class="field-label">Department</label><input class="field-input" formControlName="department" /></div>
      <div><label class="field-label">Phone</label><input class="field-input" formControlName="phone" /></div>
      <div><label class="field-label">Email</label><input class="field-input" formControlName="email" /></div>
      <div><label class="field-label">Joined date</label><input class="field-input" type="date" formControlName="joinedDate" /></div>
      <div>
        <label class="field-label">Status</label>
        <select class="field-input" formControlName="status"><option>Active</option><option>Inactive</option><option>On Leave</option></select>
      </div>

      <div class="md:col-span-2 flex justify-end gap-2">
        <a routerLink="/staff" class="btn-secondary">Cancel</a>
        <button class="btn-primary" type="submit" [disabled]="form.invalid">{{ isEdit ? 'Save changes' : 'Create staff' }}</button>
      </div>
    </form>
  `
})
export class StaffFormPageComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(StaffService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  isEdit = false;

  readonly form = this.fb.group({
    id: ['', Validators.required],
    fullName: ['', Validators.required],
    role: ['Teacher', Validators.required],
    department: ['', Validators.required],
    phone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    joinedDate: ['', Validators.required],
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

    this.store.upsert(this.form.getRawValue() as Staff);
    this.toast.push('success', this.isEdit ? 'Staff record updated' : 'Staff record created');
    this.router.navigate(['/staff']);
  }
}
