import { Observable } from "rxjs";
import { DemandeListeResponse, DemandeRVFilterModel } from "../../models/demande.model";
import { InjectionToken } from "@angular/core";

export interface DemandeServiceInterface{
    getDemandesRV(filtre: DemandeRVFilterModel):Observable<DemandeListeResponse>;
}
export const DEMANDE_SERVICE_TOKEN=new InjectionToken<DemandeServiceInterface>('DemandeServiceInterface')