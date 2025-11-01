import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Habitacion } from '../habitaciones.component';

@Component({
  selector: 'app-card-h',
  templateUrl: './card-h.component.html',
  styleUrls: ['./card-h.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class CardHComponent {
  @Input() habitacion!: Habitacion;

  constructor(private router: Router) {}

  reservar() {
    localStorage.setItem('reservaTemporal', JSON.stringify({ habitacion: this.habitacion }));
    this.router.navigate(['/cliente/reserva']);
  }
}
