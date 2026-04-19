import { Injectable, computed } from '@angular/core';
import { FeeRecord, PaymentRecord } from '../../models/fee.model';
import { mockFees } from '../../mock-data/fees.mock';
import { BaseStoreService } from './base-store.service';

@Injectable({ providedIn: 'root' })
export class FeeService extends BaseStoreService<FeeRecord> {
  protected storageKey = 'nursing_fees';
  readonly fees = this.data();

  readonly pendingAmount = computed(() =>
    this.fees().reduce((total, row) => total + Math.max(row.totalFee - row.paidAmount, 0), 0)
  );

  constructor() {
    super(mockFees);
  }

  getByStudentId(studentId: string): FeeRecord | undefined {
    return this.fees().find((fee) => fee.studentId === studentId);
  }

  recordPayment(studentId: string, payment: PaymentRecord): void {
    const updated = this.fees().map((fee) => {
      if (fee.studentId !== studentId) {
        return fee;
      }

      const paidAmount = Math.min(fee.totalFee, fee.paidAmount + payment.amount);
      const remaining = fee.totalFee - paidAmount;

      return {
        ...fee,
        paidAmount,
        status: remaining <= 0 ? 'Paid' : 'Partially Paid',
        paymentHistory: [payment, ...fee.paymentHistory]
      } as FeeRecord;
    });

    this.setData(updated);
  }
}
