import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  animations: [
    trigger('cardIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px) scale(.97)' }),
        animate('500ms cubic-bezier(.2,.8,.2,1)', style({ opacity: 1, transform: 'none' }))
      ])
    ]),
    trigger('errSlide', [
      transition(':enter', [style({ opacity: 0, transform: 'translateY(-6px)' }),
        animate('220ms ease-out', style({ opacity: 1, transform: 'none' }))])
    ])
  ],
  template: `
  <div class="container" style="max-width:460px">
    <div class="card border-0 p-4 p-md-5" [@cardIn]
         style="border-radius:18px;box-shadow:var(--shadow-md);background:#fff">
      <h2 class="fw-bold mb-1">Welcome back</h2>
      <p class="text-muted mb-4">Sign in to continue shopping</p>

      <form [formGroup]="form" (ngSubmit)="submit()" [class.shake]="shake()">
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input type="email" class="form-control form-control-lg" formControlName="email" autocomplete="email">
          @if (showErr('email')) {
            <small class="text-danger d-block mt-1" [@errSlide]>
              {{ form.controls.email.errors?.['required'] ? 'Email is required' : 'Enter a valid email' }}
            </small>
          }
        </div>
        <div class="mb-3">
          <label class="form-label">Password</label>
          <input type="password" class="form-control form-control-lg" formControlName="password" autocomplete="current-password">
          @if (showErr('password')) {
            <small class="text-danger d-block mt-1" [@errSlide]>Password is required (min 6 chars)</small>
          }
        </div>

        <button type="submit" class="btn btn-brand w-100 py-2 mt-2" [disabled]="loading()" (click)="ripple($event)">
          {{ loading() ? 'Signing in…' : 'Sign In' }}
        </button>
        <p class="text-center text-muted small mt-3 mb-0">
          Demo: <code>demo&#64;aura.com</code> / <code>demo1234</code>
        </p>
      </form>
    </div>
  </div>
  `
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private cart = inject(CartService);
  private router = inject(Router);
  private toast = inject(ToastService);

  loading = signal(false);
  shake = signal(false);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  showErr(c: 'email'|'password') {
    const ctl = this.form.controls[c]; return ctl.invalid && (ctl.touched || ctl.dirty);
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.shake.set(true); setTimeout(() => this.shake.set(false), 500);
      return;
    }
    this.loading.set(true);
    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).subscribe({
      next: () => {
        this.toast.success('Welcome back!');
        this.cart.load().subscribe({ next: () => this.router.navigate(['/products']),
                                     error: () => this.router.navigate(['/products']) });
      },
      error: (e) => {
        this.loading.set(false);
        this.shake.set(true); setTimeout(() => this.shake.set(false), 500);
        this.toast.error(e.error?.message || 'Login failed');
      }
    });
  }

  ripple(ev: MouseEvent) {
    const btn = ev.currentTarget as HTMLElement;
    const c = document.createElement('span');
    const d = Math.max(btn.clientWidth, btn.clientHeight);
    c.className = 'ripple';
    c.style.width = c.style.height = `${d}px`;
    c.style.left = `${ev.clientX - btn.getBoundingClientRect().left - d/2}px`;
    c.style.top  = `${ev.clientY - btn.getBoundingClientRect().top - d/2}px`;
    btn.appendChild(c); setTimeout(() => c.remove(), 600);
  }
}
