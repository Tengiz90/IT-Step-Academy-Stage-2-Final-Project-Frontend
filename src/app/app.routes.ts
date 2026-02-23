import { Routes } from '@angular/router';
import { RegisterComponent } from './components/register/register';
import { LoginComponent } from './login/login';

export const routes = [
    { path: 'register', component: RegisterComponent },
    { path: 'login', component: LoginComponent },
  ];
