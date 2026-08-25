import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CoordenadasService {

  // ✅ ITEM 2: Definir un Subject para emitir coordenadas
  // Subject é un Observable especial que tamén permite emitir valores con .next()
  // Calquera compoñente que se subscriba recibirá os valores emitidos
  // O tipo {x, y} define a forma do obxecto que se vai emitir
  coordenadas$ = new Subject<{ x: number; y: number }>();

  // ✅ ITEM 3: Implementar método actualizar() en el servicio
  // Este método chámase dende controis para publicar novos valores
  // Todos os subscritores recibirán o obxecto {x, y} automaticamente
  actualizar(x: number, y: number): void {
    this.coordenadas$.next({ x, y });
  }

}
