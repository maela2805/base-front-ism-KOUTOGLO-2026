import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DemandeService } from '../services/demande.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rv-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rv-details.component.html'
})
export class RvDetailsComponent implements OnInit {

  rv: any;

  constructor(
    private route: ActivatedRoute,
    private demandeService: DemandeService
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    console.log("ID reçu :", id);

    this.demandeService.getDemandeById(id).subscribe(data => {
      console.log("RV reçu :", data);
      this.rv = data;
    });

  }

}