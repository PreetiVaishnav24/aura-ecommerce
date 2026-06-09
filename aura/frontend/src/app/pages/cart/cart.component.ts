import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { fadeSlide, countPulse } from '../../animations/route.animations';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  animations: [fadeSlide, countPulse],
  template: `
  <div class="container">
    <h1 class="fw-bold mb-4">Your Cart</h1>

    @if (loading()) {
      <div class="skeleton" style="height:120px"></div>
    } @else if (cart.cart().items.length === 0) {
      <div class="text-center py-5">
        <p class="text-muted">Your cart is empty.</p>
        <a routerLink="/products" class="btn btn-brand mt-2">Browse products</a>
      </div>
    } @else {
      <div class="row g-4">
        <div class="col-lg-8">
          @for (item of cart.cart().items; track item._id) {
            <div class="card border-0 mb-3 p-3" [@fadeSlide]
                 style="border-radius:14px;box-shadow:var(--shadow-sm);background:#fff">
              <div class="d-flex align-items-center gap-3">
                <img [src]="item.product.image" [alt]="item.product.name"
                     style="width:90px;height:90px;object-fit:cover;border-radius:10px">
                <div class="flex-grow-1">
                  <h6 class="fw-semibold mb-1">{{ item.product.name }}</h6>
                  <div class="price small">\${{ item.product.price | number:'1.2-2' }}</div>
                </div>
                <div class="d-flex align-items-center gap-2">
                  <button class="btn btn-sm btn-outline-secondary" (click)="setQty(item, item.quantity - 1)">−</button>
                  <span class="px-2 fw-semibold" [@countPulse]="item.quantity">{{ item.quantity }}</span>
                  <button class="btn btn-sm btn-outline-secondary" (click)="setQty(item, item.quantity + 1)">+</button>
                </div>
                <div class="text-end ms-3" style="min-width:80px">
                  <strong>\${{ (item.product.price * item.quantity) | number:'1.2-2' }}</strong>
                </div>
                <button class="btn btn-sm btn-link text-danger ms-2" (click)="remove(item._id)">✕</button>
              </div>
            </div>
          }
        </div>

        <div class="col-lg-4">
          <div class="card border-0 p-4" style="border-radius:14px;box-shadow:var(--shadow-md);background:#fff;position:sticky;top:90px">
            <h5 class="fw-bold mb-3">Order Summary</h5>
            <div class="d-flex justify-content-between mb-2">
              <span class="text-muted">Items</span><span>{{ cart.count() }}</span>
            </div>
            <div class="d-flex justify-content-between mb-3">
              <span class="text-muted">Subtotal</span>
              <strong [@countPulse]="cart.total()">\${{ cart.total() | number:'1.2-2' }}</strong>
            </div>
            <hr>
            <div class="d-flex justify-content-between mb-3">
              <strong>Total</strong>
              <strong class="price h5 mb-0" [@countPulse]="cart.total()">\${{ cart.total() | number:'1.2-2' }}</strong>
            </div>
            <a routerLink="/checkout" class="btn btn-brand w-100 py-2">Proceed to Checkout</a>
          </div>
        </div>
      </div>
    }
  </div>
  `
})
export class CartComponent {
  cart = inject(CartService);
  private toast = inject(ToastService);
  loading = signal(true);

  constructor() {
    this.cart.load().subscribe({
      next: () => this.loading.set(false),
      error: () => { this.loading.set(false); this.toast.error('Failed to load cart'); }
    });
  }
  setQty(item: any, q: number) {
    if (q < 1) return;
    this.cart.updateQty(item.product._id, q).subscribe();
  }
  remove(id: string) {
    this.cart.remove(id).subscribe({
      next: () => this.toast.success('Item removed'),
      error: () => this.toast.error('Could not remove')
    });
  }
}
