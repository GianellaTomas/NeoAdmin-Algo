import { Routes } from '@angular/router';
// Importamos los componentes (aseguráte que los nombres coincidan con el export class)
import { Login } from './components/login/login';
import { DashboardSupervisor } from './components/dashboard-supervisor/dashboard-supervisor';
import { DashboardUsuario } from './components/dashboard-usuario/dashboard-usuario';
// Importamos el guard
import { roleGuard } from './guards/role-guard';

export const routes: Routes = [
  { 
    path: 'login', 
    component: Login 
  },
  {
    path: 'supervisor',
    component: DashboardSupervisor,
    canActivate: [roleGuard],
    data: { expectedRole: 'supervisor' }
  },
  {
    path: 'usuario',
    component: DashboardUsuario,
    canActivate: [roleGuard],
    data: { expectedRole: 'usuario' }
  },
  { 
    path: '', 
    redirectTo: 'login', 
    pathMatch: 'full' 
  }
];