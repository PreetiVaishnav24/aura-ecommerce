import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { countPulse } from '../../animations/route.animations';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  animations: [countPulse],
  template: `
  <nav class="navbar navbar-expand-lg sticky-top" style="background:#fff;border-bottom:1px solid var(--border);box-shadow:var(--shadow-sm)">
    <div class="container">
      <a class="navbar-brand fw-bold" routerLink="/" style="font-size:1.4rem">
        <span style="background:linear-gradient(135deg,var(--brand),var(--brand-2));-webkit-background-clip:text;-webkit-text-fill-color:transparent">Aura</span>
        <span class="text-dark">Store</span>
      </a>
      <button class="navbar-toggler" type="button" (click)="open=!open">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" [class.show]="open">
        <ul class="navbar-nav me-auto">
          <li class="nav-item"><a class="nav-link" routerLink="/products" routerLinkActive="fw-semibold">Products</a></li>
          <li class="nav-item"><a class="nav-link" routerLink="/cart" routerLinkActive="fw-semibold">Cart</a></li>
        </ul>
        <div class="d-flex align-items-center gap-3">
          <a routerLink="/cart" class="position-relative text-dark text-decoration-none" aria-label="Cart">
            🛒
            @if (cart.count() > 0) {
              <span class="badge rounded-pill position-absolute top-0 start-100 translate-middle"
                    style="background:var(--brand)" [@countPulse]="cart.count()">{{ cart.count() }}</span>
            }
          </a>
          @if (auth.user(); as u) {
            <span class="text-muted small d-none d-md-inline">Hi, {{ u.name }}</span>
            <button class="btn btn-sm btn-outline-secondary" (click)="logout()">Logout</button>
          } @else {
            <a routerLink="/login" class="btn btn-brand btn-sm">Login</a>
          }
        </div>
      </div>
    </div>
  </nav>
  `
})
export class NavbarComponent {
  auth = inject(AuthService);
  cart = inject(CartService);
  private router = inject(Router);
  open = false;
  constructor() {
    if (this.auth.isAuthed()) this.cart.load().subscribe({ error: () => {} });
  }
  logout() { this.auth.logout(); this.cart.clearLocal(); this.router.navigate(['/login']); }
}
