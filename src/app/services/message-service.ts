import { Service, signal } from "@angular/core";

@Service()
export class MessageService {
  private readonly _message = signal<string | null>(null);
  message = this._message.asReadonly();
  private timerId: ReturnType<typeof setTimeout> | null = null;
  show(text: string, delay = 3000) {
    this.clearTimer();
    this._message.set(text);
    this.timerId = setTimeout(() => {
      this.close();
    }, delay);
  }
  close() {
    this.clearTimer();
    this._message.set(null);
  }
  private clearTimer() {
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
}
