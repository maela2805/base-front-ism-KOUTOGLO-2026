import { Injectable } from '@angular/core';
import { MOCK_DEMANDES } from '@mocks';
import { DemandeListeResponse, DemandeListeRVModel, DemandeRVFilterModel } from '../models/demande.model';
import { environment } from '../../../../environments/environment.development';
import { delay, Observable, of } from 'rxjs';
import { DemandeServiceInterface } from './interfaces/demande.interface.service';

@Injectable({
  providedIn: 'root'
})
export class DemandeMockService implements DemandeServiceInterface{

  constructor() { }
  public getDemandesRV(filtre: DemandeRVFilterModel): Observable<DemandeListeResponse> {
    // setTimeout(() => {
    //   console.log('appel du backend ----');
    // }, 5000)
    let drvList = [...MOCK_DEMANDES];

    if (filtre.statut) {
      drvList = drvList.filter(drv => drv.statut === filtre.statut);
    }
    if (filtre.specialite) {
      drvList = drvList.filter(drv => drv.specialite === filtre.specialite);
    }
    const page = filtre.page || 1;
    const size = filtre.size || environment.limit || 5;
    const startIndex = (page - 1) * size;
    const endIndex = startIndex + size;
    const totalPages = Math.ceil(drvList.length / size);
    const pages: number[] = [];
    for (let index = 1; index < totalPages; index++) {
      pages.push(index);
    }
    const demandesByPage = drvList.slice(startIndex,endIndex);
    return of({
      data: demandesByPage,
      totalPages: 1,
      currentPages: page,
      totalItems: drvList.length,
      pages: pages,
      size: size,
    }).pipe(delay(1000));
  }
}
// [...MOCK_DEMANDES] : clouner(copie)