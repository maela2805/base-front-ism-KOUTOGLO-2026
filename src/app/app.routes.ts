import { Routes } from '@angular/router';
import { LoginComponent } from './features/public/login/login.component';
import { CreateAccountComponent } from './features/public/create-account/create-account.component';
import { ListDrvComponent } from './features/private/list-drv/list-drv.component';
import { RequestRvComponent } from './features/private/request-rv/request-rv.component';
import { MyRvComponent } from './features/private/my-rv/my-rv.component';
import { RvDetailsComponent } from './features/private/rv-details/rv-details.component';
import { MedicalRecordComponent } from './features/patient/medical-record/medical-record.component';
import { PublicComponent } from './features/public/public.component';
import { PrivateComponent } from './features/private/private.component';
import { isConnectGuard } from './core/guards/is-connect.guard';

export const routes: Routes = [

  {
    path: 'public',
    component: PublicComponent,
    children: [
      { 
        path: '', 
        redirectTo: 'login', 
        pathMatch: 'full' 
      },
      { 
        path: 'login', 
        component: LoginComponent 
      },
      { 
        path: 'create-account', 
        component: CreateAccountComponent 
      },
    ]
  },

  {
    path: 'private',
    component: PrivateComponent,
    canActivate: [isConnectGuard],
    canActivateChild: [isConnectGuard],
    children: [
      { 
        path: '', 
        redirectTo: 'list-drv', 
        pathMatch: 'full' 
      },
      { 
        path: 'list-drv', 
        component: ListDrvComponent 
      },
      { 
        path: 'request-rv', 
        component: RequestRvComponent 
      },
      { 
        path: 'my-rv', 
        component: MyRvComponent 
      },
    ]
  },

  { 
    path: '', redirectTo: 'public/login', pathMatch: 'full' },
  { path: '**', redirectTo: 'public/login' }
];
