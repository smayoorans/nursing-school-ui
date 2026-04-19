import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error';
  text: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly messages = signal<ToastMessage[]>([]);

  push(type: ToastMessage['type'], text: string): void {
    const message = { id: crypto.randomUUID(), type, text };
    this.messages.update((items) => [...items, message]);

    setTimeout(() => {
      this.messages.update((items) => items.filter((item) => item.id !== message.id));
    }, 2600);
  }
}
