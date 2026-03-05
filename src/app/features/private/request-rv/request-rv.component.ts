import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PatientService } from '../services/patient.service';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-request-rv',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './request-rv.component.html',
  styleUrls: ['./request-rv.component.scss']
})
export class RequestRvComponent implements OnInit {

  rvForm!: FormGroup;

  patients: any[] = [];

  specialites: string[] = [
    'Cardiologie',
    'Ophtalmologie',
    'Généraliste',
  ];
  demandeService: any;
  router: any;

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {

    this.rvForm = this.fb.group({
      patient: ['', Validators.required],
      specialite: ['', Validators.required],
      date: ['', Validators.required],
      heure: ['', Validators.required],
      motif: ['', Validators.required]
    });

    this.loadPatients();
  }

  loadPatients() {
    this.patientService.getPatients().subscribe(data => {
      this.patients = data;
    });
  }

  submit(): void {

  if (this.rvForm.invalid) {
    return;
  }

  const formValue = this.rvForm.value;

  const demande = {
    dateDemande: formValue.date,
    heure: formValue.heure,
    specialite: formValue.specialite,
    statut: "En attente"
  };

  this.demandeService.addDemande(demande).subscribe({
    next: () => {
      alert("Demande enregistrée ✔");
      this.router.navigate(['/private/list-drv']);
    },
    error: (err: any) => {
      console.error(err);
      alert("Erreur lors de l'enregistrement");
    }
  });

}
}