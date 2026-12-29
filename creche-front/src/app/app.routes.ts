import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { CadastroComponent } from './pages/cadastro/cadastro'; // Verifique o nome correto gerado
import { LoginComponent } from './pages/login/login';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: LoginComponent },
  { path: 'cadastro', component: CadastroComponent },
  { path: 'admin', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];
