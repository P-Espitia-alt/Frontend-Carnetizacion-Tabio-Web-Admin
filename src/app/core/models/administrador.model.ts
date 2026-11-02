// Administrador del sistema. Solo se crean por detras, no se registran desde la web.
export interface Administrador {
  id: number;
  nombre: string;
  usuario: string;
  rol: string;
}

// Respuesta de POST /api/administradores/login. La web guarda el token y lo envia en cada peticion.
export interface RespuestaLogin {
  token: string;
  administrador: Administrador;
}
