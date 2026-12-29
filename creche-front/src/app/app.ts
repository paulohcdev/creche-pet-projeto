import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// 1. Importe os arquivos do Navbar e Footer
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  // 2. Coloque-os aqui dentro do array "imports"
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'creche-front';
}
