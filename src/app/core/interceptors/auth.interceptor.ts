import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs/operators';

// Adjunta el token a cada petición y cierra sesión si el backend responde 401/403.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const token = auth.token();

  // Agrega el token si existe.
  const reqConToken = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(reqConToken).pipe(
    tap(resp => {
      // 401/403 = sesión inválida o vencida → cierra sesión y manda al login.
      if (resp instanceof HttpResponse && (resp.status === 401 || resp.status === 403)) {
        auth.cerrarSesion();
        router.navigate(['/login']);
      }
    })
  );
};
