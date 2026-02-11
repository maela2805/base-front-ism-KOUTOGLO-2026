import { Component } from '@angular/core';
import { CommonModule, JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SecurityService } from 'src/app/core/services/security.service';
import { UserLoginRequest, UserLoginResponse } from 'src/app/core/models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule,JsonPipe],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {


  userLogin:UserLoginRequest = {
    email: '',
    password: ''
  }
  constructor(private securityService: SecurityService, private router:Router) {

  }
  onLogin(): void{
    const loginResult = this.securityService.Login(this.userLogin);
    console.log('Login attempted with', this.userLogin);
    if (loginResult!=null) {
      this.router.navigate(['/private/list-drv']);
    }else {
      console.log('login failed');
    }
  }

  
  
}


