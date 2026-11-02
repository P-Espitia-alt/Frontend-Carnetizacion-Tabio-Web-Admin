// Llamado de atención a un trabajador. El panel muestra el total.
export interface LlamadoAtencion {
  idLlamado: number;
  trabajadorId: string;
  administradorId: number;
  fecha: string; // yyyy-MM-dd
  motivo: string;
}
