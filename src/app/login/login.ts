import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; 
import { CustomInputComponent } from '../components/custom-input/custom-input';
import { CustomButtonComponent } from '../components/custom-button/custom-button';



@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, CustomInputComponent, CustomButtonComponent],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  constructor(){}
}