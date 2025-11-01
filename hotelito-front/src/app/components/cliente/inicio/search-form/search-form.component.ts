import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../services/auth.service';

@Component({
  selector: 'app-search-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-form.component.html',
  styleUrls: ['./search-form.component.css']
})
export class SearchFormComponent implements OnInit {
  habitaciones: any[] = [];
  habitacionSeleccionada: any = null;
  usuario: any = null;

  reserva = {
    fechainicio: '',
    fechafin: '',
    estado: 'pendiente',
    total: 0,
    habitacion: { id: 0 },
    cliente: { idcliente: 0 }
  };

  constructor(
    private http: HttpClient,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    // ✅ Cargar usuario logueado
    this.usuario = this.authService.getCurrentUser();
    if (this.usuario) {
      this.reserva.cliente.idcliente = this.usuario.id; // Ajusta según tu backend
    }

    // ✅ Cargar habitación guardada (si viene desde “Reservar”)
    const reservaTemporal = localStorage.getItem('reservaTemporal');
    if (reservaTemporal) {
      const temp = JSON.parse(reservaTemporal);
      this.habitacionSeleccionada = temp.habitacion;
      this.reserva.habitacion.id = temp.habitacion.id;
    }

    // ✅ Cargar habitaciones desde backend
    this.cargarHabitaciones();
  }

  cargarHabitaciones() {
    this.http.get<any>('http://localhost:8091/habitaciones').subscribe({
      next: (response) => {
        this.habitaciones = response.data || response;
      },
      error: (err) => console.error('Error al cargar habitaciones:', err)
    });
  }

  calcularTotal() {
    const hab = this.habitaciones.find(h => h.id === +this.reserva.habitacion.id);
    const inicio = new Date(this.reserva.fechainicio);
    const fin = new Date(this.reserva.fechafin);

    if (hab && inicio && fin && fin > inicio) {
      const dias = (fin.getTime() - inicio.getTime()) / (1000 * 3600 * 24);
      this.reserva.total = Math.round(hab.preciopornoche * dias);
    } else {
      this.reserva.total = 0;
    }
  }

  reservar() {
  if (!this.usuario) {
    alert('⚠️ Debes iniciar sesión antes de reservar.');
    this.router.navigate(['/login']);
    return;
  }

  this.calcularTotal();

  if (!this.reserva.fechainicio || !this.reserva.fechafin || this.reserva.habitacion.id === 0) {
    alert('⚠️ Completa todos los campos antes de continuar.');
    return;
  }

  if (this.reserva.total <= 0) {
    alert('⚠️ Las fechas seleccionadas no son válidas.');
    return;
  }

  // ✅ Guardar los datos de la reserva temporal
  localStorage.setItem('reservaTemporal', JSON.stringify(this.reserva));

  // ✅ Redirigir a la página de confirmación de reserva
  this.router.navigate(['/cliente/reserva']);

  }
}
