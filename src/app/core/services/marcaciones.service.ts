import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Marcacion } from '../models/marcacion.model';

// Marcaciones. Para el admin: todas las del dia y por rango de fechas.
@Injectable()
export class MarcacionesService {
  private readonly baseUrl = 'http://localhost:8080';

  constructor(private readonly http: HttpClient) {}

  rango(desde: string, hasta: string) {
    return this.http.get<Marcacion[]>(`${this.baseUrl}/api/marcaciones/rango`, {
      params: { desde, hasta },
    });
  }
}
