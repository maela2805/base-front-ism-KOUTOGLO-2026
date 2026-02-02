import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuComponent } from '../../nav/private/menu/menu.component';

@Component({
  selector: 'app-private',
  standalone: true,
  imports: [MenuComponent, RouterOutlet],
  templateUrl: './private.component.html',
  styleUrls: ['./private.component.scss']
})
export class PrivateComponent {}
