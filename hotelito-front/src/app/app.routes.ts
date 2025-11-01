import { Routes } from '@angular/router';

// 🔹 COMPONENTES CLIENTE
import { InicioComponent } from './components/cliente/inicio/inicio.component';
import { HabitacionesComponent } from './components/cliente/habitaciones/habitaciones.component';
import { ReservaComponent } from './components/cliente/reserva/reserva.component';
import { BarComponent } from './components/cliente/bar/bar.component';
import { RestauranteComponent } from './components/cliente/restaurante/restaurante.component';
import { ExperienciaComponent } from './components/cliente/experiencia/experiencia.component';

// 🔹 COMPONENTES AUTH
import { LoginRegisterComponent } from './components/auth/login-register/login-register.component';

// 🔹 COMPONENTES ADMIN
import { DashboardComponent } from './components/admin/dashboard/dashboard.component';
import { ClientesListComponent } from '../app/components/admin/clientes/clientes-list/clientes-list.component';
import { ClienteFormComponent } from './components/admin/clientes/cliente-form/cliente-form.component';
import { HabitacionesListComponent } from './components/admin/habitaciones/habitaciones-list/habitaciones-list.component';
import { HabitacionFormComponent } from './components/admin/habitaciones/habitacion-form/habitacion-form.component';
import { ReservasListComponent } from './components/admin/reservas/reservas-list/reservas-list.component';
import { ReservaFormComponent } from './components/admin/reservas/reserva-form/reserva-form.component';
import { UsuariosListComponent } from './components/admin/usuarios/usuarios-list/usuarios-list.component';
import { UsuarioFormComponent } from './components/admin/usuarios/usuario-form/usuario-form.component';

// 🔹 GUARDS
import { canActivateAuth } from './guards/auth.guard';
import { canActivateAdmin } from './guards/admin.guard';

export const routes: Routes = [
  // Redirección por defecto
  { path: '', redirectTo: 'cliente/inicio', pathMatch: 'full' },

  // 🔐 Login / Registro
  { path: 'login', component: LoginRegisterComponent },

  // 👤 RUTAS CLIENTE
  {
    path: 'cliente',
    children: [
      { path: 'inicio', component: InicioComponent },
      { path: 'habitaciones', component: HabitacionesComponent },
      { path: 'reserva', component: ReservaComponent, canActivate: [canActivateAuth] },
      { path: 'bar', component: BarComponent },
      { path: 'restaurante', component: RestauranteComponent },
      { path: 'experiencia', component: ExperienciaComponent }
    ]
  },

  // 🛠️ RUTAS ADMIN (protegidas)
  {
    path: 'admin',
    canActivate: [canActivateAdmin],
    children: [
      { path: '', component: DashboardComponent },
      { path: 'clientes', component: ClientesListComponent },
      { path: 'clientes/nuevo', component: ClienteFormComponent },
      { path: 'clientes/editar/:id', component: ClienteFormComponent },
      { path: 'habitaciones', component: HabitacionesListComponent },
      { path: 'habitaciones/nueva', component: HabitacionFormComponent },
      { path: 'habitaciones/editar/:id', component: HabitacionFormComponent },
      { path: 'reservas', component: ReservasListComponent },
      { path: 'reservas/nueva', component: ReservaFormComponent },
      { path: 'reservas/editar/:id', component: ReservaFormComponent },
      { path: 'usuarios', component: UsuariosListComponent },
      { path: 'usuarios/nuevo', component: UsuarioFormComponent },
      { path: 'usuarios/editar/:id', component: UsuarioFormComponent },
    ]
  },

  // 🚧 Ruta comodín (404 → inicio cliente)
  { path: '**', redirectTo: 'cliente/inicio' }
];
