import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Administrador, RespuestaLogin } from '../models/administrador.model';

// Sesion del administrador. Persiste el token en localStorage para que
// la sesion sobreviva a la recarga; solo se pierde al cerrar sesion.
@Injectable()
export class AuthService {
  private readonly baseUrl = 'http://localhost:8080';
  private static readonly TOKEN_KEY = 'auth_token';
  private static readonly ADMIN_KEY = 'auth_admin';

  readonly token = signal<string | null>(null);
  readonly administrador = signal<Administrador | null>(null);

  constructor(private readonly http: HttpClient) {
    // Restaura la sesion guardada al arrancar la app.
    const tokenGuardado = localStorage.getItem(AuthService.TOKEN_KEY);
    const adminGuardado = localStorage.getItem(AuthService.ADMIN_KEY);
    if (tokenGuardado && adminGuardado) {
      this.token.set(tokenGuardado);
      this.administrador.set(JSON.parse(adminGuardado));
    }
  }

  login(usuario: string, contrasena: string) {
    return this.http
      .post<RespuestaLogin>(`${this.baseUrl}/api/administradores/login`, { usuario, contrasena })
      .pipe(
        tap(resp => {
          this.token.set(resp.token);
          this.administrador.set(resp.administrador);
          localStorage.setItem(AuthService.TOKEN_KEY, resp.token);
          localStorage.setItem(AuthService.ADMIN_KEY, JSON.stringify(resp.administrador));
        })
      );
  }

  cerrarSesion() {
    this.token.set(null);
    this.administrador.set(null);
    localStorage.removeItem(AuthService.TOKEN_KEY);
    localStorage.removeItem(AuthService.ADMIN_KEY);
  }
}
