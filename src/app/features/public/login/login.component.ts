import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  credentials = {
    email: '',
    password: ''
  };

  errorMessage = '';

  constructor(private router: Router) {}

  // login() {
  //   if (!this.credentials.email || !this.credentials.password) {
  //     this.errorMessage = 'Veuillez remplir tous les champs';
  //     return;
  //   }

  //   if (
  //     this.credentials.email === 'patient@test.com' &&
  //     this.credentials.password === '1234'
  //   ) {
  //     this.router.navigate(['/patient/drv']);
  //   } else {
  //     this.errorMessage = 'Email ou mot de passe incorrect';
  //   }
  // }
  login() {
  console.log('CLICK LOGIN');
  this.router.navigate(['/private/list-drv']);
}

}
