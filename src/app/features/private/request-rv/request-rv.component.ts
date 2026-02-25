import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-request-rv',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './request-rv.component.html',
  styleUrls: ['./request-rv.component.scss']
})
export class RequestRvComponent {
  date = '';
  motif = '';

  rvForm!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.rvForm = this.fb.group({
      patient: ['', Validators.required],
      specialite: ['', Validators.required],
      date: ['', Validators.required],
      heure: ['', Validators.required],
      motif: ['', Validators.required]
    });
  }

  submit() {
    console.log(this.date, this.motif);
    alert('Demande envoyée');
  }
}
