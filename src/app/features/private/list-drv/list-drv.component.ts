import { Component, OnDestroy, OnInit } from '@angular/core';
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
export class ListDrvComponent implements OnInit,OnDestroy{
  title: string = "Liste des demandes de rendez-vous";
  drvListResponse?:DemandeListeResponse;
  filter:DemandeRVFilterModel = {
    specialite: '',
    statut: 'En attente',
  }
  constructor(private demandeService: DemandeService){
    
  }
  ngOnDestroy(): void {
     alert('ListDemandeComponent detruit');
  }
  ngOnInit(): void{
    this.loadDemandes();
  }
  
  private loadDemandes():void{
    this.drvListResponse = this.demandeService.getDemandesRV(this.filter);
  }
  onFilterStatusAndSpecialiteChange():void {
    this.loadDemandes();
  }

  onPaginate(page :number):void{
    this.filter.page = page;
    this.loadDemandes();
  }
  
  get desactivePrecedent(): boolean{
    return !(this.drvListResponse!=undefined && this.drvListResponse.currentPages > 1)
  }
  get desactiveSuivant():boolean{
    return !(this.drvListResponse!=undefined && this.drvListResponse.currentPages < this.drvListResponse.totalPages)
  }
}
