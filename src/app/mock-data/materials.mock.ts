import { StudyMaterial } from '../models/material.model';

export const mockMaterials: StudyMaterial[] = [
  {
    id: 'MAT-001',
    title: 'Infection Control Handbook',
    description: 'Clinical checklist and standard operating guidelines.',
    subject: 'Clinical Practice',
    semester: 4,
    uploadedBy: 'Dr. Thivya Rajendran',
    uploadDate: '2026-04-10',
    fileType: 'PDF',
    resourceLink: '#'
  },
  {
    id: 'MAT-002',
    title: 'Maternal Care Case Studies',
    description: 'Case-based learning slides for ward rounds.',
    subject: 'Midwifery',
    semester: 3,
    uploadedBy: 'Yalini Sivaruban',
    uploadDate: '2026-04-12',
    fileType: 'PPT',
    resourceLink: '#'
  },
  {
    id: 'MAT-003',
    title: 'Basic Pharmacology Notes',
    description: 'Drug classes and dosage quick reference.',
    subject: 'Pharmacology',
    semester: 2,
    uploadedBy: 'Dr. Thivya Rajendran',
    uploadDate: '2026-04-15',
    fileType: 'DOCX',
    resourceLink: '#'
  }
];
