import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ReservaService } from '../../../../services/reserva.service';
import { ClienteService } from '../../../../services/cliente.service';
import { HabitacionService } from '../../../../services/habitacion.service';

@Component({
  selector: 'app-reserva-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './reserva-form.component.html',
  styleUrls: ['./reserva-form.component.css']
})
export class ReservaFormComponent implements OnInit {
  reserva: any = {};
  clientes: any[] = [];
  habitaciones: any[] = [];
  precioHabitacion: number = 0;
  crearClienteNuevo: boolean = false;

  constructor(
    private reservaService: ReservaService,
    private clienteService: ClienteService,
    private habitacionService: HabitacionService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Cargar clientes
    this.clienteService.list().subscribe({
      next: (res) => (this.clientes = res),
      error: (err) => console.error('Error al cargar clientes:', err)
    });

    // Cargar habitaciones
    this.habitacionService.list().subscribe({
      next: (res) => (this.habitaciones = res),
      error: (err) => console.error('Error al cargar habitaciones:', err)
    });

    // Si hay ID en la URL, cargar reserva
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.reservaService.find(+id).subscribe({
        next: (res) => {
          this.reserva = res;
          if (res.clienteid) this.crearClienteNuevo = false;
          console.log('🟢 Reserva cargada:', res);
        },
        error: (err) => alert('Error al cargar reserva')
      });
    }
  }

  // Actualiza precio según habitación
  onHabitacionChange(): void {
    const hab = this.habitaciones.find(h => h.id === +this.reserva.habitacionid);
    if (hab) {
      this.precioHabitacion = hab.preciopornoche;
      this.calcularTotal();
    }
  }

  // Calcular total según fechas
  calcularTotal(): void {
    if (this.reserva.fechainicio && this.reserva.fechafin && this.precioHabitacion) {
      const fechaInicio = new Date(this.reserva.fechainicio);
      const fechaFin = new Date(this.reserva.fechafin);
      const diff = (fechaFin.getTime() - fechaInicio.getTime()) / (1000 * 3600 * 24);
      const noches = diff > 0 ? diff : 0;
      this.reserva.total = this.precioHabitacion * noches;
    }
  }

  // Guardar reserva
  guardar(): void {
    let reservaFinal: any = {
      fechainicio: this.reserva.fechainicio,
      fechafin: this.reserva.fechafin,
      estado: this.reserva.estado || 'Pendiente',
      total: this.reserva.total,
      habitacionid: +this.reserva.habitacionid
    };

    if (this.crearClienteNuevo) {
      // Datos del cliente nuevo
      reservaFinal.nombre = this.reserva.nombre;
      reservaFinal.apellido = this.reserva.apellido;
      reservaFinal.dni = this.reserva.dni;
      reservaFinal.email = this.reserva.email;
      reservaFinal.telefono = this.reserva.telefono;
    } else {
      reservaFinal.clienteid = +this.reserva.clienteid;
    }

    const action = this.reserva.reservaid
      ? this.reservaService.update(reservaFinal)
      : this.reservaService.create(reservaFinal);

    action.subscribe({
      next: () => {
        alert('✅ Reserva guardada correctamente');
        this.router.navigate(['/admin/reservas']);
      },
      error: (err) => {
        console.error('❌ Error al guardar reserva:', err);
        alert('Error al guardar reserva');
      }
    });
  }
}
