import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface OrderPayload { customerName: string; address: string; mobile: string; }

@Injectable({ providedIn: 'root' })
export class OrderService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/orders`;
  create(payload: OrderPayload) { return this.http.post(this.api, payload); }
  list() { return this.http.get(this.api); }
}
