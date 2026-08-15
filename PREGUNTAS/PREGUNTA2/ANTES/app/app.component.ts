import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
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
  // Propiedades de clase das coordenadas X e Y do punto
  x: number = 0;
  y: number = 0;

  recibirX(dato: number): void {
    this.x = dato;
  }

  recibirY(dato: number): void {
    this.y = dato;
  }
}