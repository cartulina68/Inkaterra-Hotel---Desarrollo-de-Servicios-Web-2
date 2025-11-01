import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { UsuarioService } from '../../../../services/usuario.service';
import { AuthService } from '../../../../services/auth.service';

@Component({
  selector: 'app-usuarios-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './usuarios-list.component.html',
  styleUrls: ['./usuarios-list.component.css']
})
export class UsuariosListComponent implements OnInit {
  usuarios: any[] = [];
  usuario: { name?: string; email?: string } | null = null;

  constructor(
    private usuarioService: UsuarioService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUsuarios();

    // Obtener usuario actual
    this.usuario = this.authService.getCurrentUser();
    this.authService.usuario$.subscribe(user => this.usuario = user);
  }

  loadUsuarios(): void {
    this.usuarioService.list().subscribe({
      next: (data) => this.usuarios = data,
      error: (err) => {
        console.error('Error al cargar usuarios:', err);
        alert('Error al cargar usuarios');
      }
    });
  }

  eliminar(id: number): void {
    if (confirm('¿Seguro que deseas eliminar este usuario?')) {
      this.usuarioService.delete(id).subscribe({
        next: () => {
          alert('Usuario eliminado correctamente');
          this.loadUsuarios();
        },
        error: (err) => {
          console.error('Error al eliminar usuario:', err);
          alert('Error al eliminar usuario');
        }
      });
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
