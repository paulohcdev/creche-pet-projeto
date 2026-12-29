import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// Deixamos os imports comentados (desativados) por enquanto
// import { NavbarComponent } from './shared/navbar/navbar.component';
// import { FooterComponent } from './shared/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // Deixamos apenas o RouterOutlet aqui
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'creche-familia-pet';
}
