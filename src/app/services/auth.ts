import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  constructor() { }

  // Esta es la función que te faltaba
  login(role: string) {
    localStorage.setItem('role', role);
  }

  // Esta la usa el Guard para saber quién es el usuario
  getRole() {
    return localStorage.getItem('role');
  }

  // Opcional: para cuando quieras cerrar sesión
  logout() {
    localStorage.removeItem('role');
  }
}
