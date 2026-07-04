// Modelo de producto tal como lo devuelve la API (ProductoDto del backend).
export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  categoriaId: number;
  categoriaNombre: string;
}
