import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { SecurityService } from 'src/app/core/services/security.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent {
  constructor(private securityService: SecurityService,private router: Router){

  }
  logout():void{
    this.securityService.logout();
    this.router.navigate(['/public/login']);
  }
}
