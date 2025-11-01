import { Component } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { NavbarComponent } from './components/cliente/navbar/navbar.component';
import { FooterComponent } from './components/cliente/footer/footer.component';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, NgIf],
  template: `
    <app-navbar *ngIf="showClienteNavbar"></app-navbar>
    <router-outlet></router-outlet>
    <app-footer *ngIf="showClienteNavbar"></app-footer>
  `
})
export class AppComponent {
  showClienteNavbar = false;

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        const url = event.urlAfterRedirects;

        // 🔹 Solo mostrar en rutas que comiencen con "/cliente"
        this.showClienteNavbar = url.startsWith('/cliente');
        console.log('Ruta actual:', url, '| Mostrar navbar:', this.showClienteNavbar);
      });
  }
}
