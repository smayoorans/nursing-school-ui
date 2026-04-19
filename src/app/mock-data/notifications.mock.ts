import { AppNotification } from '../models/notification.model';

export const mockNotifications: AppNotification[] = [
  {
    id: 'NOTIF-001',
    type: 'material',
    title: 'New material uploaded',
    message: 'Infection Control Handbook was uploaded for Semester 4.',
    createdAt: '2026-04-18T08:30:00',
    read: false
  },
  {
    id: 'NOTIF-002',
    type: 'exam',
    title: 'Upcoming exam reminder',
    message: 'Adult Care Midterm starts on May 10, 2026.',
    createdAt: '2026-04-18T11:15:00',
    read: false
  },
  {
    id: 'NOTIF-003',
    type: 'fee',
    title: 'Fee due alert',
    message: 'Two student fee records are pending this month.',
    createdAt: '2026-04-17T16:20:00',
    read: true
  },
  {
    id: 'NOTIF-004',
    type: 'result',
    title: 'Results published',
    message: 'Midwifery quiz results are now available.',
    createdAt: '2026-04-16T09:40:00',
    read: true
  }
];
