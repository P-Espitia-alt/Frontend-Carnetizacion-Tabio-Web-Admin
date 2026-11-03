import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatCard } from '../../shared/components/stat-card/stat-card';      
import { EstadoBadge } from '../../shared/components/estado-badge/estado-badge'; 

interface AutorizacionPendiente {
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
  // Datos de ejemplo, iguales al mockup. Conectar a TrabajadoresService despues.
  readonly pendientes: AutorizacionPendiente[] = [
    {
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

  autorizar(t: AutorizacionPendiente): void {
    // Pendiente: llamar a TrabajadoresService.autorizar(t.id)
    console.log('Autorizar a', t.nombre);
  }

  autorizarTodos(): void {
  // Pendiente: llamar al endpoint masivo
  console.log('Autorizar a todos');
}

}
