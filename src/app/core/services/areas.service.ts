import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Area } from '../models/area.model';

// Lista de areas. Se cruza con areaId de los trabajadores para mostrar el nombre.
@Injectable()
export class AreasService {
  private readonly baseUrl = 'http://localhost:8080';

  constructor(private readonly http: HttpClient) {}

  listar() {
    return this.http.get<Area[]>(`${this.baseUrl}/api/areas/listar`);
  }
}
