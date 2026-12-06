import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'kitchen',
    pathMatch: 'full',
  },
  {
    path: 'kitchen',
    loadComponent: () => import('./kitchen/kitchen.page').then((m) => m.KitchenPage),
  },
  {
    path: 'my-pots',
    loadComponent: () => import('./my-pots/my-pots.page').then((m) => m.MyPotsPage),
  },
];