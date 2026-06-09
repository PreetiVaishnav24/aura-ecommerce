import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { ToastService } from '../../services/toast.service';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  animations: [
    trigger('pop', [
      transition(':enter', [style({ opacity: 0, transform: 'scale(.9)' }),
        animate('400ms cubic-bezier(.2,.8,.2,1)', style({ opacity: 1, transform: 'none' }))])
    ])
  ],
  template: `
  <div class="container">
    <h1 class="fw-bold mb-4">Checkout</h1>

    @if (success()) {
      <div class="text-center py-5" [@pop]>
        <svg class="checkmark" viewBox="0 0 52 52">
          <circle class="checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
          <path class="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
        </svg>
        <h3 class="fw-bold mt-3">Order placed!</h3>
        <p class="text-muted">Thank you for shopping with Aura. We'll email your confirmation shortly.</p>
        <a routerLink="/products" class="btn btn-brand mt-2">Continue shopping</a>
      </div>
    } @else {
      <div class="row g-4">
        <div class="col-lg-7">
          <form [formGroup]="form" (ngSubmit)="submit()" [class.shake]="shake()"
                class="card border-0 p-4" style="border-radius:14px;box-shadow:var(--shadow-sm);background:#fff">
            <h5 class="fw-bold mb-3">Delivery details</h5>
            <div class="mb-3">
              <label class="form-label">Customer Name</label>
              <input class="form-control" formControlName="customerName">
              @if (err('customerName')) { <small class="text-danger">Name is required</small> }
            </div>
            <div class="mb-3">
              <label class="form-label">Delivery Address</label>
              <textarea class="form-control" rows="3" formControlName="address"></textarea>
              @if (err('address')) { <small class="text-danger">Address is required</small> }
            </div>
            <div class="mb-4">
              <label class="form-label">Mobile Number</label>
              <input class="form-control" formControlName="mobile">
              @if (err('mobile')) { <small class="text-danger">Valid mobile number required (10–15 digits)</small> }
            </div>
            <button type="submit" class="btn btn-brand py-2" [disabled]="loading()">
              {{ loading() ? 'Placing order…' : 'Place Order' }}
            </button>
          </form>
        </div>

        <div class="col-lg-5">
          <div class="card border-0 p-4" style="border-radius:14px;box-shadow:var(--shadow-md);background:#fff">
            <h5 class="fw-bold mb-3">Order Summary</h5>
            @if (cart.cart().items.length === 0) {
              <p class="text-muted small">Your cart is empty. <a routerLink="/products">Browse</a></p>
            }
            @for (item of cart.cart().items; track item._id) {
              <div class="d-flex justify-content-between small mb-2">
                <span>{{ item.product.name }} × {{ item.quantity }}</span>
                <span>\${{ (item.product.price * item.quantity) | number:'1.2-2' }}</span>
              </div>
            }
            <hr>
            <div class="d-flex justify-content-between">
              <strong>Total</strong>
              <strong class="price">\${{ cart.total() | number:'1.2-2' }}</strong>
            </div>
          </div>
        </div>
      </div>
    }
  </div>
  `
})
export class CheckoutComponent {
  private fb = inject(FormBuilder);
  private orders = inject(OrderService);
  cart = inject(CartService);
  private toast = inject(ToastService);
  private router = inject(Router);

  loading = signal(false);
  success = signal(false);
  shake = signal(false);

  form = this.fb.nonNullable.group({
    customerName: ['', [Validators.required, Validators.minLength(2)]],
    address:      ['', [Validators.required, Validators.minLength(5)]],
    mobile:       ['', [Validators.required, Validators.pattern(/^\+?\d{10,15}$/)]]
  });

  constructor() { this.cart.load().subscribe({ error: () => {} }); }

  err(c: 'customerName'|'address'|'mobile') {
    const ctl = this.form.controls[c]; return ctl.invalid && (ctl.touched || ctl.dirty);
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.shake.set(true); setTimeout(() => this.shake.set(false), 500);
      return;
    }
    if (this.cart.cart().items.length === 0) {
      this.toast.error('Your cart is empty'); return;
    }
    this.loading.set(true);
    this.orders.create(this.form.getRawValue()).subscribe({
      next: () => {
        this.loading.set(false); this.success.set(true);
        this.cart.clearLocal();
        this.toast.success('Order placed!');
      },
      error: (e) => {
        this.loading.set(false);
        this.toast.error(e.error?.message || 'Order failed');
      }
    });
  }
}
