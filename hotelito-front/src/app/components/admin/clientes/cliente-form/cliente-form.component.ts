import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ClienteService } from '../../../../services/cliente.service';

@Component({
  selector: 'app-cliente-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cliente-form.component.html',
  styleUrls: ['./cliente-form.component.css']
})
export class ClienteFormComponent implements OnInit {
  cliente: any = {};

  constructor(
    private clienteService: ClienteService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.clienteService.find(+id).subscribe({
        next: (res) => {
          this.cliente = res;
          console.log('🟢 Cliente cargado:', res);
        },
        error: (err) => {
          console.error('❌ Error al cargar cliente:', err);
          alert('Error al cargar cliente');
        }
      });
    }
  }

  guardar(): void {
    const action = this.cliente.idcliente
      ? this.clienteService.update(this.cliente)
      : this.clienteService.create(this.cliente);

    action.subscribe({
      next: (res) => {
        console.log('✅ Cliente guardado:', res);
        alert('Cliente guardado correctamente ✅');
        this.router.navigate(['/admin/clientes']);
      },
      error: (err) => {
        console.error('❌ Error al guardar cliente:', err);
        alert('Error al guardar cliente');
      }
    });
  }
}
