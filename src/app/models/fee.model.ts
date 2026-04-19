export interface PaymentRecord {
  id: string;
  amount: number;
  paidOn: string;
  method: 'Cash' | 'Bank Transfer' | 'Card';
  note?: string;
}

export interface FeeRecord {
  studentId: string;
  semester: number;
  totalFee: number;
  paidAmount: number;
  dueDate: string;
  status: 'Paid' | 'Partially Paid' | 'Pending' | 'Overdue';
  paymentHistory: PaymentRecord[];
}
