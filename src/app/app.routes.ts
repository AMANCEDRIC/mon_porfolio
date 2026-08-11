import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'Cédric AMAN — Développeur Full Stack'
  },
  {
    path: 'projects/livr-auto',
    loadComponent: () => import('./pages/project-details/livr-auto.component').then(m => m.LivrAutoComponent),
    title: 'LIVR\'AUTO | Cédric AMAN'
  },
  {
    path: 'projects/digisign',
    loadComponent: () => import('./pages/project-details/digisign.component').then(m => m.DigisignComponent),
    title: 'Digisign | Cédric AMAN'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
