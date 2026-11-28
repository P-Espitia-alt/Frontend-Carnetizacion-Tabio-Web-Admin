import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Trabajador, NuevoTrabajador } from '../models/trabajador.model';

// CRUD de trabajadores. Mapea el DTO crudo del backend (idTrabajador) al modelo limpio (id).
@Injectable()
export class TrabajadoresService {
  private readonly baseUrl = 'http://localhost:8080';

  constructor(private readonly http: HttpClient) {}

  listar() {
    return this.http.get<TrabajadorDto[]>(`${this.baseUrl}/api/trabajadores/listar`)
      .pipe(map(dtos => dtos.map(mapear)));
  }

  pendientes() {
    return this.http.get<TrabajadorDto[]>(`${this.baseUrl}/api/trabajadores/pendientes`)
      .pipe(map(dtos => dtos.map(mapear)));
  }

  registrar(nuevo: NuevoTrabajador) {
    return this.http.post<TrabajadorDto>(`${this.baseUrl}/api/trabajadores/registrar`, nuevo)
      .pipe(map(mapear));
  }

  // Actualiza un trabajador existente. El id va en la ruta y el body lleva los mismos campos que el registro.
  actualizar(id: string, datos: NuevoTrabajador) {
    return this.http.put<TrabajadorDto>(`${this.baseUrl}/api/trabajadores/actualizar/${id}`, datos)
      .pipe(map(mapear));
  }

  autorizar(id: string) {
    return this.http.put<TrabajadorDto>(`${this.baseUrl}/api/trabajadores/autorizar/${id}`, {})
      .pipe(map(mapear));
  }

  rechazar(id: string) {
    return this.http.put<TrabajadorDto>(`${this.baseUrl}/api/trabajadores/rechazar/${id}`, {})
      .pipe(map(mapear));
  }
}

// DTO crudo tal como lo devuelve el backend.
interface TrabajadorDto {
  idTrabajador: string;
  cedula: string;
  nombres: string;
  apellidos: string;
  fotoUrl: string | null;
  cargo: string;
  areaId: number | null;
  tipoVinculacion: string | null;
  estado: string;
  fechaIngreso: string | null;
  autorizadoPor: number | null;
  fechaAutorizacion: string | null;
}

// Convierte el DTO del backend al modelo limpio que usan las pantallas.
function mapear(dto: TrabajadorDto): Trabajador {
  return {
    id: dto.idTrabajador,
    cedula: dto.cedula,
    nombres: dto.nombres,
    apellidos: dto.apellidos,
    fotoUrl: dto.fotoUrl,
    cargo: dto.cargo,
    areaId: dto.areaId,
    tipoVinculacion: dto.tipoVinculacion as Trabajador['tipoVinculacion'],
    estado: dto.estado as Trabajador['estado'],
    fechaIngreso: dto.fechaIngreso,
    fechaAutorizacion: dto.fechaAutorizacion
  };
}
