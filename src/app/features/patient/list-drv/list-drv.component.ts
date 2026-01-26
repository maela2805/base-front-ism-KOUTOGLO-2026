import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-drv',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list-drv.component.html',
  styleUrls: ['./list-drv.component.scss']
})
export class ListDrvComponent {
  status = '';
  type = '';

  doctors = [
    { name: 'Dr Diallo', type: 'Cardiologue', status: 'Disponible' },
    { name: 'Dr Ndiaye', type: 'Généraliste', status: 'Indisponible' }
  ];

  get filtered() {
    return this.doctors.filter(d =>
      (!this.status || d.status === this.status) &&
      (!this.type || d.type === this.type)
    );
  }
}
