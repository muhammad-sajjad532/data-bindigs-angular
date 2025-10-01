import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user',
  imports: [FormsModule],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {

  title = 'Data Binding Demo';
  imageUrl = 'https://angular.io/assets/images/logos/angular/angular.png';
  show = true;
  username = '';

  toggle() {
    this.show = !this.show;
    this.imageUrl = this.show 
      ? 'https://angular.io/assets/images/logos/angular/angular.png'
      : '';
  }

}
