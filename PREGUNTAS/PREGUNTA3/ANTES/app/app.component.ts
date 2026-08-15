import { Component } from '@angular/core';
import { ControisComponent } from './controis/controis.component';
import { GraficaComponent } from './grafica/grafica.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ControisComponent, GraficaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
}