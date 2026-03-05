import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { SecurityService } from 'src/app/core/services/security.service';
import { UserLoginRequest, UserLoginResponse } from 'src/app/core/models/user.model';
import { ISecurityService, SECURITY_SERVICE_TOKEN } from 'src/app/core/services/interfaces/security.interface.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {


  userLogin: UserLoginRequest = {
    email: '',
    password: ''
  }
  passwordCtrl: any;
  constructor(@Inject(SECURITY_SERVICE_TOKEN) private securityService: ISecurityService, private router: Router) {

  }

  errorMessage: string = '';
  onLogin(formCtrl: NgForm): void {
    if (formCtrl.invalid) {
      this.errorMessage = 'Veuillez remplir correctement le formulaire';
      return;
    }
    const loginResult = this.securityService.Login(this.userLogin);
    console.log('Login attempted with', this.userLogin);
    if (loginResult != null) {
      this.router.navigate(['/private/dashboard']);
    } else {
      console.log('login failed');
    }
  }

  isFieldInvalid(fieldName: string, formCtrl: NgForm): boolean {
    const fieldCtrl = formCtrl?.controls[fieldName];
    return !!(fieldCtrl && fieldCtrl.invalid && (fieldCtrl.dirty || fieldCtrl.touched));
  }


}


