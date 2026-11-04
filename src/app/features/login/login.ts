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

  ingresar(): void {
    this.errorMessage.set(null);

    if (!this.usuario.trim() || !this.contrasena.trim()) {
      this.errorMessage.set('Ingresa tu usuario y tu contraseña.');
      return;
    }

    this.isLoading.set(true);

    this.auth.login(this.usuario.trim(), this.contrasena).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.router.navigate(['/panel']);
      },
      error: () => {
        this.isLoading.set(false);
        this.errorMessage.set('Usuario o contraseña incorrectos.');
      }
    });
  }
}
