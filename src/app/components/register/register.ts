import { Component } from '@angular/core';
import { CustomInputComponent } from '../custom-input/custom-input';
import { CustomButtonComponent } from '../custom-button/custom-button';
import { RouterModule } from '@angular/router';
import { CustomDatePickerComponent } from '../custom-date-picker/custom-date-picker';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CustomInputComponent, CustomButtonComponent, RouterModule, CustomDatePickerComponent],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {

}