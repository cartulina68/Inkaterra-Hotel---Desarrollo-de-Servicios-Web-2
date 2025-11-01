import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ReservaService } from '../../../../services/reserva.service';
import { ClienteService } from '../../../../services/cliente.service';
import { HabitacionService } from '../../../../services/habitacion.service';
import { AuthService } from '../../../../services/auth.service';

@Component({
  selector: 'app-reservas-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './reservas-list.component.html',
  styleUrls: ['./reservas-list.component.css']
})
export class ReservasListComponent implements OnInit {
  reservas: any[] = [];
  usuario: { name?: string; email?: string } | null = null;

  constructor(
    private reservaService: ReservaService,
    private clienteService: ClienteService,
    private habitacionService: HabitacionService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getCurrentUser();
    this.authService.usuario$.subscribe(user => this.usuario = user);

    this.loadReservas();
  }

  /** Carga todas las reservas */
  loadReservas(): void {
  this.reservaService.list().subscribe({
    next: (res) => {
      // ⚡ res ya es un array, no hay .data
      this.reservas = res; 
      console.log('✅ Reservas cargadas:', this.reservas);
      this.enriquecerReservas();
    },
    error: (err) => {
      console.error('❌ Error al cargar reservas:', err);
      alert('Error al cargar reservas');
    }
  });
}


  /** Agrega nombres de cliente y habitación a cada reserva */
enriquecerReservas(): void {
  this.reservas.forEach(r => {
    // Cliente
    if (r.clienteid) {
      this.clienteService.find(r.clienteid).subscribe({
        next: cli => {
          r.clienteNombre = cli.nombre;
          r.clienteApellido = cli.apellido;
          r.clienteDni = cli.dni;
          r.clienteTelefono = cli.telefono;
        },
        error: () => {
          r.clienteNombre = 'Desconocido';
          r.clienteApellido = '---';
          r.clienteDni = '---';
          r.clienteTelefono = '---';
        }
      });
    } else {
      r.clienteNombre = 'Desconocido';
      r.clienteApellido = '---';
      r.clienteDni = '---';
      r.clienteTelefono = '---';
    }

    // Habitación
    if (r.habitacionid) {
      this.habitacionService.find(r.habitacionid).subscribe({
        next: hab => r.habitacionNombre = `${hab.tipo} (${hab.numerohabitacion})`,
        error: () => r.habitacionNombre = 'Desconocida'
      });
    } else {
      r.habitacionNombre = 'Desconocida';
    }
  });
}


  /** Elimina una reserva y refresca la lista */
  eliminar(id: number): void {
    if (!confirm('¿Eliminar reserva?')) return;

    this.reservaService.delete(id).subscribe({
      next: () => {
        alert('Reserva eliminada ✅');
        this.loadReservas(); // Refrescar lista
      },
      error: (err) => {
        console.error('❌ Error al eliminar reserva:', err);
        alert('No se pudo eliminar la reserva.');
      }
    });
  }

  /** Cierra sesión */
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
