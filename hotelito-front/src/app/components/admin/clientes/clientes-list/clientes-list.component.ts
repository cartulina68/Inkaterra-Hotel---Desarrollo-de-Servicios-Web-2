import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ClienteService } from '../../../../services/cliente.service';
import { AuthService } from '../../../../services/auth.service';

@Component({
  selector: 'app-clientes-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './clientes-list.component.html',
  styleUrls: ['./clientes-list.component.css']
})
export class ClientesListComponent implements OnInit {

  clientes: any[] = [];
  usuario: { name?: string; email?: string } | null = null;

  constructor(
    private clienteService: ClienteService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // 🔹 Cargar lista de clientes
    this.loadClientes();

    // 🔹 Obtener usuario actual desde AuthService
    this.usuario = this.authService.getCurrentUser();

    // 🔹 Escuchar cambios si AuthService tiene observable de usuario
    this.authService.usuario$.subscribe(user => {
      this.usuario = user;
    });
  }

  // 🧾 Cargar clientes
  loadClientes(): void {
    this.clienteService.list().subscribe({
      next: (res) => {
        console.log('🟢 Clientes cargados:', res);
        this.clientes = res;
      },
      error: (err) => {
        console.error('❌ Error al cargar clientes:', err);
        alert('Error al cargar clientes');
      }
    });
  }

  // 🗑 Eliminar cliente
  eliminar(id: number | null | undefined): void {
    if (!id) {
      alert('ID de cliente inválido');
      return;
    }

    if (!confirm('¿Seguro que deseas eliminar este cliente?')) return;

    this.clienteService.delete(id).subscribe({
      next: () => {
        alert('Cliente eliminado correctamente ✅');
        // 🔹 Eliminar de la lista local sin recargar del backend
        this.clientes = this.clientes.filter(c => c.idcliente !== id);
      },
      error: (err) => {
        console.error('❌ Error al eliminar cliente:', err);
        alert('Error al eliminar cliente');
      }
    });
  }
  // 🚪 Cerrar sesión
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
