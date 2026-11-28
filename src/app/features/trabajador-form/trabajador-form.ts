import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TrabajadoresService } from '../../core/services/trabajadores.service';
import { TipoVinculacion } from '../../core/models/trabajador.model';
import { AreasService } from '../../core/services/areas.service';
import { Area } from '../../core/models/area.model';

@Component({
    selector: 'app-trabajador-form',
    templateUrl: './trabajador-form.html',
    styleUrl: './trabajador-form.scss',
    imports: [CommonModule, ReactiveFormsModule, RouterLink, MatFormFieldModule, MatInputModule],
})
export class TrabajadorForm implements OnInit {
    private fb = inject(FormBuilder);
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private trabajadoresService = inject(TrabajadoresService);
    private areasService = inject(AreasService);
    private snackBar = inject(MatSnackBar);

    // id del trabajador a editar; null cuando se está creando uno nuevo
    readonly id = signal<string | null>(null);
    // true si hay id: cambia título, texto del botón y la llamada al backend
    readonly esEdicion = signal(false);
    // áreas para el select, cargadas del backend
    readonly areas = signal<Area[]>([]);
    readonly guardando = signal(false);

    /*
      Un solo formulario para los dos modos.
      areaId arranca en null (no en '') porque el backend espera un número;
      el required del control funciona igual con null.
     */
    readonly form = this.fb.group({
        nombres: ['', Validators.required],
        apellidos: ['', Validators.required],
        cedula: ['', Validators.required],
        areaId: [null as number | null, Validators.required],
        cargo: ['', Validators.required],
        tipoVinculacion: ['', Validators.required],
        pin: ['', Validators.required],
    });

    ngOnInit(): void {
        this.cargarAreas();

        // si la ruta trae :id, el formulario entra en modo edición
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.id.set(id);
            this.esEdicion.set(true);
            this.cargarTrabajador(id);
        }
    }

    private cargarAreas(): void {
        this.areasService.listar().subscribe({
            next: (lista) => this.areas.set(lista),
            error: () => this.snackBar.open('No se pudieron cargar las áreas', 'Cerrar', { duration: 4000 }),
        });
    }

    // no hay GET por id: se busca el trabajador dentro del listado completo
    private cargarTrabajador(id: string): void {
        this.trabajadoresService.listar().subscribe({
            next: (lista) => {
                const t = lista.find((x) => x.id === id);
                if (!t) {
                    this.snackBar.open('Trabajador no encontrado', 'Cerrar', { duration: 4000 });
                    this.router.navigate(['/trabajadores']);
                    return;
                }
                // patchValue solo toca los campos indicados; el resto del form queda igual
                this.form.patchValue({
                    nombres: t.nombres,
                    apellidos: t.apellidos,
                    cedula: t.cedula,
                    areaId: t.areaId,
                    cargo: t.cargo,
                    tipoVinculacion: t.tipoVinculacion,
                    pin: t.pin,
                });
            },
            error: () => this.snackBar.open('No se pudo cargar el trabajador', 'Cerrar', { duration: 4000 }),
        });
    }

    /*
      Guarda: registra si no hay id, actualiza si lo hay. Mismo botón, distinto método.
      El payload se arma campo por campo en vez de mandar getRawValue() completo,
      para no enviar estado, autorizadoPor ni fechaAutorizacion: esos los define
      el backend y enviarlos desde el front puede sobrescribir datos válidos.
     */
    guardar(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        this.guardando.set(true);
        const valores = this.form.getRawValue();
        const id = this.id();

        /*
         Los campos requeridos ya pasaron la validación, pero el tipado del form
         los expone como string | null y tipoVinculacion como string suelto;
         aquí se estrechan para que coincidan con lo que espera el servicio.
        */
        const datos = {
            cedula: valores.cedula!,
            nombres: valores.nombres!,
            apellidos: valores.apellidos!,
            cargo: valores.cargo!,
            areaId: Number(valores.areaId),
            tipoVinculacion: valores.tipoVinculacion as TipoVinculacion,
            pin: valores.pin!,
        };



        const peticion = id
            ? this.trabajadoresService.actualizar(id, datos)
            : this.trabajadoresService.registrar(datos);

        peticion.subscribe({
            next: () => {
                this.snackBar.open(id ? 'Trabajador actualizado' : 'Trabajador registrado', 'Cerrar', { duration: 3000 });
                this.router.navigate(['/trabajadores']);
            },
            error: () => {
                this.guardando.set(false);
                this.snackBar.open('No se pudo guardar', 'Cerrar', { duration: 4000 });
            },
        });
    }
}
