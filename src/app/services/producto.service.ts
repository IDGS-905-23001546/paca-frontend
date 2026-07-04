import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';
import { API_URL } from './api.config';

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private http = inject(HttpClient);
  private baseUrl = `${API_URL}/productos`;

  /** Catálogo completo, con búsqueda por nombre y filtro por categoría opcionales. */
  getProductos(buscar?: string, categoriaId?: number): Observable<Producto[]> {
    let params = new HttpParams();
    if (buscar) params = params.set('buscar', buscar);
    if (categoriaId) params = params.set('categoriaId', categoriaId);
    return this.http.get<Producto[]>(this.baseUrl, { params });
  }

  /** 3 productos destacados para el banner de la página principal. */
  getDestacados(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.baseUrl}/destacados`);
  }

  /** Detalle de un producto. */
  getProducto(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.baseUrl}/${id}`);
  }
}
