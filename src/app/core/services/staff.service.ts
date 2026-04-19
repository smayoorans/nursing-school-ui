import { Injectable, computed } from '@angular/core';
import { Staff } from '../../models/staff.model';
import { mockStaff } from '../../mock-data/staff.mock';
import { BaseStoreService } from './base-store.service';

@Injectable({ providedIn: 'root' })
export class StaffService extends BaseStoreService<Staff> {
  protected storageKey = 'nursing_staff';

  readonly staff = this.data();
  readonly teacherCount = computed(() =>
    this.staff().filter((s) => s.role === 'Teacher' || s.role === 'Lecturer').length
  );

  constructor() {
    super(mockStaff);
  }

  getById(id: string): Staff | undefined {
    return this.staff().find((member) => member.id === id);
  }

  upsert(member: Staff): void {
    const list = this.staff();
    const idx = list.findIndex((item) => item.id === member.id);
    if (idx >= 0) {
      const next = [...list];
      next[idx] = member;
      this.setData(next);
      return;
    }
    this.setData([member, ...list]);
  }

  delete(id: string): void {
    this.setData(this.staff().filter((member) => member.id !== id));
  }
}
