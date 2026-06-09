import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { Product } from '../../models/product.model';
import { listStagger } from '../../animations/route.animations';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  animations: [listStagger],
  template: `
  <div class="container">
    <div class="d-flex flex-column flex-md-row align-items-md-end justify-content-between mb-4 gap-3">
      <div>
        <h1 class="fw-bold mb-1">Discover the collection</h1>
        <p class="text-muted mb-0">Curated everyday objects, designed with intent.</p>
      </div>
      <div class="d-flex gap-2" style="min-width:280px">
        <input type="text" class="form-control" placeholder="Search products…"
               [(ngModel)]="search" (ngModelChange)="onFilter()">
        <select class="form-select" [(ngModel)]="priceFilter" (ngModelChange)="onFilter()" style="max-width:160px">
          <option value="">All prices</option>
          <option value="0-50">Under $50</option>
          <option value="50-100">$50 – $100</option>
          <option value="100-200">$100 – $200</option>
          <option value="200-">Over $200</option>
        </select>
      </div>
    </div>

    @if (loading()) {
      <div class="row g-4">
        @for (i of [1,2,3,4,5,6,7,8]; track i) {
          <div class="col-6 col-md-4 col-lg-3">
            <div class="skeleton" style="aspect-ratio:1/1"></div>
            <div class="skeleton mt-2" style="height:18px;width:70%"></div>
            <div class="skeleton mt-2" style="height:14px;width:40%"></div>
          </div>
        }
      </div>
    } @else if (filtered().length === 0) {
      <div class="text-center py-5 text-muted">No products match your search.</div>
    } @else {
      <div class="row g-4" [@listStagger]="filtered().length">
        @for (p of filtered(); track p._id) {
          <div class="col-6 col-md-4 col-lg-3">
            <div class="card-product">
              <a [routerLink]="['/product', p._id]" class="img-wrap">
                <img [src]="p.image" [alt]="p.name" loading="lazy">
              </a>
              <div class="p-3 d-flex flex-column flex-grow-1">
                <a [routerLink]="['/product', p._id]" class="text-dark text-decoration-none">
                  <h6 class="mb-1 fw-semibold text-truncate">{{ p.name }}</h6>
                </a>
                <div class="text-muted small mb-2">{{ p.category }}</div>
                <div class="d-flex justify-content-between align-items-center mt-auto">
                  <span class="price">\${{ p.price | number:'1.2-2' }}</span>
                  <button class="btn btn-brand btn-sm" (click)="addToCart(p, $event)">Add</button>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
    }
  </div>
  `
})
export class ProductsComponent {
  private products = inject(ProductService);
  private cart = inject(CartService);
  private auth = inject(AuthService);
  private toast = inject(ToastService);
  private router = inject(Router);

  loading = signal(true);
  all = signal<Product[]>([]);
  search = '';
  priceFilter = '';

  filtered = computed(() => {
    let list = this.all();
    const q = this.search.trim().toLowerCase();
    if (q) list = list.filter(p => p.name.toLowerCase().includes(q));
    if (this.priceFilter) {
      const [min, max] = this.priceFilter.split('-').map(v => v === '' ? Infinity : Number(v));
      list = list.filter(p => p.price >= (min || 0) && p.price <= (max || Infinity));
    }
    return list;
  });

  constructor() {
    this.products.list().subscribe({
      next: (r) => { this.all.set(r); this.loading.set(false); },
      error: () => { this.loading.set(false); this.toast.error('Failed to load products'); }
    });
  }

  onFilter() { /* signal computed handles it */ }

  addToCart(p: Product, ev: MouseEvent) {
    ev.stopPropagation();
    if (!this.auth.isAuthed()) { this.toast.error('Please log in first'); this.router.navigate(['/login']); return; }
    this.cart.add(p._id, 1).subscribe({
      next: () => this.toast.success(`${p.name} added to cart`),
      error: () => this.toast.error('Could not add to cart')
    });
  }
}
