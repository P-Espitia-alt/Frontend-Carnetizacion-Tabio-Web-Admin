// Filtros del formulario de reportes. Las fechas viajan como yyyy-MM-dd.
export interface FiltroReporte {
  tipo: string;
  trabajadorId?: number;
  rangoInicio: string;
  rangoFin: string;
  comentarios?: string;
}

// Reporte generado. Cada uno queda registrado para el historial.
export interface Reporte {
  id: number;
  tipo: string;
  administradorId: number;
  fechaGeneracion: string;
  rangoInicio: string;
  rangoFin: string;
}
