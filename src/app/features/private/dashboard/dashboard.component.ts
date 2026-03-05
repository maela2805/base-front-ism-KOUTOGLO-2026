import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DemandeService } from '../services/demande.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  stats = {
    demandes: 0,
    enAttente: 0,
    acceptes: 0,
    realises: 0,
    annules: 0
  };

  prochainRV: any = null;

  constructor(private demandeService: DemandeService) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats() {

    this.demandeService.getAllDemandes().subscribe((demandes: any[]) => {

      this.stats.demandes = demandes.length;

      this.stats.enAttente = demandes.filter(
        d => d.statut === 'En attente'
      ).length;

      this.stats.acceptes = demandes.filter(
        d => d.statut === 'Acceptée'
      ).length;

      this.stats.annules = demandes.filter(
        d => d.statut === 'Refusée'
      ).length;

      this.stats.realises = demandes.filter(
        d => d.statut === 'Réalisée'
      ).length;

      // trouver le prochain rendez-vous
      const sorted = [...demandes].sort(
        (a, b) =>
          new Date(a.dateDemande).getTime() -
          new Date(b.dateDemande).getTime()
      );

      this.prochainRV = sorted[0];
    });
  }

}