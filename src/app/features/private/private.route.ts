import { isConnectGuard } from "src/app/core/guards/is-connect.guard";
import { PrivateComponent } from "./private.component";
import { ListDrvComponent } from "./list-drv/list-drv.component";
import { RequestRvComponent } from "./request-rv/request-rv.component";
import { MyRvComponent } from "./my-rv/my-rv.component";
import { Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { demandeResolver } from "./resolver/demande.resolver";
import { RvDetailsComponent } from "./rv-details/rv-details.component";

export const PRIVATE_ROUTES: Routes = [

  {
      path: '',
      component: PrivateComponent,
      canActivateChild: [isConnectGuard],
      children: [
        { 
          path: '', 
          redirectTo: 'dashboard', 
          pathMatch: 'full' 
        },
        { 
          path: 'dashboard', 
          component: DashboardComponent 
        },
        {
          path: 'list-drv',
          component: ListDrvComponent,
          resolve: {
            demandes: demandeResolver
          }
        },
        { 
          path: 'request-rv', 
          component: RequestRvComponent 
        },
        {
          path: 'rv-details/:id',
          component: RvDetailsComponent
        }
      ]
    },
]