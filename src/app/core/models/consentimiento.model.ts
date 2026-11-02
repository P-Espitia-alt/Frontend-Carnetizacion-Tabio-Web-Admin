// Aceptacion de la politica de tratamiento de datos por parte del trabajador.
export interface Consentimiento {
  id: number;
  trabajadorId: string;
  fechaAceptacion: string | null;
  versionPolitica: string;
  aceptado: boolean;
}
