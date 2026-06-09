import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { Product } from '../../models/product.model';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  animations: [
    trigger('pageIn', [
      transition(':enter', [style({ opacity: 0, transform: 'translateY(14px)' }),
        animate('420ms cubic-bezier(.2,.8,.2,1)', style({ opacity: 1, transform: 'none' }))])
    ])
  ],
  template: `
  <div class="container" [@pageIn]>
    @if (product(); as p) {
      <a routerLink="/products" class="text-muted small">&larr; Back to products</a>
      <div class="row g-4 g-md-5 mt-1">
        <div class="col-md-6">
          <div class="zoom-wrap"><img [src]="p.image" [alt]="p.name"></div>
        </div>
        <div class="col-md-6">
          <div class="text-muted small mb-1">{{ p.category }}</div>
          <h1 class="fw-bold">{{ p.name }}</h1>
          <div class="price h3 my-3">\${{ p.price | number:'1.2-2' }}</div>
          <p class="text-secondary" style="line-height:1.7">{{ p.description }}</p>
          <div class="d-flex gap-2 align-items-center my-4">
            <button class="btn btn-outline-secondary" (click)="qty = Math.max(1, qty-1)">−</button>
            <span class="px-3 fw-semibold">{{ qty }}</span>
            <button class="btn btn-outline-secondary" (click)="qty = qty+1">+</button>
          </div>
          <button class="btn btn-brand btn-lg" [disabled]="adding()" (click)="add()">
            {{ adding() ? 'Adding…' : 'Add to Cart' }}
          </button>
        </div>
      </div>
    } @else if (loading()) {
      <div class="row g-4">
        <div class="col-md-6"><div class="skeleton" style="aspect-ratio:1/1"></div></div>
        <div class="col-md-6">
          <div class="skeleton" style="height:32px;width:60%"></div>
          <div class="skeleton mt-3" style="height:24px;width:30%"></div>
          <div class="skeleton mt-4" style="height:14px"></div>
          <div class="skeleton mt-2" style="height:14px;width:90%"></div>
        </div>
      </div>
    } @else {
      <div class="text-center py-5 text-muted">Product not found.</div>
    }
  </div>
  `
})
export class ProductDetailsComponent {
  private route = inject(ActivatedRoute);
  private products = inject(ProductService);
  private cart = inject(CartService);
  private auth = inject(AuthService);
  private toast = inject(ToastService);
  private router = inject(Router);

  Math = Math;
  loading = signal(true);
  adding = signal(false);
  product = signal<Product | null>(null);
  qty = 1;

  constructor() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.products.get(id).subscribe({
      next: p => { this.product.set(p); this.loading.set(false); },
      error: () => { this.loading.set(false); }
    });
  }

  add() {
    const p = this.product(); if (!p) return;
    if (!this.auth.isAuthed()) { this.toast.error('Please log in first'); this.router.navigate(['/login']); return; }
    this.adding.set(true);
    this.cart.add(p._id, this.qty).subscribe({
      next: () => { this.adding.set(false); this.toast.success('Added to cart'); },
      error: () => { this.adding.set(false); this.toast.error('Could not add'); }
    });
  }
}
