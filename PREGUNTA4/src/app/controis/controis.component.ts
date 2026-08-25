import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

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

  // ✅ ITEM 2: Importar Router para navegación programática
  // Router permite navegar programaticamente entre rutas
  private router = inject(Router);

  // ✅ ITEM 2 & 3: Implementar navegación programática con parámetros
  // Cando o usuario cambia un input, navegamos á ruta de grafica
  // pasando x e y como segmentos da URL: /grafica/50/100
  navegar(): void {
    this.router.navigate(['/grafica', this.x, this.y]);
  }
}
