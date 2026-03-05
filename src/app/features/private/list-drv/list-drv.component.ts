import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { DemandeListeResponse, DemandeListeRVModel, DemandeRVFilterModel } from '../models/demande.model';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { DEMANDE_SERVICE_TOKEN, DemandeServiceInterface } from '../services/interfaces/demande.interface.service';
import { BadgeComponent } from 'src/app/shared/components/badge/badge.component';
import { PaginationComponent } from "src/app/shared/components/pagination/pagination.component";


@Component({
  selector: 'app-list-drv',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, BadgeComponent, PaginationComponent],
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
  constructor(@Inject(DEMANDE_SERVICE_TOKEN)  private demandeService: DemandeServiceInterface, private cdr:ChangeDetectorRef,private route: ActivatedRoute) {

  }
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
  ngOnInit(): void {
     const data = this.route.snapshot.data['demandes'];
  console.log(data);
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
