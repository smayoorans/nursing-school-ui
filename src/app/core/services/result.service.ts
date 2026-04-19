import { Injectable, computed } from '@angular/core';
import { ExamResult } from '../../models/exam.model';
import { mockResults } from '../../mock-data/exams.mock';
import { BaseStoreService } from './base-store.service';

@Injectable({ providedIn: 'root' })
export class ResultService extends BaseStoreService<ExamResult> {
  protected storageKey = 'nursing_exam_results';
  readonly results = this.data();
  readonly passRate = computed(() => {
    const all = this.results();
    if (!all.length) {
      return 0;
    }
    return Math.round((all.filter((row) => row.passed).length / all.length) * 100);
  });

  constructor() {
    super(mockResults);
  }

  add(result: ExamResult): void {
    this.setData([result, ...this.results()]);
  }

  byStudent(studentId: string): ExamResult[] {
    return this.results().filter((row) => row.studentId === studentId);
  }
}
