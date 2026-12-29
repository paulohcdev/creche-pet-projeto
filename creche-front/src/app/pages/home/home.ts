import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home { // Mude para HomeComponent se o seu ficheiro app.routes.ts estiver a pedir HomeComponent

  fazerReserva(event: Event) {
    event.preventDefault(); // Impede a página de recarregar

    // 1. Validação da Triagem Sanitária (Regra de Negócio: FA01)
    const vacinasOk = (document.getElementById('vacina') as HTMLInputElement).checked;
    const saudeOk = (document.getElementById('saude') as HTMLInputElement).checked;

    if (!vacinasOk || !saudeOk) {
      alert("Atenção: A reserva foi bloqueada. É necessário regularizar a carteira vacinal e a saúde do pet antes de agendar, conforme a nossa política sanitária.");
      return; // Interrompe o fluxo aqui
    }

    // 2. Captura dos dados inseridos
    const tutor = (document.getElementById('tutor') as HTMLInputElement).value;
    const cao = (document.getElementById('cao') as HTMLInputElement).value;
    const servico = (document.getElementById('servico') as HTMLSelectElement).value;
    const data = (document.getElementById('data') as HTMLInputElement).value;
    const entrada = (document.getElementById('entrada') as HTMLInputElement).value;

    const dataFormatada = data ? new Date(data + 'T00:00:00').toLocaleDateString('pt-BR') : 'não informada';
    const telefoneDestino = "5511999999999"; // Substitua pelo número real da Larissa

    // 3. Formatação da mensagem e redirecionamento
    const mensagem =
      `Olá Larissa! Gostaria de solicitar um agendamento na Creche Família Pet.%0A%0A` +
      `*Tutor:* ${tutor}%0A` +
      `*Pet:* ${cao}%0A` +
      `*Serviço:* ${servico}%0A` +
      `*Data:* ${dataFormatada}%0A` +
      `*Horário de Entrada:* ${entrada}%0A%0A` +
      `*Triagem:* Declaro que o pet está saudável e com as vacinas em dia.`;

    const link = `https://wa.me/${telefoneDestino}?text=${mensagem}`;
    window.open(link, '_blank');
  }
}
