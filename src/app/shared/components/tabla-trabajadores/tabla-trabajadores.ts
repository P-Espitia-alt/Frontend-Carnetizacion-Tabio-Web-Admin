import { Component, Input, inject, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Trabajador } from '../../../core/models/trabajador.model';
import { Area } from '../../../core/models/area.model';
import { EstadoBadge } from '../estado-badge/estado-badge';
import { Output, EventEmitter } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog';
import { TrabajadoresService } from '../../../core/services/trabajadores.service';

// Columnas que la tabla puede mostrar; el orden aquí define el orden visual
type ColumnaTabla =
    | 'foto' | 'nombre' | 'cedula' | 'cargo'
    | 'area' | 'estado' | 'fechaIngreso' | 'fechaAutorizacion' | 'acciones';

@Component({
    selector: 'app-tabla-trabajadores',
    standalone: true,
    imports: [
        CommonModule, RouterLink, MatIconModule, MatTooltipModule, MatMenuModule, MatCheckboxModule, EstadoBadge,
    ],
    templateUrl: './tabla-trabajadores.html',
    styleUrl: './tabla-trabajadores.scss',
})
export class TablaTrabajadores {
    // Filas a pintar; la pantalla que la usa decide de dónde salen
    @Input({ required: true }) trabajadores: Trabajador[] = [];

    // Catálogo de áreas para traducir areaId a nombre
    @Input() areas: Area[] = [];

    // true oculta las columnas que no caben en el panel y el botón de editar
    @Input() compacta = false;

    // Distingue la tabla del panel (permite autorizar/rechazar) de la de gestión (solo editar)
    @Input() modo: 'panel' | 'gestion' = 'gestion';

    // Avisa al padre que una acción cambió datos en el backend y debe recargar su lista
    @Output() cambio = new EventEmitter<void>();

    // Marca la fila mientras se espera la respuesta, para no disparar dos veces la misma acción
    filaEnProceso = signal<string | null>(null);

    // Id de la fila cuyo menú de acciones está abierto; null cuando está cerrado
    menuAbierto: string | null = null;

    toggleMenu(id: string, evento: MouseEvent): void {

        evento.stopPropagation();

        // Si se pulsa nuevamente el mismo botón, cerrar
        if (this.menuAbierto === id) {
            this.cerrarMenu();
            return;
        }

        // Buscar el trabajador correspondiente
        const trabajador = this.trabajadores.find(t => t.id === id);

        if (!trabajador) return;

        this.trabajadorMenu = trabajador;
        this.menuAbierto = id;

        // Obtener posición del botón
        const boton = evento.currentTarget as HTMLElement;
        const rect = boton.getBoundingClientRect();

        // Dimensiones aproximadas del menú
        const anchoMenu = 100;

        const tieneAcciones =
            this.modo === 'panel' &&
            trabajador.estado === 'PENDIENTE';

        const altoMenu = tieneAcciones ? 106 : 42;

        // Posición horizontal: alineado a la derecha del botón
        this.menuLeft = Math.max(
            8,
            Math.min(
                rect.right - anchoMenu,
                window.innerWidth - anchoMenu - 8
            )
        );

        // Comprobar si cabe debajo
        const espacioAbajo = window.innerHeight - rect.bottom;

        if (espacioAbajo >= altoMenu + 8) {

            this.menuTop = rect.bottom + 2;
            this.menuArriba = false;

        } else {

            // Abrir hacia arriba
            this.menuTop = Math.max(8, rect.top - altoMenu - 2);
            this.menuArriba = true;

        }

    }

    // Trabajador seleccionado para mostrar sus opciones
    trabajadorMenu: Trabajador | null = null;

    // Coordenadas del menú respecto a la ventana
    menuTop = 0;
    menuLeft = 0;

    // Indica si el menú debe abrirse hacia arriba
    menuArriba = false;

    // Cierra el menú al hacer clic en cualquier parte fuera de él.
    // El propio menú detiene la propagación, así que un clic dentro no llega hasta aquí.
    @HostListener('document:click')
    cerrarMenu(): void {

        this.menuAbierto = null;
        this.trabajadorMenu = null;

    }

