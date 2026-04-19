export type QuestionType = 'MCQ' | 'TrueFalse' | 'ShortAnswer';

export interface ExamQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  options?: string[];
  answer?: string;
  marks: number;
}

export interface Exam {
  id: string;
  title: string;
  subject: string;
  semester: number;
  durationMinutes: number;
  startDate: string;
  endDate: string;
  createdBy: string;
  instructions: string;
  questions: ExamQuestion[];
  status: 'Draft' | 'Scheduled' | 'Live' | 'Closed';
}

export interface ExamResult {
  id: string;
  studentId: string;
  examId: string;
  subject: string;
  marks: number;
  grade: string;
  passed: boolean;
  semester: number;
  rank?: number;
}
