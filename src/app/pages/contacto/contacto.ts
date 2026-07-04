import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  imports: [FormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class Contacto {
  nombre = '';
  correo = '';
  mensaje = '';
  enviado = signal<boolean>(false);

  enviar(): void {
    // Simulación de envío (el examen no pide backend de mensajería).
    this.enviado.set(true);
    this.nombre = '';
    this.correo = '';
    this.mensaje = '';
  }
}