    @HostListener('window:resize')
    alRedimensionar(): void {
        this.cerrarMenu();
    }

    private readonly dialog = inject(MatDialog);
    private readonly trabajadoresService = inject(TrabajadoresService);

    // Abre el diálogo de confirmación y, si el admin acepta, ejecuta la acción contra el backend
    confirmarAccion(t: Trabajador, accion: 'autorizar' | 'rechazar'): void {
        const esRechazo = accion === 'rechazar';

        this.dialog.open(ConfirmDialogComponent, {
            width: '380px',
            data: {
                titulo: esRechazo ? 'Rechazar trabajador' : 'Autorizar trabajador',
                mensaje: esRechazo
                    ? `${this.nombreCompleto(t)} quedará marcado como RECHAZADO y no podrá carnetizarse.`
                    : `${this.nombreCompleto(t)} quedará AUTORIZADO y podrá carnetizarse.`,
                textoConfirmar: esRechazo ? 'Rechazar' : 'Autorizar',
                peligro: esRechazo,
            },
        })
            .afterClosed()
            .subscribe((confirmado: boolean | undefined) => {
                if (confirmado) this.ejecutar(t, accion);
            });
    }

    // Llama al servicio, bloquea la fila mientras responde y avisa al padre al terminar
    private ejecutar(t: Trabajador, accion: 'autorizar' | 'rechazar'): void {
        this.filaEnProceso.set(t.id);

        const peticion = accion === 'autorizar'
            ? this.trabajadoresService.autorizar(t.id)
            : this.trabajadoresService.rechazar(t.id);

        peticion.subscribe({
            next: () => {
                this.filaEnProceso.set(null);
                this.cambio.emit();
            },
            error: () => {
                this.filaEnProceso.set(null);
                // El interceptor ya maneja 401/403; aquí solo se libera la fila
            },
        });
    }

    // Columnas que el admin puede apagar desde el menú; las fijas no aparecen ahí
    readonly columnasOpcionales: { clave: ColumnaTabla; etiqueta: string }[] = [
        { clave: 'cedula', etiqueta: 'Cédula' },
        { clave: 'cargo', etiqueta: 'Cargo' },
        { clave: 'area', etiqueta: 'Área' },
        { clave: 'estado', etiqueta: 'Estado' },
        { clave: 'fechaIngreso', etiqueta: 'F. Ingreso' },
        { clave: 'fechaAutorizacion', etiqueta: 'F. Autorización' },
    ];

    // Columnas apagadas por el usuario; la fecha de autorización arranca oculta
    // porque casi siempre está vacía mientras el trabajador sigue pendiente
    private columnasOcultas = signal<Set<ColumnaTabla>>(new Set(['fechaAutorizacion']));

    // Se expone como función que lee el signal directamente; Angular re-evalúa
    // el *ngIf cada vez que columnasOcultas cambia porque el signal está en el cuerpo
    esVisible = (col: ColumnaTabla): boolean => {
        if (this.columnasOcultas().has(col)) return false;
        if (!this.compacta) return true;
        return ['foto', 'nombre', 'cedula', 'estado', 'acciones'].includes(col);
    };


    // Alterna una columna desde el menú; los anchos de las demás se recalculan solos
    toggleColumna(col: ColumnaTabla): void {
        const actuales = new Set(this.columnasOcultas());
        if (actuales.has(col)) {
            actuales.delete(col);
        } else {
            actuales.add(col);
        }
        this.columnasOcultas.set(actuales);
    }

    // Nombre del área a partir del id; devuelve un guion cuando no hay coincidencia
    nombreArea(areaId: number | null): string {
        if (areaId === null) return '----';
        return this.areas.find(a => a.idArea === areaId)?.nombre ?? '----';
    }

    // Nombre completo para el tooltip y el alt de la foto
    nombreCompleto(t: Trabajador): string {
        return `${t.nombres} ${t.apellidos}`;
    }
}
