import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { ToastService } from './services/toast.service';
import { CommonModule } from '@angular/common';
import { routeFade } from './animations/route.animations';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent, FooterComponent],
  animations: [routeFade],
  template: `
    <app-navbar />
    <main class="min-vh-100 py-4" [@routeFade]="o.isActivated ? o.activatedRoute : ''">
      <router-outlet #o="outlet" />
    </main>
    <app-footer />

    <div class="toast-host">
      @for (t of toast.toasts(); track t.id) {
        <div class="toast-item" [class.success]="t.type==='success'" [class.error]="t.type==='error'">
          {{ t.message }}
        </div>
      }
    </div>
  `
})
export class AppComponent {
  toast = inject(ToastService);
}
