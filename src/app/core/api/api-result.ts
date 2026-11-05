/*
  Resultado de una llamada al backend: exito con datos o error con un mensaje
  ya listo para mostrar al usuario.
 */
export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string };
