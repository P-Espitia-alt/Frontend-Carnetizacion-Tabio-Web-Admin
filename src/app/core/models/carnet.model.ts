// Estado del carnet.
export type EstadoCarnet = 'ACTIVO' | 'INACTIVO' | 'VENCIDO';

// Carnet digital. codigoQr es el texto que la pantalla dibuja como imagen QR.
export interface Carnet {
  id: number;
  trabajadorId: string;
  codigoQr: string;
  fechaExpedicion: string | null; // yyyy-MM-dd
  fechaVencimiento: string | null; // yyyy-MM-dd
  estado: EstadoCarnet;
}
