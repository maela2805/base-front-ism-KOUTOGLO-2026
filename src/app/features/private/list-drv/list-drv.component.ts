import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DemandeListeRVModel, SpecialiteDemandeModel, StatutDemandeModel } from '../models/demande.model';


@Component({
  selector: 'app-list-drv',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list-drv.component.html',
  styleUrls: ['./list-drv.component.scss']
})
export class ListDrvComponent {
  title: string = "Liste des demandes de rendez-vous";

  drvList:DemandeListeRVModel[] = [
    { id: 1, specialite: SpecialiteDemandeModel.CARDIOLOGIE, dateDemande: '2026-02-12', heure: '10:00', statut: StatutDemandeModel.EN_ATTENTE},
    { id: 2, specialite: SpecialiteDemandeModel.OPHTALMOLOGIE, dateDemande: '2026-02-12', heure: '14:30', statut: StatutDemandeModel.ACCEPTER},
    { id: 3, specialite: SpecialiteDemandeModel.GENERALISTE, dateDemande: '2026-02-13', heure: '11:30', statut: StatutDemandeModel.REFUSER}
  ]

  selectedStatus = '';
  selectedSpecialite = '';
  get filteredDrv() {
     return this.drvList.filter(d =>
       (!this.selectedStatus || d.statut === this.selectedStatus) &&
       (!this.selectedSpecialite || d.specialite === this.selectedSpecialite)
    );
   }
}
