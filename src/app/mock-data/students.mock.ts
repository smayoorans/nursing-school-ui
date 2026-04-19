import { Student } from '../models/student.model';

export const mockStudents: Student[] = [
  {
    id: 'NS-2024-001',
    firstName: 'Kavitha',
    lastName: 'Arulanantham',
    gender: 'Female',
    dateOfBirth: '2003-07-15',
    address: '12 Lake View, Colombo',
    phone: '+94 71 123 4567',
    email: 'kavitha.arulanantham@ns.edu',
    enrollmentDate: '2024-01-10',
    program: 'BSc Nursing',
    semester: 4,
    guardianName: 'Arulanantham Sivarajah',
    guardianContact: '+94 77 987 1234',
    status: 'Active'
  },
  {
    id: 'NS-2024-002',
    firstName: 'Tharshan',
    lastName: 'Ketheeswaran',
    gender: 'Male',
    dateOfBirth: '2002-11-04',
    address: '88 Temple Road, Kandy',
    phone: '+94 72 303 1122',
    email: 'tharshan.ketheeswaran@ns.edu',
    enrollmentDate: '2023-09-03',
    program: 'Diploma in Midwifery',
    semester: 3,
    guardianName: 'Vasanthi Ketheeswaran',
    guardianContact: '+94 76 221 3321',
    status: 'On Leave'
  },
  {
    id: 'NS-2024-003',
    firstName: 'Nivetha',
    lastName: 'Shanmugan',
    gender: 'Female',
    dateOfBirth: '2001-03-21',
    address: '4 Palm Avenue, Galle',
    phone: '+94 75 555 1122',
    email: 'nivetha.shanmugan@ns.edu',
    enrollmentDate: '2022-01-14',
    program: 'BSc Nursing',
    semester: 6,
    guardianName: 'Sakthivel Shanmugan',
    guardianContact: '+94 70 111 7788',
    status: 'Graduated'
  },
  {
    id: 'NS-2024-004',
    firstName: 'Madhushan',
    lastName: 'Kanagaratnam',
    gender: 'Male',
    dateOfBirth: '2003-01-30',
    address: '21 Green Street, Kurunegala',
    phone: '+94 78 989 2255',
    email: 'madhushan.k@ns.edu',
    enrollmentDate: '2024-02-18',
    program: 'BSc Nursing',
    semester: 2,
    guardianName: 'Kanagaratnam Selvarani',
    guardianContact: '+94 71 778 9900',
    status: 'Active'
  }
];
