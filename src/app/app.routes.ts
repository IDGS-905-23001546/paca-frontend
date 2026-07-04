import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Productos } from './pages/productos/productos';
import { Contacto } from './pages/contacto/contacto';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Paca USA - Inicio' },
  { path: 'productos', component: Productos, title: 'Paca USA - Productos' },
  { path: 'contacto', component: Contacto, title: 'Paca USA - Contacto' },
  { path: '**', redirectTo: '' }
];
