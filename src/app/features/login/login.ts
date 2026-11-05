// Pantalla de inicio de sesion del admin.
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly titulo = 'Ingreso al sistema';

  usuario = '';
  contrasena = '';

  readonly errorMessage = signal<string | null>(null);
  readonly isLoading = signal(false);

  /*
    Valida las credenciales contra el backend y navega al panel si son correctas.
   */
  ingresar(): void {
    if (this.isLoading()) return;

    this.errorMessage.set(null);

    // Misma validacion que LoginTrabajador en el movil.
    if (!this.usuario.trim() || !this.contrasena.trim()) {
      this.errorMessage.set('Ingresa tu usuario y tu contraseña.');
      return;
    }

    this.isLoading.set(true);

    this.auth.login(this.usuario.trim(), this.contrasena).subscribe((resultado) => {
      this.isLoading.set(false);

      if (resultado.ok) {
        this.router.navigate(['/panel']);
      } else {
        this.errorMessage.set(resultado.message);
      }
    });
  }
}
