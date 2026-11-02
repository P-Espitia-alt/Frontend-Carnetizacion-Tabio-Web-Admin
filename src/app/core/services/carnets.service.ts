import { HttpClient } from '@angular/common/http';
import { Carnet } from '../models/carnet.model';

// Emision del carnet de un trabajador.
export class CarnetsService {
  private readonly baseUrl = 'http://localhost:8080';

  constructor(private readonly http: HttpClient) {}

  generar(idTrabajador: string) {
    return this.http.post<Carnet>(`${this.baseUrl}/api/carnets/generar/${idTrabajador}`, {});
  }
}
