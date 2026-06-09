import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cart } from '../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/cart`;
  cart = signal<Cart>({ items: [] });
  count = computed(() => this.cart().items.reduce((s, i) => s + i.quantity, 0));
  total = computed(() => this.cart().items.reduce((s, i) => s + i.quantity * (i.product?.price || 0), 0));

  load() { return this.http.get<Cart>(this.api).pipe(tap(c => this.cart.set(c))); }
  add(productId: string, quantity = 1) {
    return this.http.post<Cart>(this.api, { productId, quantity }).pipe(tap(c => this.cart.set(c)));
  }
  updateQty(productId: string, quantity: number) {
    return this.http.post<Cart>(this.api, { productId, quantity }).pipe(tap(c => this.cart.set(c)));
  }
  remove(itemId: string) {
    return this.http.delete<Cart>(`${this.api}/${itemId}`).pipe(tap(c => this.cart.set(c)));
  }
  clearLocal() { this.cart.set({ items: [] }); }
}
