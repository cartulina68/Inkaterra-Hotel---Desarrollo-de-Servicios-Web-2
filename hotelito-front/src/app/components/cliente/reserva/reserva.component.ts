import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

declare var bootstrap: any;

@Component({
  selector: 'app-reserva',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reserva.component.html',
  styleUrls: ['./reserva.component.css']
})
export class ReservaComponent implements OnInit {

  habitacion: any = null;

  reserva: any = {
    nombreCliente: '',
    apellidoCliente: '',
    email: '',
    telefono: '',
    fechaEntrada: '',
    fechaSalida: '',
    cantidadPersonas: 1
  };

  total: number = 0;
  cargando = true;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    const reservaGuardada = localStorage.getItem('reservaTemporal');
    if (!reservaGuardada) {
      alert('⚠️ No hay información de reserva. Volviendo al inicio.');
      this.router.navigate(['/cliente/inicio']);
      return;
    }
    const data = JSON.parse(reservaGuardada);
    this.habitacion = data.habitacion || null;
    this.reserva.fechaEntrada = data.fechainicio;
    this.reserva.fechaSalida = data.fechafin;
    this.total = data.total || 0;
    this.cargando = false;
  }

  calcularTotal() {
    if (this.reserva.fechaEntrada && this.reserva.fechaSalida) {
      const entrada = new Date(this.reserva.fechaEntrada);
      const salida = new Date(this.reserva.fechaSalida);
      const diffTime = salida.getTime() - entrada.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      this.total = diffDays > 0 ? diffDays * this.habitacion.preciopornoche : 0;
    }
  }

  enviarReserva() {
    if (!this.reserva.fechaEntrada || !this.reserva.fechaSalida) {
      alert('Por favor, selecciona las fechas de entrada y salida.');
      return;
    }

    const reservaFinal = {
      fechainicio: this.reserva.fechaEntrada,
      fechafin: this.reserva.fechaSalida,
      estado: 'Pendiente',
      total: this.total,
      nombre: this.reserva.nombreCliente,
      apellido: this.reserva.apellidoCliente,
      email: this.reserva.email,
      telefono: this.reserva.telefono,
      cantidadPersonas: this.reserva.cantidadPersonas,
      habitacionid: this.habitacion.id,
      clienteid: null // null para crear cliente nuevo
    };

    console.log('🟢 Enviando reserva:', reservaFinal);

    this.http.post('http://localhost:8060/reserva/create', reservaFinal).subscribe({
      next: () => {
        const modalElement = document.getElementById('reservaConfirmadaModal');
        if (modalElement) {
          const modal = new bootstrap.Modal(modalElement);
          modal.show();
        }
        localStorage.removeItem('reservaTemporal');
      },
      error: (err) => {
        console.error('❌ Error al enviar reserva:', err);
        alert('No se pudo realizar la reserva. Intente nuevamente.');
      }
    });
  }
}
