import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { TrabajadoresService } from '../../core/services/trabajadores.service';
import { AreasService } from '../../core/services/areas.service';
import { Trabajador } from '../../core/models/trabajador.model';
import { Area } from '../../core/models/area.model';
import { TablaTrabajadores } from '../../shared/components/tabla-trabajadores/tabla-trabajadores';
import { TRABAJADORES_MOCK } from '../../core/mocks/trabajadores.mock';


@Component({
  selector: 'app-trabajadores',
  standalone: true,
  imports: [CommonModule, MatButtonModule, RouterLink, TablaTrabajadores],
  templateUrl: './trabajadores.html',
  styleUrl: './trabajadores.scss',
})
export class Trabajadores implements OnInit {
  titulo = 'Gestión de Trabajadores';

  private readonly trabajadoresService = inject(TrabajadoresService);
  private readonly areasService = inject(AreasService);

  trabajadores = signal<Trabajador[]>([]);
  readonly error = signal<string | null>(null);

  // Texto que escribe el usuario en el buscador; se usa para filtrar la tabla en vivo
  readonly textoBusqueda = signal('');

  // Lo que se pinta en la tabla: el listado completo o el resultado del filtro
  readonly trabajadoresFiltrados = signal<Trabajador[]>([]);

  // Áreas cargadas una sola vez al entrar; sirven para traducir areaId a nombre.
  readonly areas = signal<Area[]>([]);

  ngOnInit(): void {
    // Carga el listado de prueba mientras el backend no esté disponible
    this.trabajadores.set(TRABAJADORES_MOCK);
    this.trabajadoresFiltrados.set(TRABAJADORES_MOCK);
    this.cargarAreas();
    
  }

  // Carga el catálogo de áreas; si falla, la columna Área queda en guion sin romper la tabla.
  private cargarAreas(): void {
    this.areasService.listar().subscribe({
      next: areas => this.areas.set(areas),
      error: () => this.areas.set([]),
    });
  }

    /**
   * Filtra la lista por nombre completo o cédula.
   * Se hace en el cliente porque el listado ya está cargado; si el backend
   * filtra por estado, aquí solo se reduce lo que ya llegó.
   */
    buscar(): void {
    const termino = this.textoBusqueda().trim().toLowerCase();

    // Sin término se restaura el listado completo en lugar de dejar la tabla congelada
    if (!termino) {
      this.trabajadoresFiltrados.set(this.trabajadores());
      return;
    }

    const filtrados = this.trabajadores().filter(t => {
      const nombreCompleto = `${t.nombres} ${t.apellidos}`.toLowerCase();
      return nombreCompleto.includes(termino) || t.cedula.includes(termino);
    });

    this.trabajadoresFiltrados.set(filtrados);
  }

  // TODO: reemplazar TRABAJADORES_MOCK por trabajadoresService.listar() al conectar el backend

}
