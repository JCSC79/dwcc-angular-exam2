import { Component, inject } from '@angular/core';
import { CoordenadasService } from '../coordenadas.service';

@Component({
  selector: 'app-grafica',
  standalone: true,
  imports: [],
  templateUrl: './grafica.component.html',
  styleUrl: './grafica.component.css'
})
export class GraficaComponent {
  // Propiedades de clase das coordenadas X e Y do punto
  x: number = 0;
  y: number = 0;

  private contextoGrafico!: CanvasRenderingContext2D;

  // ✅ ITEM 4: Inyectar el servicio en los componentes
  // Inxectamos o mesmo servizo que usa controis
  // Angular garante que é a mesma instancia (singleton) grazas a providedIn: 'root'
  private coordenadasService = inject(CoordenadasService);

  ngAfterViewInit(): void {
    let lenzo = document.getElementById('lenzo') as HTMLCanvasElement;
    this.contextoGrafico = lenzo.getContext('2d')!;
    this.actualizarPosicion();

    // ✅ ITEM 5: Suscribirse al Subject para recibir cambios
    // .subscribe() rexistra un callback que se executa cada vez que o Subject emite un valor
    // O parámetro 'datos' ten a forma { x, y } definida no servizo
    // Desestruturamos directamente os valores e actualizamos a vista
    this.coordenadasService.coordenadas$.subscribe(datos => {
      this.x = datos.x;
      this.y = datos.y;
      this.actualizarPosicion();
    });
  }

  // NON MODIFIQUES ESTE MÉTODO BAIXO NINGÚN CONCEPTO
  actualizarPosicion(): void {
    let lenzo = document.getElementById('lenzo') as HTMLCanvasElement;
    let largura = lenzo.width;
    let altura = lenzo.height;

    // Limpar
    this.contextoGrafico.clearRect(0, 0, largura, altura);

    // Eixes (opcional)
    this.contextoGrafico.beginPath();
    this.contextoGrafico.moveTo(0, altura / 2);
    this.contextoGrafico.lineTo(largura, altura / 2);
    this.contextoGrafico.moveTo(largura / 2, 0);
    this.contextoGrafico.lineTo(largura / 2, altura);
    this.contextoGrafico.strokeStyle = '#ccc';
    this.contextoGrafico.stroke();

    // Transformación: centro no medio
    let cx = largura / 2 + this.x;
    let cy = altura / 2 - this.y;

    // Punto
    this.contextoGrafico.beginPath();
    this.contextoGrafico.arc(cx, cy, 5, 0, 2 * Math.PI);
    this.contextoGrafico.fillStyle = 'red';
    this.contextoGrafico.fill();
  }
}
