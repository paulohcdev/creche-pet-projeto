import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TutorService, Tutor } from '../../services/tutor.service';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css'
})
export class CadastroComponent {
  carregando = false;
  mensagemSucesso = false;
  mensagemErro = '';

  tutor: Tutor = {
    nome: '',
    email: '',
    cpf: '',
    telefone: '',
    morada: '',
    pets: [
      {
        nome: '',
        raca: '',
        idade: undefined,
        porte: '',
        statusVacina: '',
        historico: ''
      }
    ]
  };

  constructor(
    private tutorService: TutorService,
    private router: Router
  ) {}

  realizarCadastro(event: Event) {
    event.preventDefault();

    if (!this.tutor.nome || !this.tutor.email || !this.tutor.cpf) {
      this.mensagemErro = 'Preencha os campos obrigatórios do Tutor (Nome, E-mail e CPF).';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(this.tutor.email)) {
      this.mensagemErro = 'Por favor, insira um e-mail válido.';
      return;
    }

    if (!this.tutor.telefone) {
      this.mensagemErro = 'Preencha o campo de Telefone do Tutor.';
      return;
    }

    if (!this.tutor.morada) {
      this.mensagemErro = 'Preencha o campo de Endereço do Tutor.';
      return;
    }

    if (!this.tutor.pets![0].statusVacina) {
      this.mensagemErro = 'Selecione o status de vacinação do pet.';
      return;
    }

    if (this.tutor.pets![0].statusVacina === 'Atrasada') {
      this.mensagemErro = 'Atenção: Pet com vacinação atrasada. Deseja continuar mesmo assim? Este fato pode acarretar em adicionais nos preços dos serviços.';
      return;
    }

    this.carregando = true;
    this.mensagemSucesso = false;
    this.mensagemErro = '';

    this.tutorService.cadastrarTutor(this.tutor).subscribe({
      next: (tutorCadastrado) => {
        if (tutorCadastrado) {
          this.carregando = false;
          this.mensagemSucesso = true;
          setTimeout(() => {
            this.router.navigate(['/admin']);
          }, 1800);
        } else {
          this.carregando = false;
          this.mensagemErro = 'Erro ao salvar no banco de dados. Tente novamente.';
        }
      },
      error: (err) => {
        this.carregando = false;
        console.error('Erro na requisição:', err);
        this.mensagemErro = 'Não foi possível conectar ao servidor (Back-end Spring Boot). Verifique se o serviço está ativo na porta 8080.';
      }
    });
  }
}
