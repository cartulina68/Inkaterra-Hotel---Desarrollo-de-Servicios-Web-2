import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HabitacionService } from '../../../../services/habitacion.service';
import { AuthService } from '../../../../services/auth.service';

@Component({
  selector: 'app-habitaciones-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './habitaciones-list.component.html',
  styleUrls: ['./habitaciones-list.component.css']
})
export class HabitacionesListComponent implements OnInit {
  habitaciones: any[] = [];
  usuario: { name?: string; email?: string } | null = null;

  constructor(
    private habitacionService: HabitacionService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadHabitaciones();

    // Obtener usuario actual
    this.usuario = this.authService.getCurrentUser();
    this.authService.usuario$.subscribe(user => this.usuario = user);
  }

  loadHabitaciones(): void {
    this.habitacionService.list().subscribe({
      next: (data) => {
        console.log('✅ Habitaciones:', data);
        this.habitaciones = data;
      },
      error: (err) => {
        console.error('❌ Error al cargar habitaciones', err);
        alert('Error al cargar habitaciones');
      }
    });
  }

  editar(id: number): void {
    this.router.navigate(['/admin/habitaciones/editar', id]);
  }

  eliminar(id: number): void {
    if (confirm('¿Eliminar habitación?')) {
      this.habitacionService.delete(id).subscribe({
        next: () => this.loadHabitaciones(),
        error: () => alert('Error al eliminar habitación')
      });
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
