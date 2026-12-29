import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AgendamentoComponent } from './pages/agendamento/agendamento.component';
import { DashboardGestoraComponent } from './pages/dashboard-gestora/dashboard-gestora.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'agendamento', component: AgendamentoComponent },
  { path: 'admin', component: DashboardGestoraComponent },
  { path: '**', redirectTo: '' } // Redireciona qualquer rota inválida para a Home
];
