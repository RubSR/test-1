import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home').then(m => m.Home),
  },
  {
    path: 'info',
    loadComponent: () => import('./info/info').then(m => m.Info),
  },
];
