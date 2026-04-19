import { Exam, ExamResult } from '../models/exam.model';

export const mockExams: Exam[] = [
  {
    id: 'EX-001',
    title: 'Adult Care Midterm',
    subject: 'Adult Nursing',
    semester: 4,
    durationMinutes: 90,
    startDate: '2026-05-10T09:00:00',
    endDate: '2026-05-10T10:30:00',
    createdBy: 'Dr. Thivya Rajendran',
    instructions: 'Attempt all compulsory sections. No external materials allowed.',
    status: 'Scheduled',
    questions: [
      {
        id: 'Q1',
        type: 'MCQ',
        prompt: 'What is the normal adult respiratory rate?',
        options: ['8-10', '12-20', '22-30', '30-40'],
        answer: '12-20',
        marks: 2
      },
      { id: 'Q2', type: 'TrueFalse', prompt: 'Hand hygiene reduces HAI risk.', answer: 'True', marks: 1 },
      { id: 'Q3', type: 'ShortAnswer', prompt: 'Define patient triage in one paragraph.', marks: 5 }
    ]
  },
  {
    id: 'EX-002',
    title: 'Maternal Health Quiz',
    subject: 'Midwifery',
    semester: 3,
    durationMinutes: 60,
    startDate: '2026-04-25T13:00:00',
    endDate: '2026-04-25T14:00:00',
    createdBy: 'Yalini Sivaruban',
    instructions: 'Time-limited quiz. Save answers before moving next.',
    status: 'Live',
    questions: [
      { id: 'Q4', type: 'MCQ', prompt: 'Best position for postpartum recovery?', options: ['Prone', 'Supine', 'Side-lying', 'Sitting'], marks: 2 },
      { id: 'Q5', type: 'TrueFalse', prompt: 'PPH means postpartum hemorrhage.', marks: 1 }
    ]
  }
];

export const mockResults: ExamResult[] = [
  {
    id: 'RES-001',
    studentId: 'NS-2024-001',
    examId: 'EX-001',
    subject: 'Adult Nursing',
    marks: 88,
    grade: 'A',
    passed: true,
    semester: 4,
    rank: 2
  },
  {
    id: 'RES-002',
    studentId: 'NS-2024-002',
    examId: 'EX-002',
    subject: 'Midwifery',
    marks: 62,
    grade: 'B-',
    passed: true,
    semester: 3,
    rank: 12
  },
  {
    id: 'RES-003',
    studentId: 'NS-2024-004',
    examId: 'EX-001',
    subject: 'Adult Nursing',
    marks: 41,
    grade: 'D',
    passed: false,
    semester: 2
  }
];
