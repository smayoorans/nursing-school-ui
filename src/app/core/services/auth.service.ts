import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { StudentService } from './student.service';
import { UserRole } from '../../models/student.model';
import { UiStateService } from './ui-state.service';
import { StaffService } from './staff.service';

export interface AuthUser {
  id: string;
  name: string;
  role: UserRole;
}

interface LoginPayload {
  identifier: string;
  password: string;
}

export interface TeacherAccount {
  staffId: string;
  fullName: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storageKey = 'nursing_auth_user';
  private readonly teacherAccountsKey = 'nursing_teacher_accounts';
  private readonly router = inject(Router);
  private readonly students = inject(StudentService);
  private readonly staff = inject(StaffService);
  private readonly ui = inject(UiStateService);

  private readonly userState = signal<AuthUser | null>(this.readSession());
  private readonly teacherAccountsState = signal<TeacherAccount[]>(this.readTeacherAccounts());

  readonly user = this.userState.asReadonly();
  readonly isAuthenticated = computed(() => !!this.userState());
  readonly userRole = computed(() => this.userState()?.role ?? null);
  readonly teacherAccounts = this.teacherAccountsState.asReadonly();

  login(payload: LoginPayload): { ok: true } | { ok: false; message: string } {
    const identifier = payload.identifier.trim();

    if (!identifier || !payload.password.trim()) {
      return { ok: false, message: 'Identifier and password are required.' };
    }

    const normalized = identifier.toLowerCase();

    const student = this.students
      .students()
      .find((item) => item.id.toLowerCase() === normalized || item.email.toLowerCase() === normalized);
    if (student) {
      if (payload.password !== 'student123') {
        return { ok: false, message: 'Invalid student password. Demo password: student123' };
      }

      this.setSession({
        id: student.id,
        name: `${student.firstName} ${student.lastName}`,
        role: 'Student'
      });
      return { ok: true };
    }

    const teacher = this.teacherAccountsState().find(
      (item) => item.staffId.toLowerCase() === normalized || item.email.toLowerCase() === normalized
    );
    if (teacher) {
      if (teacher.password !== payload.password) {
        return { ok: false, message: 'Invalid teacher password.' };
      }

      this.setSession({
        id: teacher.staffId,
        name: teacher.fullName,
        role: 'Teacher'
      });
      return { ok: true };
    }

    const staffMember = this.staff
      .staff()
      .find((item) => item.id.toLowerCase() === normalized || item.email.toLowerCase() === normalized);
    if (staffMember) {
      if (payload.password !== 'demo123') {
        return { ok: false, message: 'Invalid staff password. Demo password: demo123' };
      }

      const inferredRole: UserRole =
        staffMember.role === 'Teacher' || staffMember.role === 'Lecturer' ? 'Teacher' : 'Staff';
      this.setSession({
        id: staffMember.id,
        name: staffMember.fullName,
        role: inferredRole
      });
      return { ok: true };
    }

    if (
      normalized === 'admin' ||
      normalized === 'admin@nursinglms.edu' ||
      normalized === 'administrator'
    ) {
      if (payload.password !== 'demo123') {
        return { ok: false, message: 'Invalid admin password. Demo password: demo123' };
      }

      this.setSession({
        id: 'ADMIN-001',
        name: 'System Administrator',
        role: 'Admin'
      });
      return { ok: true };
    }

    return {
      ok: false,
      message:
        'Account not found. Use Student ID/email, Teacher account ID/email, Staff ID/email, or admin.'
    };
  }

  createTeacherAccount(account: TeacherAccount): { ok: true } | { ok: false; message: string } {
    const staffMember = this.staff
      .staff()
      .find((item) => item.id.toLowerCase() === account.staffId.toLowerCase());

    if (!staffMember || (staffMember.role !== 'Teacher' && staffMember.role !== 'Lecturer')) {
      return { ok: false, message: 'Staff ID must belong to a Teacher or Lecturer.' };
    }

    const exists = this.teacherAccountsState().some(
      (item) =>
        item.staffId.toLowerCase() === account.staffId.toLowerCase() ||
        item.email.toLowerCase() === account.email.toLowerCase()
    );

    if (exists) {
      return { ok: false, message: 'A teacher account already exists for this Staff ID or email.' };
    }

    const next = [account, ...this.teacherAccountsState()];
    this.teacherAccountsState.set(next);
    localStorage.setItem(this.teacherAccountsKey, JSON.stringify(next));
    return { ok: true };
  }

  logout(): void {
    this.userState.set(null);
    localStorage.removeItem(this.storageKey);
    this.router.navigateByUrl('/login');
  }

  private setSession(user: AuthUser): void {
    this.userState.set(user);
    this.ui.setRole(user.role);
    localStorage.setItem(this.storageKey, JSON.stringify(user));
  }

  private readSession(): AuthUser | null {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) {
      return null;
    }

    try {
      const parsed = JSON.parse(raw) as AuthUser;
      this.ui.setRole(parsed.role);
      return parsed;
    } catch {
      return null;
    }
  }

  private readTeacherAccounts(): TeacherAccount[] {
    const raw = localStorage.getItem(this.teacherAccountsKey);
    if (raw) {
      try {
        return JSON.parse(raw) as TeacherAccount[];
      } catch {
        return [];
      }
    }

    const defaultAccounts: TeacherAccount[] = [
      {
        staffId: 'STF-001',
        fullName: 'Dr. Thivya Rajendran',
        email: 'thivya.rajendran@ns.edu',
        password: 'teacher123'
      }
    ];
    localStorage.setItem(this.teacherAccountsKey, JSON.stringify(defaultAccounts));
    return defaultAccounts;
  }
}
