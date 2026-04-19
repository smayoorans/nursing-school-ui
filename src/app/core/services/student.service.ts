import { Injectable, computed } from '@angular/core';
import { Student } from '../../models/student.model';
import { mockStudents } from '../../mock-data/students.mock';
import { BaseStoreService } from './base-store.service';

@Injectable({ providedIn: 'root' })
export class StudentService extends BaseStoreService<Student> {
  protected storageKey = 'nursing_students';

  readonly students = this.data();
  readonly activeCount = computed(() => this.students().filter((s) => s.status === 'Active').length);

  constructor() {
    super(mockStudents);
  }

  getById(id: string): Student | undefined {
    return this.students().find((student) => student.id === id);
  }

  upsert(student: Student): void {
    const list = this.students();
    const idx = list.findIndex((s) => s.id === student.id);
    if (idx >= 0) {
      const next = [...list];
      next[idx] = student;
      this.setData(next);
      return;
    }
    this.setData([student, ...list]);
  }

  delete(id: string): void {
    this.setData(this.students().filter((student) => student.id !== id));
  }
}
