
import { Component, inject } from '@angular/core'; // 1. Importar inject
import { Router } from '@angular/router'; // 2. Importar Router
import { Auth } from '../../services/auth'; // 3. Importar tu servicio (ajusta la ruta si es necesario)
import { FormsModule } from '@angular/forms'; // Necesario para usar [(ngModel)] en el HTML

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  email: string = ''; 
  
  private authService = inject(Auth); 
  private router = inject(Router);

  onSubmit() {
  // Aquí validarías contra una base de datos. 
  // Por ahora, simulamos que si es "admin@test.com" es supervisor.
  if (this.email === 'admin@test.com') {
    this.authService.login('supervisor');
    this.router.navigate(['/supervisor']);
  } else {
    this.authService.login('usuario');
    this.router.navigate(['/usuario']);
  }
}
}
