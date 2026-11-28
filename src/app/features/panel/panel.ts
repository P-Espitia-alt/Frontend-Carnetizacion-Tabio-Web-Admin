import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatCard } from '../../shared/components/stat-card/stat-card';
import { TablaTrabajadores } from '../../shared/components/tabla-trabajadores/tabla-trabajadores';
import { Trabajador } from '../../core/models/trabajador.model';
import { Area } from '../../core/models/area.model';
import { TrabajadoresService } from '../../core/services/trabajadores.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-panel',
  templateUrl: './panel.html',
  styleUrl: './panel.scss',
  imports: [CommonModule, StatCard, TablaTrabajadores]
})
export class Panel {
  private readonly trabajadoresService = inject(TrabajadoresService);
  private readonly snackBar = inject(MatSnackBar);


  // Signal para que la tabla se repinte sola cuando llegue la lista recargada
  readonly pendientes = signal<Trabajador[]>([
    {
      id: '1',
      cedula: '1076622641',
      nombres: 'Juan Sebastián',
      apellidos: 'Silva Cardenas',
      fotoUrl: '',
      cargo: 'Contratista',
      areaId: 1,
      tipoVinculacion: 'CONTRATISTA',
      estado: 'PENDIENTE',
      fechaIngreso: 'DD-MM-AAAA',
      fechaAutorizacion: null,
      pin: '',
    },
    {
      id: '2',
      cedula: '1080954498',
      nombres: 'Mateo Andrés',
      apellidos: 'Rojas Quintero',
      fotoUrl: '',
      cargo: 'Contratista',
      areaId: 2,
      tipoVinculacion: 'CONTRATISTA',
      estado: 'PENDIENTE',
      fechaIngreso: 'DD-MM-AAAA',
      fechaAutorizacion: null,
      pin: '',
    },
  ]);

  // Áreas para traducir areaId; por ahora vacío hasta conectar AreasService
  readonly areas = signal<Area[]>([]);

  // Vuelve a pedir los pendientes al backend tras autorizar o rechazar desde la tabla
  recargarPendientes(): void {
    this.trabajadoresService.pendientes().subscribe(p => this.pendientes.set(p));
  }

  // Autoriza uno por uno y recarga cuando el último responda
  autorizarTodos(): void {
    const pendientes = this.pendientes();
    if (pendientes.length === 0) return;

    let restantes = pendientes.length;
    pendientes.forEach(t => {
      this.trabajadoresService.autorizar(t.id).subscribe(() => {
        restantes--;
        if (restantes === 0) this.recargarPendientes();
      });
    });
  }


}
