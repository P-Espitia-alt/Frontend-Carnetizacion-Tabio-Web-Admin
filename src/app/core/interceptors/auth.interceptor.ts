import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

// Adjunta el token a cada peticion y cierra sesion si el backend responde 401/403.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const token = auth.token();

  // Agrega el token si existe.
  const reqConToken = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  // El login responde 401 cuando las credenciales son incorrectas: ese caso
  // lo maneja la pantalla, no el interceptor.
  const esLogin = req.url.includes('/api/administradores/login');

  return next(reqConToken).pipe(
    catchError((err: HttpErrorResponse) => {
      // 401/403 = sesion invalida o vencida: cierra sesion y manda al login.
      if (!esLogin && (err.status === 401 || err.status === 403)) {
        auth.cerrarSesion();
        router.navigate(['/login']);
      }
      return throwError(() => err);
    }),
  );
};
