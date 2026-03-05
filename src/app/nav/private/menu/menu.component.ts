import { Component, Inject, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserLoginResponse } from 'src/app/core/models/user.model';
import { ISecurityService, SECURITY_SERVICE_TOKEN } from 'src/app/core/services/interfaces/security.interface.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {

  public currentUser!: UserLoginResponse;
  isDropdownOpen = false;

  constructor(
    @Inject(SECURITY_SERVICE_TOKEN) private securityService: ISecurityService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.securityService.getCurrentUser()!;
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  logout(): void {
    this.securityService.logout();
    this.router.navigate(['/public/login']);
  }
}