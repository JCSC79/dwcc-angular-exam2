import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CoordenadasService } from '../coordenadas.service';

@Component({
  selector: 'app-controis',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './controis.component.html',
  styleUrl: './controis.component.css'
})
export class ControisComponent {
  // Propiedades de clase das coordenadas X e Y do punto
  x: number = 0;
  y: number = 0;

  // ✅ ITEM 4: Inyectar el servicio en los componentes
  // inject() é a forma moderna de inxectar servizos en Angular standalone
  // Equivale a poñelo no constructor: constructor(private servizo: CoordenadasService)
  private coordenadasService = inject(CoordenadasService);

  // ✅ ITEM 6: Emitir valores desde el componente hijo
  // Cando o usuario cambia un input, publicamos os novos valores no servizo
  // O servizo notificará a todos os subscritores (como grafica)
  enviar(): void {
    this.coordenadasService.actualizar(this.x, this.y);
  }
}
