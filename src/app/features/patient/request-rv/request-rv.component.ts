import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-request-rv',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './request-rv.component.html',
  styleUrls: ['./request-rv.component.scss']
})
export class RequestRvComponent {
  date = '';
  motif = '';

  submit() {
    console.log(this.date, this.motif);
    alert('Demande envoyée');
  }
}
