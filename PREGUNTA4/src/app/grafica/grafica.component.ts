import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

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

  // ✅ ITEM 4: Leer parámetros con ActivatedRoute
  // ActivatedRoute dá acceso á información da ruta activa: parámetros, query params, etc.
  private route = inject(ActivatedRoute);

  ngAfterViewInit(): void {
    let lenzo = document.getElementById('lenzo') as HTMLCanvasElement;
    this.contextoGrafico = lenzo.getContext('2d')!;

    // ✅ ITEM 5: Leer parámetros de URL y actualizar
    // paramMap é un Observable que emite cada vez que os parámetros da URL cambian
    // .subscribe() execútase automaticamente con cada cambio de ruta
    // Convertem os valores a number con Number() xa que os parámetros son sempre strings
    this.route.paramMap.subscribe(params => {
      this.x = Number(params.get('x'));
      this.y = Number(params.get('y'));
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
