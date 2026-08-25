import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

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

  // ✅ ITEM 1: Crear EventEmitters en el componente hijo
  // @Output() declara un EventEmitter que emite eventos cara o compoñente pai (app)
  // EventEmitter<number> indica que o valor emitido será de tipo number
  @Output() xChange = new EventEmitter<number>();
  @Output() yChange = new EventEmitter<number>();

  // ✅ ITEM 2: Emitir eventos desde el método enviar()
  // Este método chámase cada vez que o usuario cambia un input
  // Emite os valores actuais de x e y cara o pai mediante .emit()
  enviar(): void {
    this.xChange.emit(this.x);
    this.yChange.emit(this.y);
  }

}
