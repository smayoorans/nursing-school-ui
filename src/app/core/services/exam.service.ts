import { Injectable, computed } from '@angular/core';
import { Exam } from '../../models/exam.model';
import { mockExams } from '../../mock-data/exams.mock';
import { BaseStoreService } from './base-store.service';

@Injectable({ providedIn: 'root' })
export class ExamService extends BaseStoreService<Exam> {
  protected storageKey = 'nursing_exams';
  readonly exams = this.data();
  readonly liveExams = computed(() => this.exams().filter((exam) => exam.status === 'Live'));

  constructor() {
    super(mockExams);
  }

  getExamById(id: string): Exam | undefined {
    return this.exams().find((exam) => exam.id === id);
  }

  createExam(exam: Exam): void {
    this.setData([exam, ...this.exams()]);
  }
}
