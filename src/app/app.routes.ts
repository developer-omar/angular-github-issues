import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'issue/:number',
    loadComponent: () => import('./modules/issues/pages/issue-page/issue-page'),
  },

  {
    path: 'issues',
    loadComponent: () => import('./modules/issues/pages/issues-list-page/issues-list-page'),
  },
  {
    path: '**',
    pathMatch: 'full',
    redirectTo: 'issues',
  },
];
