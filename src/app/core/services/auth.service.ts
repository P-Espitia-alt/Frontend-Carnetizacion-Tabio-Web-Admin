import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResult } from '../api/api-result';
import { safeApiCall } from '../api/safe-api-call';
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


  /*
    Valida las credenciales contra el backend. Si son correctas, guarda el
    token y el administrador en memoria y en localStorage.
   */
  login(usuario: string, contrasena: string): Observable<ApiResult<Administrador>> {
    return safeApiCall(
      this.http.post<RespuestaLogin>(`${this.baseUrl}/api/administradores/login`, {
        usuario,
        contrasena,
      }),
    ).pipe(
      map((resultado) => {
        if (!resultado.ok) return resultado;
        this.guardarSesion(resultado.data.token, resultado.data.administrador);
        return { ok: true as const, data: resultado.data.administrador };
      }),
    );
  }

  cerrarSesion() {
    this.token.set(null);
    this.administrador.set(null);
    localStorage.removeItem(AuthService.TOKEN_KEY);
    localStorage.removeItem(AuthService.ADMIN_KEY);
  }

  // Guarda la sesion en memoria y en localStorage.
  private guardarSesion(token: string, administrador: Administrador) {
    this.token.set(token);
    this.administrador.set(administrador);
    localStorage.setItem(AuthService.TOKEN_KEY, token);
    localStorage.setItem(AuthService.ADMIN_KEY, JSON.stringify(administrador));
  }
}
