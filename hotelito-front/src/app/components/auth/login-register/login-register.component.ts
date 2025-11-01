import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login-register.component.html',
  styleUrls: ['./login-register.component.css']
})
export class LoginRegisterComponent {
  email = '';
  password = '';
  name = '';
  isLoginActive = true;
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  toggleForm(): void {
    this.isLoginActive = !this.isLoginActive;
    this.error = '';
    this.email = '';
    this.password = '';
    this.name = '';
  }

  login(): void {
  if (!this.email || !this.password) {
    this.error = 'Debes ingresar tu correo y contraseña';
    return;
  }

  this.authService.login(this.email, this.password).subscribe({
    next: (user) => {
      alert(`Bienvenido ${user.email}`);
      if (user.role === 'admin') {
        this.router.navigate(['/admin']); // <-- Admin
      } else {
        this.router.navigate(['/cliente/inicio']); // <-- Usuario normal
      }
    },
    error: (err) => {
      this.error = err.message || 'Credenciales incorrectas';
    }
  });
}

  register(): void {
    if (!this.name || !this.email || !this.password) {
      this.error = 'Completa todos los campos';
      return;
    }

    this.authService.register(this.name, this.email, this.password).subscribe({
      next: () => {
        alert('Usuario registrado. Ahora inicia sesión.');
        this.toggleForm();
      },
      error: () => {
        this.error = 'Error al registrar usuario';
      }
    });
  }
}
