import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DemandeListeResponse, DemandeListeRVModel, DemandeRVFilterModel} from '../models/demande.model';
import { DemandeService } from '../services/demande.service';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment.development';


@Component({
  selector: 'app-list-drv',
  standalone: true,
  imports: [CommonModule, RouterModule,FormsModule],
  templateUrl: './list-drv.component.html',
  styleUrls: ['./list-drv.component.scss']
})
export class ListDrvComponent implements OnInit{
  title: string = "Liste des demandes de rendez-vous";
  drvListResponse?:DemandeListeResponse;
  filter:DemandeRVFilterModel = {
    specialite: '',
    statut: 'En attente',

  }
  constructor(private demandeService: DemandeService){
    
  }
  ngOnInit(): void{
    this.loadDemandes();
  }
  
  private loadDemandes():void{
    this.drvListResponse = this.demandeService.getDemandesRV(this.filter);
  }
  onFilterStatusChange():void {
    this.loadDemandes();
  }

  onFilterSpecialiteChange():void {
    this.loadDemandes();
  }
  
}
