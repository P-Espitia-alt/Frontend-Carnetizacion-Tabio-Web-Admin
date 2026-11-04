import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatCard } from '../../shared/components/stat-card/stat-card';
import { EstadoBadge } from '../../shared/components/estado-badge/estado-badge';

interface AutorizacionPendiente {
  id: string;
  fotoUrl: string;
  nombre: string;
  cedula: string;
  cargo: string;
  area: string;
  estado: string;
  fIngreso: string;
  fAutorizacion: string;
}

@Component({
  selector: 'app-panel',
  templateUrl: './panel.html',
  styleUrl: './panel.scss',
  imports: [CommonModule, StatCard, EstadoBadge]
})
export class Panel {
  readonly pendientes: AutorizacionPendiente[] = [
    {
      id: '1',
      fotoUrl: '',
      nombre: 'Juan Sebastián Silva Carde...',
      cedula: '1076622641',
      cargo: 'Contratista',
      area: 'Administrativa',
      estado: 'PENDIENTE',
      fIngreso: 'DD-MM-AAAA',
      fAutorizacion: '----',
    },
    {
      id: '2',
      fotoUrl: '',
      nombre: 'Juan Sebastián Silva Carde...',
      cedula: '1076622641',
      cargo: 'Contratista',
      area: 'Aseo',
      estado: 'PENDIENTE',
      fIngreso: 'DD-MM-AAAA',
      fAutorizacion: '----',
    },
  ];

  /** id del trabajador cuyo menu esta abierto, o null si ninguno */
  menuAbierto: string | null = null;

  toggleMenu(id: string): void {
    this.menuAbierto = this.menuAbierto === id ? null : id;
  }

  /** Cierra el menu al hacer clic fuera de el */
  @HostListener('document:click')
  cerrarMenu(): void {
    this.menuAbierto = null;
  }

  autorizar(t: AutorizacionPendiente): void {
    this.menuAbierto = null;
    // Pendiente: llamar a TrabajadoresService.autorizar(t.id)
    console.log('Autorizar a', t.nombre);
  }

  rechazar(t: AutorizacionPendiente): void {
    this.menuAbierto = null;
    // Pendiente: llamar a TrabajadoresService.rechazar(t.id)
    // POST /api/trabajadores/rechazar/{id}
    console.log('Rechazar a', t.nombre);
  }

  autorizarTodos(): void {
    // Pendiente: llamar al endpoint masivo
    console.log('Autorizar a todos');
  }
}
