import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'citas-aleatorias',
    pathMatch: 'full',
  },
  {
    path: 'gestor-citas',
    loadComponent: () => import('./pages/gestor-citas/gestor-citas.page').then( m => m.GestorCitasPage)
  },
  {
    path: 'citas-aleatorias',
    loadComponent: () => import('./pages/citas-aleatorias/citas-aleatorias.page').then( m => m.CitasAleatoriasPage)
  },
  {
    path: 'configuracion',
    loadComponent: () => import('./pages/configuracion/configuracion.page').then( m => m.ConfiguracionPage)
  },
];
