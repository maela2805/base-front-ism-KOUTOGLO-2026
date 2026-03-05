import { Injectable } from '@angular/core';
import { MOCK_DEMANDES } from '@mocks';
import { DemandeListeRVModel, DemandeRVFilterModel } from '../models/demande.model';
import { environment } from '../../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DemandeService {

  constructor(private http: HttpClient) { }
  public getDemandesRV(filtre: DemandeRVFilterModel): any {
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
    return {
      data: demandesByPage,
      totalPages: 1,
      currentPages: page,
      totalItems: drvList.length,
      pages: pages,
      size: size,
    };
  }
  getAllDemandes() {
  return this.http.get<any[]>('http://localhost:3000/demandes');
 }
 addDemande(demande: any) {
  return this.http.post('http://localhost:3000/demandes', demande);
  }
  getDemandeById(id: number) {
  return this.http.get(`http://localhost:3000/demandes/${id}`);
  }
}
// [...MOCK_DEMANDES] : clouner(copie)