import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ConfirmService {
  isOpen = signal(false);
  message = signal('');
  private resolveFn?: (result: boolean) => void;

  ask(message: string): Promise<boolean> {
    this.message.set(message);
    this.isOpen.set(true);
    return new Promise((resolve) => {
      this.resolveFn = resolve;
    });
  }

  respond(choice: boolean) {
    this.isOpen.set(false);
    this.resolveFn?.(choice);
  }
}

