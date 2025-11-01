import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  usuario: { name?: string; email?: string } | null = null;

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void {
    // Obtener usuario actual desde el AuthService
    this.usuario = this.authService.getCurrentUser();
    
    // Suscribirse a cambios si AuthService tiene observables
    this.authService.usuario$.subscribe(user => {
      this.usuario = user;
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
