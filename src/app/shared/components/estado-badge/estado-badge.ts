import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-estado-badge',
  imports: [],
  templateUrl: './estado-badge.html',
  styleUrl: './estado-badge.scss'
})
export class EstadoBadge {
  @Input() estado = '';
}
