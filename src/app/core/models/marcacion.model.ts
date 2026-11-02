// Como se verifico la identidad al marcar. Por ahora solo el escaneo del carnet con QR.
export type MetodoVerificacion = 'CARNET_QR';

// Tipo de marcacion. El backend decide cual es segun la marcacion anterior.
export type TipoMarcacion = 'ENTRADA' | 'SALIDA' | 'ENTRADA_ALMUERZO' | 'SALIDA_ALMUERZO';

// Un registro de entrada, salida o almuerzo del trabajador.
export interface Marcacion {
  id: number;
  trabajadorId: string;
  tipo: TipoMarcacion | null; // Nullable a proposito: si no llega, inventar un tipo seria mostrar un dato falso.
  fechaHora: string; // Fecha y hora en texto ISO, ej. "2026-10-16T07:45:00".
  metodoVerificacion: MetodoVerificacion;
  origen: string | null;
}
