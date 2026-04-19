import { Staff } from '../models/staff.model';

export const mockStaff: Staff[] = [
  {
    id: 'STF-001',
    fullName: 'Dr. Thivya Rajendran',
    role: 'Lecturer',
    department: 'Nursing Fundamentals',
    phone: '+94 71 555 1200',
    email: 'thivya.rajendran@ns.edu',
    joinedDate: '2021-08-11',
    status: 'Active'
  },
  {
    id: 'STF-002',
    fullName: 'Sutharsan Pathmanathan',
    role: 'Finance Officer',
    department: 'Accounts',
    phone: '+94 77 112 3456',
    email: 'sutharsan.p@ns.edu',
    joinedDate: '2020-05-09',
    status: 'Active'
  },
  {
    id: 'STF-003',
    fullName: 'Yalini Sivaruban',
    role: 'Teacher',
    department: 'Clinical Practice',
    phone: '+94 76 223 4500',
    email: 'yalini.s@ns.edu',
    joinedDate: '2022-03-01',
    status: 'On Leave'
  },
  {
    id: 'STF-004',
    fullName: 'Kajan Tharmalingam',
    role: 'Administrator',
    department: 'Student Affairs',
    phone: '+94 70 333 2100',
    email: 'kajan.t@ns.edu',
    joinedDate: '2019-01-15',
    status: 'Active'
  }
];
