import { Component } from '@angular/core';
@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
  <footer class="py-4 mt-5" style="background:#0f172a;color:#cbd5e1">
    <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
      <div><strong style="color:#fff">Aura</strong> E-Commerce &copy; {{ year }}</div>
      <small class="text-secondary">Built with Angular 17 · Node.js · MongoDB</small>
    </div>
  </footer>
  `
})
export class FooterComponent { year = new Date().getFullYear(); }
