import { HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { ApiResult } from './api-result';

/*
  Convierte cualquier fallo de una peticion HTTP en un ApiResult.Error con
  un mensaje entendible. Es el equivalente de safeApiCall del front movil.
 */
export function safeApiCall<T>(peticion: Observable<T>): Observable<ApiResult<T>> {
  return peticion.pipe(
    map((data): ApiResult<T> => ({ ok: true, data })),
    catchError((err: HttpErrorResponse): Observable<ApiResult<T>> =>
      of({ ok: false, message: mensajeDeError(err) }),
    ),
  );
}


/*
  Traduce el error de Angular a texto para el usuario.
  status 0 = la peticion nunca llego al servidor: sin red, backend apagado o CORS.
  status 401/403 = el servidor respondio y rechazo las credenciales.
 */
function mensajeDeError(err: HttpErrorResponse): string {
  if (err.status === 0) {
    return 'No hay conexión con el servidor. Revisa tu internet.';
  }
  if (err.status === 401 || err.status === 403) {
    return 'Usuario o contraseña incorrectos.';
  }
  if (err.status === 404) {
    return 'No se encontró el recurso solicitado.';
  }
  if (err.status >= 500) {
    return 'El servidor presentó un error. Intenta nuevamente más tarde.';
  }
  return 'Ocurrió un error inesperado. Intenta nuevamente.';
}
