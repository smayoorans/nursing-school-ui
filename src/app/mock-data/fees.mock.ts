import { FeeRecord } from '../models/fee.model';

export const mockFees: FeeRecord[] = [
  {
    studentId: 'NS-2024-001',
    semester: 4,
    totalFee: 120000,
    paidAmount: 120000,
    dueDate: '2026-03-31',
    status: 'Paid',
    paymentHistory: [
      { id: 'PAY-001', amount: 70000, paidOn: '2026-02-01', method: 'Bank Transfer' },
      { id: 'PAY-002', amount: 50000, paidOn: '2026-03-01', method: 'Card' }
    ]
  },
  {
    studentId: 'NS-2024-002',
    semester: 3,
    totalFee: 110000,
    paidAmount: 60000,
    dueDate: '2026-03-15',
    status: 'Partially Paid',
    paymentHistory: [{ id: 'PAY-003', amount: 60000, paidOn: '2026-02-10', method: 'Cash' }]
  },
  {
    studentId: 'NS-2024-003',
    semester: 6,
    totalFee: 130000,
    paidAmount: 0,
    dueDate: '2026-02-28',
    status: 'Overdue',
    paymentHistory: []
  },
  {
    studentId: 'NS-2024-004',
    semester: 2,
    totalFee: 100000,
    paidAmount: 0,
    dueDate: '2026-04-30',
    status: 'Pending',
    paymentHistory: []
  }
];
