import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UsuarioService } from '../../../../services/usuario.service';
import { RoleService } from '../../../../services/role.service';

@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './usuario-form.component.html',
  styleUrls: ['./usuario-form.component.css']  // <- aquí
})

export class UsuarioFormComponent implements OnInit {
  usuario: any = { roles: [] };
  roles: any[] = [];

  constructor(
    private usuarioService: UsuarioService,
    private roleService: RoleService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRoles();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.usuarioService.find(+id).subscribe({
        next: (res) => (this.usuario = res),
        error: () => alert('Error al cargar usuario')
      });
    }
  }

  loadRoles(): void {
    this.roleService.list().subscribe({
      next: (res) => (this.roles = res),
      error: () => alert('Error al cargar roles')
    });
  }

  toggleRol(rol: any, event: any): void {
    if (event.target.checked) {
      this.usuario.roles.push(rol);
    } else {
      this.usuario.roles = this.usuario.roles.filter((r: any) => r.id !== rol.id);
    }
  }

  guardar(): void {
  const action$ = this.usuario.id
    ? this.usuarioService.update(this.usuario)
    : this.usuarioService.create(this.usuario);

  // log antes de enviar
  console.log('Payload a enviar:', JSON.stringify(this.usuario));

  action$.subscribe({
    next: (res) => {
      console.log('Respuesta exitosa:', res);
      this.router.navigate(['/admin/usuarios']);
    },
    error: (err) => {
      // mostrar error detallado
      console.error('Error al guardar usuario (raw):', err);
      let msg = 'Error al guardar usuario';
      if (err?.error) {
        // si backend envía ApiResponse -> err.error (JSON)
        console.error('err.error:', err.error);
        msg += `: ${JSON.stringify(err.error)}`;
      } else if (err?.message) {
        msg += `: ${err.message}`;
      }
      alert(msg);
    }
  });
}

}
