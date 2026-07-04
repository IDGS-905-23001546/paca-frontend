import { Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-listado-productos',
  imports: [CurrencyPipe],
  templateUrl: './listado-productos.html',
  styleUrl: './listado-productos.css'
})
export class ListadoProductos {
  /** Productos a mostrar (ya filtrados por el componente padre). */
  productos = input<Producto[]>([]);

  /** Imagen de reemplazo si la URL de la imagen falla. */
  onImgError(event: Event): void {
    (event.target as HTMLImageElement).src =
      'https://placehold.co/500x500?text=Sin+imagen';
  }
}
