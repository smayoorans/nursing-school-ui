import { Signal, WritableSignal, signal } from '@angular/core';

export abstract class BaseStoreService<T> {
  protected abstract storageKey: string;
  protected readonly state: WritableSignal<T[]> = signal<T[]>([]);

  constructor(defaultData: T[]) {
    this.initialize(defaultData);
  }

  data(): Signal<T[]> {
    return this.state.asReadonly();
  }

  protected setData(next: T[]): void {
    this.state.set(next);
    localStorage.setItem(this.storageKey, JSON.stringify(next));
  }

  private initialize(defaultData: T[]): void {
    const cached = localStorage.getItem(this.storageKey);
    if (!cached) {
      this.state.set(defaultData);
      return;
    }

    try {
      this.state.set(JSON.parse(cached) as T[]);
    } catch {
      this.state.set(defaultData);
    }
  }
}
