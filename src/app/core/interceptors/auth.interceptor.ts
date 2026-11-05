import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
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

  return next(reqConToken).pipe(
    catchError((err: HttpErrorResponse) => {
      // 401/403 = sesion invalida o vencida: cierra sesion y manda al login.
      if (err.status === 401 || err.status === 403) {
        auth.cerrarSesion();
        router.navigate(['/login']);
      }
      return throwError(() => err);
    }),
  );
};
