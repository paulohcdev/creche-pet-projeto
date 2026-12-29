import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TutorService, Tutor } from '../../services/tutor.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  tutores: Tutor[] = [];
  carregandoTutores = false;
  erroCarregamento = '';

  // Simulação de Agendamentos para Check-in Presencial (UC03)
  agendamentos = [
    { id: 1, horario: '08:00', nomePet: 'Thor', raca: 'Golden Retriever', tutor: 'Mariana Souza', servico: 'Creche Integral', status: 'Pendente' },
    { id: 2, horario: '09:30', nomePet: 'Luna', raca: 'Beagle', tutor: 'Paulo Silva', servico: 'Banho e Tosa', status: 'Pendente' },
    { id: 3, horario: '10:00', nomePet: 'Mel', raca: 'Poodle', tutor: 'Larissa Zanolini', servico: 'Creche Meio Período', status: 'Em Atendimento' }
  ];

  constructor(private tutorService: TutorService) {}

  ngOnInit(): void {
    this.carregarTutores();
  }

  carregarTutores(): void {
    this.carregandoTutores = true;
    this.erroCarregamento = '';

    this.tutorService.listarTutores().subscribe({
      next: (dados) => {
        this.tutores = dados;
        this.carregandoTutores = false;
      },
      error: (err) => {
        this.carregandoTutores = false;
        console.error('Erro ao carregar tutores:', err);
        this.erroCarregamento = 'Falha ao buscar dados do back-end (Spring Boot :8080). Certifique-se de que o servidor está rodando.';
      }
    });
  }

  excluirTutor(id?: number): void {
    if (!id) return;
    if (confirm('Deseja realmente excluir este registo da base de dados?')) {
      this.tutorService.deletarTutor(id).subscribe({
        next: () => {
          this.carregarTutores();
        },
        error: (err) => {
          console.error('Erro ao excluir tutor:', err);
          alert('Erro ao excluir registo.');
        }
      });
    }
  }

  // Regra de Negócio: Realizar Check-in Presencial (UC03)
  realizarCheckIn(id: number): void {
    const agendamento = this.agendamentos.find(a => a.id === id);
    if (agendamento) {
      agendamento.status = 'Em Atendimento';
    }
  }

  get totalPetsCadastrados(): number {
    return this.tutores.reduce((total, t) => total + (t.pets?.length || 0), 0);
  }
}
