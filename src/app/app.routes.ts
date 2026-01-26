import { RenderMode, ServerRoute } from '@angular/ssr';
import { Routes } from '@angular/router';
import { CreateAccountComponent } from './features/patient/create-account/create-account.component';
import { ListDrvComponent } from './features/patient/list-drv/list-drv.component';
import { RequestRvComponent } from './features/patient/request-rv/request-rv.component';
import { MyRvComponent } from './features/patient/my-rv/my-rv.component';
import { RvDetailsComponent } from './features/patient/rv-details/rv-details.component';
import { MedicalRecordComponent } from './features/patient/medical-record/medical-record.component';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'patient/create-account',
    renderMode: RenderMode.Server
  }
];

export const routes: Routes = [
  { path: '', redirectTo: 'patient/create-account', pathMatch: 'full' },
  {
    path: 'patient/create-account',
    component: CreateAccountComponent 
  },
   
  { 
    path: 'patient/drv', 
    component: ListDrvComponent 
  },
  { 
    path: 'patient/request-rv', 
    component: RequestRvComponent 
  },
  { 
    path: 'patient/my-rv', 
    component: MyRvComponent 
  },
  { 
    path: 'patient/rv-details', 
    component: RvDetailsComponent 
  },
  { 
    path: 'patient/medical-record', 
    component: MedicalRecordComponent 
  },

  { path: '**', redirectTo: 'patient/create-account' }
];
