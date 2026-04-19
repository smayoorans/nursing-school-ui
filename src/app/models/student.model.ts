export type UserRole = 'Admin' | 'Teacher' | 'Student' | 'Staff';

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  gender: 'Male' | 'Female' | 'Other';
  dateOfBirth: string;
  address: string;
  phone: string;
  email: string;
  enrollmentDate: string;
  program: string;
  semester: number;
  guardianName: string;
  guardianContact: string;
  status: 'Active' | 'On Leave' | 'Graduated' | 'Suspended';
}
