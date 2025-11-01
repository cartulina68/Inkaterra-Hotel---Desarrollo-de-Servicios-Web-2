import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HabitacionService } from '../../../../services/habitacion.service';

@Component({
  selector: 'app-habitacion-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './habitacion-form.component.html',
  styleUrls: ['./habitacion-form.component.css'] // 🔹 Asegúrate de agregar esto
})
export class HabitacionFormComponent implements OnInit {
  habitacion: any = {};
  cargando = false;

  constructor(
    private habitacionService: HabitacionService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.habitacionService.find(+id).subscribe({
        next: (res) => (this.habitacion = res),
        error: () => alert('Error al cargar habitación')
      });
    }
  }

  // 📤 Manejo de imagen
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.cargando = true;
      this.habitacionService.uploadImage(file).subscribe({
        next: (url: string) => {
          this.habitacion.imagen = url;
          this.cargando = false;
          alert('Imagen subida correctamente');
        },
        error: () => {
          this.cargando = false;
          alert('Error al subir la imagen');
        }
      });
    }
  }

  guardar(): void {
    if (this.habitacion.id) {
      this.habitacionService.update(this.habitacion.id, this.habitacion).subscribe({
        next: () => {
          alert('Habitación actualizada correctamente');
          this.router.navigate(['/admin/habitaciones']);
        },
        error: () => alert('Error al actualizar habitación')
      });
    } else {
      this.habitacionService.create(this.habitacion).subscribe({
        next: () => {
          alert('Habitación registrada correctamente');
          this.router.navigate(['/admin/habitaciones']);
        },
        error: () => alert('Error al registrar habitación')
      });
    }
  }
}
