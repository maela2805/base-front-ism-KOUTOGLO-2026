import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {

  stats = {
    demandes: 5,
    enAttente: 2,
    acceptes: 3,
    realises: 12,
    annules: 1
  };

  prochainRV = {
    date: '25 Jan',
    specialite: 'Cardiologue',
    medecin: 'Dr. Jean Dupont',
    heure: '14:30',
    statut: 'Confirmé'
  };
}