import { ResolveFn } from '@angular/router';
import { DemandeListeResponse, DemandeRVFilterModel } from '../models/demande.model';
import { DEMANDE_SERVICE_TOKEN } from '../services/interfaces/demande.interface.service';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';

export const demandeResolver: ResolveFn<DemandeListeResponse> = (route, state) => {

  const demandeService = inject(DEMANDE_SERVICE_TOKEN) as any;

  const filter: DemandeRVFilterModel = {
    specialite: '',
    statut: 'En attente'
  };

  return demandeService.getDemandesRV(filter);
 
};