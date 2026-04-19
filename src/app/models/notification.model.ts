export interface AppNotification {
  id: string;
  type: 'material' | 'exam' | 'fee' | 'result';
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}
