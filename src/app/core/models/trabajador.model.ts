// Trabajador tal como lo usan las pantallas. Version limpia del DTO: sin PIN, sin JSON y con menos nulos.
export type TipoVinculacion = 'PLANTA' | 'CONTRATISTA' | 'OPS';
export type EstadoTrabajador = 'PENDIENTE' | 'AUTORIZADO' | 'INACTIVO' | 'RECHAZADO';

export interface Trabajador {
  id: string;
  cedula: string;
  nombres: string;
  apellidos: string;
  fotoUrl: string | null;
  cargo: string;
  areaId: number | null;
  tipoVinculacion: TipoVinculacion | null;
  estado: EstadoTrabajador;
  fechaIngreso: string | null; // yyyy-MM-dd
  fechaAutorizacion: string | null
  pin?: string;
}

// Nombre listo para mostrar en pantalla.
export function nombreCompleto(t: Trabajador): string {
  return `${t.nombres} ${t.apellidos}`;
}

// Datos que llena el trabajador para registrarse. Queda PENDIENTE hasta que un administrador lo autorice.
export interface NuevoTrabajador {
  cedula: string;
  nombres: string;
  apellidos: string;
  cargo: string;
  areaId: number;
  tipoVinculacion: TipoVinculacion;
  pin: string; // Solo se envia al backend, nunca se devuelve; por eso no existe en Trabajador.
  fotoUrl?: string | null;
}
