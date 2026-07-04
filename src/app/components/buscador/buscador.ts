import { Component, input, model } from '@angular/core';
import { Categoria } from '../../models/categoria';

@Component({
  selector: 'app-buscador',
  templateUrl: './buscador.html',
  styleUrl: './buscador.css'
})
export class Buscador {
  /** Categorías disponibles (vienen de la API vía el componente padre). */
  categorias = input<Categoria[]>([]);

  /** Texto de búsqueda (two-way binding con el padre). */
  termino = model<string>('');

  /** Categoría seleccionada; 0 = Todas (two-way binding con el padre). */
  categoriaSeleccionada = model<number>(0);

  seleccionarCategoria(id: number): void {
    this.categoriaSeleccionada.set(id);
  }

  onInput(event: Event): void {
    this.termino.set((event.target as HTMLInputElement).value);
  }
}
