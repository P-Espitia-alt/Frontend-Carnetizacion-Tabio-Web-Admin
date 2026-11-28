// Rutas de la app del admin. El login va sin layout ni guard;
// el resto cae dentro del layout, protegido por el guard.
import { Routes } from '@angular/router';
import { AppLayout } from './shared/components/app-layout/app-layout';
import { Login } from './features/login/login';
import { Panel } from './features/panel/panel';
import { Trabajadores } from './features/trabajadores/trabajadores';
import { TrabajadorForm } from './features/trabajador-form/trabajador-form';
import { Registro } from './features/registro/registro';
import { Carnets } from './features/carnets/carnets';
import { Reportes } from './features/reportes/reportes';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  {
    path: '',
    component: AppLayout,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'panel', pathMatch: 'full' },
      { path: 'panel', component: Panel },
      { path: 'trabajadores', component: Trabajadores },
      { path: 'trabajadores/nuevo', component: TrabajadorForm },
      { path: 'trabajadores/editar/:id', component: TrabajadorForm },
      { path: 'registro', component: Registro },
      { path: 'carnets', component: Carnets },
      { path: 'reportes', component: Reportes },
    ],
  },
  { path: '**', redirectTo: 'panel' },
];
