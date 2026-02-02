import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuPublicComponent } from '../../nav/public/menu-public/menu-public.component';

@Component({
  selector: 'app-public',
  standalone: true,
  imports: [MenuPublicComponent, RouterOutlet],
  templateUrl: './public.component.html',
  styleUrls: ['./public.component.scss']
})
export class PublicComponent {}
