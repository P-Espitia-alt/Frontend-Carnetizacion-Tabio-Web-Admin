import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LlamadoAtencion } from '../models/llamado-atencion.model';

// Llamados de atencion. El panel muestra el total.
@Injectable()
export class LlamadosService {
  private readonly baseUrl = 'http://localhost:8080';

  constructor(private readonly http: HttpClient) {}

  listar() {
    return this.http.get<LlamadoAtencion[]>(`${this.baseUrl}/api/llamados-atencion/listar`);
  }
}
