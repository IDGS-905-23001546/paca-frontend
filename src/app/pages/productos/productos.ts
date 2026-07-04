import { Component, computed, inject, signal } from '@angular/core';
import { Buscador } from '../../components/buscador/buscador';
import { ListadoProductos } from '../../components/listado-productos/listado-productos';
import { ProductoService } from '../../services/producto.service';
import { CategoriaService } from '../../services/categoria.service';
import { Producto } from '../../models/producto';
import { Categoria } from '../../models/categoria';

@Component({
  selector: 'app-productos',
  imports: [Buscador, ListadoProductos],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos {
  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);

  // Catálogo completo y categorías traídos de la API.
  private productos = signal<Producto[]>([]);
  categorias = signal<Categoria[]>([]);
  cargando = signal<boolean>(true);

  // Estado del buscador/filtro (two-way binding con app-buscador).
  termino = signal<string>('');
  categoriaSeleccionada = signal<number>(0);

  // Filtrado en tiempo real: se recalcula al escribir o cambiar de categoría.
  productosFiltrados = computed(() => {
    const texto = this.termino().toLowerCase().trim();
    const catId = this.categoriaSeleccionada();
    return this.productos().filter((p) => {
      const coincideNombre = p.nombre.toLowerCase().includes(texto);
      const coincideCategoria = catId === 0 || p.categoriaId === catId;
      return coincideNombre && coincideCategoria;
    });
  });

  constructor() {
    // Catálogo completo desde la API.
    this.productoService.getProductos().subscribe({
      next: (data) => {
        this.productos.set(data);
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error al cargar productos', err);
        this.cargando.set(false);
      }
    });

    // Categorías para poblar el filtro.
    this.categoriaService.getCategorias().subscribe({
      next: (data) => this.categorias.set(data),
      error: (err) => console.error('Error al cargar categorías', err)
    });
  }
}
