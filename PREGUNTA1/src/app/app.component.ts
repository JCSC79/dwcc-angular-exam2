import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  
  // ✅ ITEM 1: Agregar propiedades x e y al componente
  // Propiedades de clase das coordenadas X e Y do punto
  x: number = 0;
  y: number = 0;

  // ✅ ITEM 3: Usar @ViewChild para acceder al canvas desde TypeScript
  // @ViewChild('lenzo') captura a referencia ao elemento HTML que teña #lenzo
  // ElementRef é o tipo que envolve o elemento nativo do DOM
  @ViewChild('lenzo') canvasRef: ElementRef;
  
  // NON MODIFIQUES ESTA PROPIEDADE BAIXO NINGÚN CONCEPTO
  private contextoGrafico: CanvasRenderingContext2D;

  // ✅ ITEM 3 & 4: Inicializar canvas y dibujar punto
  // ngAfterViewInit execútase despois de que Angular inicialice a vista
  // É o momento correcto para acceder aos elementos do DOM vía @ViewChild
  ngAfterViewInit(): void {
    // Obtemos o contexto 2D do canvas para poder debuxar nel
    this.contextoGrafico = this.canvasRef.nativeElement.getContext('2d')!;
    // Debuxamos a posición inicial (0,0) ao cargar
    this.actualizarPosicion();
  }

  // ✅ ITEM 4 & 5: Dibujar punto y actualizar posición en tiempo real
  // NON MODIFIQUES ESTE MÉTODO BAIXO NINGÚN CONCEPTO
  actualizarPosicion(): void {
    let lenzo = this.canvasRef.nativeElement;
    let largura = lenzo.width;
    let altura = lenzo.height;

    // Limpar canvas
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