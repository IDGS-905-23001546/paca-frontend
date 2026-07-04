import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, CurrencyPipe, FormsModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {
  private productoService = inject(ProductoService);

  destacados = signal<Producto[]>([]);

  // Marcas para la marquesina (se duplican para el bucle infinito).
  private marcas = ['CHAMPION', 'DICKIES', 'LEVI\'S', 'RALPH LAUREN', 'CARHARTT', 'WRANGLER', 'WOOLRICH'];
  marcasLoop = [...this.marcas, ...this.marcas];

  // Newsletter (solo demostrativo).
  email = '';
  suscrito = signal<boolean>(false);

  constructor() {
    this.productoService.getDestacados().subscribe({
      next: (data) => this.destacados.set(data),
      error: (err) => console.error('Error al cargar destacados', err)
    });
  }

  suscribir(): void {
    this.suscrito.set(true);
    this.email = '';
  }

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).src =
      'https://placehold.co/900x1100?text=PACA/USA';
  }
}
