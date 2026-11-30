import { Routes } from '@angular/router';

import { comPrototipador } from './prototipador/rotas';
import { sairSemSalvarGuard } from './telas/compartilhado/sair-sem-salvar.guard';

/**
 * Rotas das telas do protótipo. Cada tela nova entra aqui.
 */
export const rotasDasTelas: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'so-types' },
  {
    path: 'so-types',
    loadComponent: () => import('./telas/so-type/list/so-type-list.component').then((m) => m.SoTypeListComponent),
  },
  {
    path: 'so-types/new',
    loadComponent: () => import('./telas/so-type/new/so-type-new.component').then((m) => m.SoTypeNewComponent),
    canDeactivate: [sairSemSalvarGuard],
  },
  {
    path: 'so-types/:id',
    loadComponent: () => import('./telas/so-type/home/so-type-home.component').then((m) => m.SoTypeHomeComponent),
    canDeactivate: [sairSemSalvarGuard],
  },
];

export const routes: Routes = comPrototipador(rotasDasTelas);
