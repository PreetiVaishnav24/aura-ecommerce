import { Injectable, signal } from '@angular/core';

export interface Toast { id: number; message: string; type: 'success'|'error'|'info'; }

@Injectable({ providedIn: 'root' })
export class ToastService {
  toasts = signal<Toast[]>([]);
  private id = 0;
  show(message: string, type: Toast['type'] = 'info', ms = 2500) {
    const t: Toast = { id: ++this.id, message, type };
    this.toasts.update(list => [...list, t]);
    setTimeout(() => this.toasts.update(l => l.filter(x => x.id !== t.id)), ms);
  }
  success(m: string) { this.show(m, 'success'); }
  error(m: string)   { this.show(m, 'error'); }
}
