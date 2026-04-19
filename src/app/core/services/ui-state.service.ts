import { Injectable, signal } from '@angular/core';
import { UserRole } from '../../models/student.model';

@Injectable({ providedIn: 'root' })
export class UiStateService {
  readonly sidebarOpen = signal(true);
  readonly role = signal<UserRole>('Admin');

  toggleSidebar(): void {
    this.sidebarOpen.update((state) => !state);
  }

  setRole(role: UserRole): void {
    this.role.set(role);
  }
}
