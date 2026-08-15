import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-grafica',
  standalone: true,
  imports: [],
  templateUrl: './grafica.component.html',
  styleUrl: './grafica.component.css'
})
export class GraficaComponent implements OnChanges {
  // @Input() recibe os valores que o compoñente pai (app) lle pasa vía property binding
  // Cando o pai actualiza [x] ou [y], Angular actualiza automaticamente estas propiedades
  @Input() x: number = 0;
  @Input() y: number = 0;

  private contextoGrafico!: CanvasRenderingContext2D;

  ngAfterViewInit(): void {
    let lenzo = document.getElementById('lenzo') as HTMLCanvasElement;
    this.contextoGrafico = lenzo.getContext('2d')!;
    this.actualizarPosicion();
  }

  // ngOnChanges execútase AUTOMATICAMENTE cada vez que un @Input() cambia de valor
  // SimpleChanges contén os valores anterior e novo de cada propiedade cambiada
  // É o mecanismo correcto para reaccionar a cambios de @Input() en Angular
  ngOnChanges(changes: SimpleChanges): void {
    // Comprobamos que o contexto gráfico xa foi inicializado (pode non estalo na primeira chamada)
    if (this.contextoGrafico) {
      this.actualizarPosicion();
    }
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
