import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DemandeListeResponse, DemandeListeRVModel, DemandeRVFilterModel } from '../models/demande.model';
import { DemandeService } from '../services/demande.service';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment.development';
import { DemandeMockService } from '../services/demande.mock.service';
import { Subscription } from 'rxjs';
import { DEMANDE_SERVICE_TOKEN, DemandeServiceInterface } from '../services/interfaces/demande.interface.service';
import { BadgeComponent } from 'src/app/shared/components/badge/badge.component';


@Component({
  selector: 'app-list-drv',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, BadgeComponent],
  templateUrl: './list-drv.component.html',
  styleUrls: ['./list-drv.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListDrvComponent implements OnInit, OnDestroy {
  title: string = "Liste des demandes de rendez-vous";
  drvListResponse?: DemandeListeResponse;
  private subscription?: Subscription;
  filter: DemandeRVFilterModel = {
    specialite: '',
    statut: 'En attente',
  }
  constructor(@Inject(DEMANDE_SERVICE_TOKEN)  private demandeService: DemandeServiceInterface, private cdr:ChangeDetectorRef) {

  }
  ngOnDestroy(): void {
    // alert('ListDemandeComponent detruit');
    this.subscription?.unsubscribe();
  }
  ngOnInit(): void {
    this.loadDemandes();
  }

  private loadDemandes(): void {
    let demandes=this.subscription = this.demandeService.getDemandesRV(this.filter).subscribe(
      (response) => {
        this.drvListResponse = response;
        this.cdr.markForCheck();
      }
    );
  }
  onFilterStatusAndSpecialiteChange(): void {
    this.loadDemandes();
  }

  onPaginate(page: number): void {
    this.filter.page = page;
    this.loadDemandes();
  }

  get desactivePrecedent(): boolean {
    return !(this.drvListResponse != undefined && this.drvListResponse.currentPages > 1)
  }
  get desactiveSuivant(): boolean {
    return !(this.drvListResponse != undefined && this.drvListResponse.currentPages < this.drvListResponse.totalPages)
  }
}
