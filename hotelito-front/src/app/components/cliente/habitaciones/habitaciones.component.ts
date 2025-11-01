import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HabitacionService } from '../../../services/habitacion.service';
import { CardHComponent } from './card-h/card-h.component';
import { BannerHComponent } from './banner-h/banner-h.component';

export interface Habitacion {
  id?: number; // 👈 Hacemos opcional el id (para evitar el error del tipo)
  numerohabitacion: string;
  tipo: string;
  preciopornoche: number;
  estado: string;
  descripcion?: string;
  imagen?: string;
}

@Component({
  selector: 'app-habitaciones',
  templateUrl: './habitaciones.component.html',
  styleUrls: ['./habitaciones.component.css'],
  standalone: true,
  imports: [CommonModule, CardHComponent, BannerHComponent] // 👈 Asegúrate de tenerlo aquí
})
export class HabitacionesComponent implements OnInit {
  habitaciones: Habitacion[] = [];

  constructor(private habitacionService: HabitacionService) {}

  ngOnInit(): void {
    this.habitacionService.list().subscribe({
      next: (data) => {
        console.log('Habitaciones cargadas:', data);
        this.habitaciones = (data || []).map((h: any) => ({
          id: h.id,
          numerohabitacion: h.numerohabitacion,
          tipo: h.tipo,
          preciopornoche: h.preciopornoche,
          estado: h.estado,
          descripcion: h.descripcion,
          imagen: h.imagen || 'https://via.placeholder.com/280x200'
        }));
      },
      error: (err) => console.error('Error al cargar habitaciones', err)
    });
  }
}
