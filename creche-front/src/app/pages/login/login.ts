import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService, AuthCredentials } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  carregando = false;
  mensagemErro = '';

  constructor(private authService: AuthService, private router: Router) {}

  fazerLogin(event: Event) {
    event.preventDefault();

    const target = event.target as HTMLFormElement;
    const emailInput = target.querySelector('#loginUsuario') as HTMLInputElement;
    const senhaInput = target.querySelector('#loginSenha') as HTMLInputElement;

    const email = emailInput?.value.trim() || '';
    const password = senhaInput?.value.trim() || '';

    if (!email || !password) {
      this.mensagemErro = 'Por favor, preencha e-mail e senha.';
      return;
    }

    this.carregando = true;
    this.mensagemErro = '';

    const credentials: AuthCredentials = { email, password };
    this.authService.login(credentials).subscribe({
      next: (response) => {
        this.carregando = false;
        if (response && response.token) {
          this.router.navigate(['/admin']);
        } else {
          this.mensagemErro = 'Credenciais inválidas.';
        }
      },
      error: () => {
        this.carregando = false;
        this.mensagemErro = 'Erro ao conectar ao servidor.';
      }
    });
  }
}
