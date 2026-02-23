import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-custom-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './custom-input.html',
  styleUrl: './custom-input.css'
})
export class CustomInputComponent {
  @Input() label: string = '';
  @Input() id: string = '';
  @Input() type: string = "default";
  @Input() hasResponsiveHeight: boolean = false;

  @Input() compareTo: string = ''; // The value of the first password

  @Output() valueChanged = new EventEmitter<string>();
  
  inputControl: FormControl = new FormControl('');

  passwordVisibilityActive: boolean = false;
  errorMessageVisible = false;
  errorMessage = "";
  
  togglePasswordVisibility(){
    this.passwordVisibilityActive = ! this.passwordVisibilityActive
  }

  onInputChange(): void {
    this.valueChanged.emit(this.inputControl.value || '');  
  }

  disableFocuseStealing(event: Event){
    event.preventDefault();
  }
  clearValue(){
    this.inputControl.reset();
    this.errorMessageVisible = false;
    this.onInputChange(); 
  }
  onLoseFocus(event: FocusEvent) {
    const userTyped = this.inputControl.value; 
    if(this.id == "first-name" || this.id == "last-name")
    {
      if (userTyped != "" && userTyped.length < 2) {
      this.errorMessageVisible = true;
      this.errorMessage = "Must contain at least 2 letters";
      } else if(/\d/.test(userTyped)) {
      this.errorMessageVisible = true;
      this.errorMessage = "Can't contain any digits";
      }
      else {
      this.errorMessageVisible = false;
     }
    } else if (this.id == "email"){
        if (userTyped != "" && !userTyped.includes('@')) {
        this.errorMessageVisible = true;
        this.errorMessage = "Email must contain '@' symbol";
        } else {
          this.errorMessageVisible = false;
        }
    } else if (this.id == "password"){
        if(userTyped != ""){
          if(userTyped.length < 7){
            this.errorMessageVisible = true;
            this.errorMessage = "Password must be at least 7 characters long";
          } else if (!(/\d/.test(userTyped))){
            this.errorMessageVisible = true;
            this.errorMessage = "Password must contain at least 1 digit";
          } else if (!(/[A-Z]/.test(userTyped))){
            this.errorMessageVisible = true;
            this.errorMessage = "Password must contain at least 1 uppercase character";
          } else if (!(/[a-z]/.test(userTyped))) {
            this.errorMessageVisible = true;
            this.errorMessage = "Password must contain at least 1 lowercase character";
          } else {
          this.errorMessageVisible = false;
          }
        } else {
          this.errorMessageVisible = false;
        }
    } else if(this.id == "repeat-password"){
      
    }

  }
}