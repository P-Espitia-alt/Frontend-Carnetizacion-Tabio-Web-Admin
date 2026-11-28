// Diálogo de confirmación reutilizable para acciones destructivas o irreversibles
// (autorizar, rechazar, eliminar). Devuelve true si el usuario confirma y false
// si cancela o cierra el diálogo.
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

/*
  Datos que recibe el diálogo. Cada pantalla los arma según la acción
  que va a confirmar, así el componente no conoce reglas de negocio.
 */
export interface ConfirmDialogData {
  // Título corto y directo, ej. "Autorizar trabajador". 
  titulo: string;
  // Explicación de la consecuencia de confirmar. 
  mensaje: string;
  // Texto del botón que ejecuta la acción. 
  textoConfirmar: string;
  // Texto del botón que cancela. Por defecto "Cancelar". 
  textoCancelar?: string;
  // Si es true, el botón de confirmar se pinta en rojo (acciones destructivas). 
  peligro?: boolean;
}

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data.titulo }}</h2>
    <mat-dialog-content>{{ data.mensaje }}</mat-dialog-content>
    <mat-dialog-actions align="end">
      <!-- Cancelar cierra con false: quien llamó no ejecuta la acción -->
      <button mat-button (click)="cerrar(false)">
        {{ data.textoCancelar ?? 'Cancelar' }}
      </button>
      <!-- Confirmar cierra con true y dispara la llamada al backend -->
      <button
        mat-flat-button
        [color]="data.peligro ? 'warn' : 'primary'"
        (click)="cerrar(true)">
        {{ data.textoConfirmar }}
      </button>
    </mat-dialog-actions>
  `,
})
export class ConfirmDialogComponent {
  constructor(
    // Referencia al diálogo: se usa para cerrarlo devolviendo el resultado
    public dialogRef: MatDialogRef<ConfirmDialogComponent, boolean>,
    // Datos inyectados por quien abre el diálogo con dialog.open()
    @Inject(MAT_DIALOG_DATA) public data: ConfirmDialogData,
  ) {}

  /** Cierra el diálogo y devuelve el resultado al suscriptor de afterClosed(). */
  cerrar(resultado: boolean): void {
    this.dialogRef.close(resultado);
  }
}
