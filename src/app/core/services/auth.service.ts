import { signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Administrador, RespuestaLogin } from '../models/administrador.model';

// Sesion del administrador. Guarda el token en memoria y expone el estado de sesion.
export class AuthService {
  private readonly baseUrl = 'http://localhost:8080';

  readonly token = signal<string | null>(null);
  readonly administrador = signal<Administrador | null>(null);

  constructor(private readonly http: HttpClient) {}

  login(usuario: string, contrasena: string) {
    return this.http
      .post<RespuestaLogin>(`${this.baseUrl}/api/administradores/login`, { usuario, contrasena })
      .subscribe(resp => {
        this.token.set(resp.token);
        this.administrador.set(resp.administrador);
      });
  }

  cerrarSesion() {
    this.token.set(null);
    this.administrador.set(null);
  }
}
