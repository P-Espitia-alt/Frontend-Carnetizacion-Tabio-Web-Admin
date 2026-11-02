import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { TrabajadoresService } from './core/services/trabajadores.service';
import { AreasService } from './core/services/areas.service';
import { MarcacionesService } from './core/services/marcaciones.service';
import { CarnetsService } from './core/services/carnets.service';
import { LlamadosService } from './core/services/llamados.service';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { provideHttpClient, withInterceptors } from '@angular/common/http';


import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([authInterceptor])),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    AuthService,
    TrabajadoresService,
    AreasService,
    MarcacionesService,
    CarnetsService,
    LlamadosService,
  ]
};
