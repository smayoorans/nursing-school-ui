import { Injectable } from '@angular/core';
import { AppNotification } from '../../models/notification.model';
import { mockNotifications } from '../../mock-data/notifications.mock';
import { BaseStoreService } from './base-store.service';

@Injectable({ providedIn: 'root' })
export class NotificationService extends BaseStoreService<AppNotification> {
  protected storageKey = 'nursing_notifications';
  readonly notifications = this.data();

  constructor() {
    super(mockNotifications);
  }

  markAsRead(id: string): void {
    this.setData(
      this.notifications().map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  }

  unreadCount(): number {
    return this.notifications().filter((item) => !item.read).length;
  }
}
