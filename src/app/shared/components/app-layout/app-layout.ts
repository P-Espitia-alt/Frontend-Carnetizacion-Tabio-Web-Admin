import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AppHeader } from '../app-header/app-header';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-layout',
  templateUrl: './app-layout.html',
  styleUrl: './app-layout.scss',
  imports: [RouterOutlet, AppHeader],
})
export class AppLayout {
  readonly titulo = 'Empresa de Servicios Publicos de Tabio EMSERTABIO E.S.P';

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  cerrarSesion() {
    this.auth.cerrarSesion();
    this.router.navigate(['/login']);
  }
}
