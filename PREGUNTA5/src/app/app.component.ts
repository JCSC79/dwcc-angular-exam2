import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  // ReactiveFormsModule é necesario para usar formGroup, formControlName, etc. no HTML
  imports: [ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  // ✅ ITEM 1: Crear FormGroup con FormControl y Validators
  // FormGroup agrupa os controis do formulario
  // FormControl representa cada campo individual con validacións asociadas
  formulario = new FormGroup({
    // Validators.required: o campo non pode estar baleiro
    // Validators.min/max: o valor numérico debe estar no intervalo [-200, 200]
    x: new FormControl(0, [Validators.required, Validators.min(-200), Validators.max(200)]),
    y: new FormControl(0, [Validators.required, Validators.min(-200), Validators.max(200)])
  });

  private contextoGrafico!: CanvasRenderingContext2D;

  ngAfterViewInit(): void {
    let lenzo = document.getElementById('lenzo') as HTMLCanvasElement;
    this.contextoGrafico = lenzo.getContext('2d')!;
    this.actualizarPosicion();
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

    // ✅ ITEM 2 & 5: Leer valores del formulario reactivo y dibujar
    // Lemos os valores do formulario reactivo
    let x = this.formulario.value.x ?? 0;
    let y = this.formulario.value.y ?? 0;

    // Transformación: centro no medio
    let cx = largura / 2 + x;
    let cy = altura / 2 - y;

    // Punto
    this.contextoGrafico.beginPath();
    this.contextoGrafico.arc(cx, cy, 5, 0, 2 * Math.PI);
    this.contextoGrafico.fillStyle = 'red';
    this.contextoGrafico.fill();
  }
}