import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  DemandeListeResponse,
  DemandeRVFilterModel
} from '../models/demande.model';
import { Observable, map } from 'rxjs';
import { DemandeServiceInterface } from './interfaces/demande.interface.service';

@Injectable({
  providedIn: 'root'
})
export class DemandeMockService implements DemandeServiceInterface {

  private apiUrl = 'http://localhost:3000/demandes';

  constructor(private http: HttpClient) {}

  public getDemandesRV(filtre: DemandeRVFilterModel): Observable<DemandeListeResponse> {

    const page = filtre.page || 1;
    const size = filtre.size || 2;

    let url = `${this.apiUrl}?_page=${page}&_limit=${size}`;

    if (filtre.statut) {
      url += `&statut=${filtre.statut}`;
    }

    if (filtre.specialite) {
      url += `&specialite=${filtre.specialite}`;
    }

    return this.http.get<any[]>(url, { observe: 'response' }).pipe(
      map(response => {

        const totalItems = Number(response.headers.get('X-Total-Count'));
        const totalPages = Math.ceil(totalItems / size);

        const pages: number[] = [];
        for (let index = 1; index <= totalPages; index++) {
          pages.push(index);
        }

        return {
          data: response.body || [],
          totalPages: totalPages,
          currentPages: page,
          totalItems: totalItems,
          pages: pages,
          size: size
        };
      })
    );
  }
}