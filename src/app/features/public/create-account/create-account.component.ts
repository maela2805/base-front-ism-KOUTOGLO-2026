import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-account',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-account.component.html',
  styleUrl: './create-account.component.scss'
})
export class CreateAccountComponent {
  patient = {
    name: '',
    telephone: '',
    adresse: '',
    antecedent: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  submit() {
    if (this.patient.password !== this.patient.confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    console.log(this.patient);
    alert('Compte créé');
  }
}
