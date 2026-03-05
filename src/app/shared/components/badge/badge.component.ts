import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { StatutDemandeModel } from 'src/app/features/private/models/demande.model';

@Component({
  selector: 'app-badge',
  imports: [CommonModule],
  template: `
    <ng-container [ngSwitch]="statut">
      <span *ngSwitchCase="'Acceptée'" class="badge bg-success">{{ statut }}</span>
      <span *ngSwitchCase="'En attente'" class="badge bg-warning">{{ statut }}</span>
      <span *ngSwitchCase="'Refusée'" class="badge bg-danger">{{ statut }}</span>
      <span *ngSwitchDefault class="badge bg-secondary">{{ statut }}</span>
    
  `
})
export class BadgeComponent {
  @Input() statut:StatutDemandeModel='En attente'
}
