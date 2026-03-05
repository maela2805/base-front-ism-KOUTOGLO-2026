import { Routes } from '@angular/router';
import { isConnectGuard } from './core/guards/is-connect.guard';

export const routes: Routes = [
  {
    path: 'private',
    canActivate: [isConnectGuard],
    loadChildren: ()=>
      import('./features/private/private.route')
      .then(c => c.PRIVATE_ROUTES)
  },
  {
    path: 'public',
    loadChildren: ()=>
      import('./features/public/public.route')
      .then(c => c.PUBLIC_ROUTES)
  },

  { 
    path: '', redirectTo: 'public/login', pathMatch: 'full' },
  { path: '**', redirectTo: 'public/login' }
];
