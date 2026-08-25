# PREGUNTA 2: Comunicación Padre-Hijo con @Output y EventEmitter

## 📋 Objetivo
Implementar comunicación desde un componente **hijo** (controis) hacia el **padre** (app) usando **@Output()** y **EventEmitter**. El hijo emite eventos cuando el usuario cambia los inputs, y el padre recibe esos valores.

## 🎯 Items a completar
1. ✅ Crear EventEmitters en el componente hijo
2. ✅ Emitir eventos desde el método `enviar()` del hijo
3. ✅ Recibir eventos en el componente padre
4. ✅ Actualizar propiedades del padre con los valores recibidos
5. ✅ Dibujar el punto en la gráfica con los valores recibidos

---

## 📝 Explicación paso a paso

### Paso 1: Crear EventEmitters en el componente hijo
```typescript
// En controis.component.ts
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-controis',
  standalone: true,
  imports: [FormsModule]
})
export class ControisComponent {
  x: number = 0;
  y: number = 0;

  // @Output() declara un EventEmitter que emite eventos hacia el componente padre
  // EventEmitter<number> indica que el valor emitido será de tipo number
  @Output() xChange = new EventEmitter<number>();
  @Output() yChange = new EventEmitter<number>();

  // Este método se llama cada vez que el usuario cambia un input
  // Emite los valores actuales de x e y hacia el padre mediante .emit()
  enviar(): void {
    this.xChange.emit(this.x);
    this.yChange.emit(this.y);
  }
}
```

**¿Qué es @Output()?**  
- Marca una propiedad como un evento que se puede escuchar desde el componente padre
- El padre lo escucha con `(xChange)="metodo($event)"` en la plantilla HTML

**¿Qué es EventEmitter?**  
- Un objeto especial que permite emitir valores
- `emit()` envía el valor hacia los listeners
- `EventEmitter<T>` define el tipo del valor emitido

### Paso 2: Conectar inputs en el HTML del hijo
```html
<!-- controis.component.html -->
<div>
  <label>X:</label>
  <!-- El input cambia la propiedad x y llama a enviar() -->
  <input type="number" 
         [(ngModel)]="x" 
         (input)="enviar()" 
         min="-200" 
         max="200" />

  <label>Y:</label>
  <input type="number" 
         [(ngModel)]="y" 
         (input)="enviar()" 
         min="-200" 
         max="200" />
</div>
```

**Flujo:**
1. Usuario escribe en el input
2. `[(ngModel)]` actualiza la propiedad `x` o `y`
3. `(input)` llama a `enviar()`
4. `enviar()` ejecuta `.emit()` para enviar el valor al padre

### Paso 3: Recibir eventos en el componente padre
```typescript
// En app.component.ts
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ControisComponent, GraficaComponent]
})
export class AppComponent {
  x: number = 0;
  y: number = 0;

  // Métodos para recibir valores desde el hijo
  recibirX(dato: number): void {
    this.x = dato;
  }

  recibirY(dato: number): void {
    this.y = dato;
  }
}
```

### Paso 4: Escuchar eventos en la plantilla del padre
```html
<!-- app.component.html -->
<div>
  <!-- (xChange)="recibirX($event)" escucha el evento xChange del hijo -->
  <!-- $event contiene el valor emitido por el hijo -->
  <app-controis 
    (xChange)="recibirX($event)" 
    (yChange)="recibirY($event)"></app-controis>
  
  <!-- La gráfica recibe los valores y dibuja el punto -->
  <app-grafica [x]="x" [y]="y"></app-grafica>
</div>
```

### Paso 5: Dibujar el punto en la gráfica (componente hijo)
```typescript
// En grafica.component.ts
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-grafica',
  standalone: true
})
export class GraficaComponent {
  // @Input() recibe valores desde el padre
  @Input() x: number = 0;
  @Input() y: number = 0;

  private contextoGrafico: CanvasRenderingContext2D;

  ngAfterViewInit(): void {
    this.contextoGrafico = this.canvasRef.nativeElement.getContext('2d')!;
  }

  // Se ejecuta cuando cambia algún @Input
  ngOnChanges(): void {
    this.actualizarPosicion();
  }

  actualizarPosicion(): void {
    // ... código para dibujar el punto en (x, y)
  }
}
```

---

## 🔀 Flujo de datos (Arquitectura)

```
Usuario escribe en input
    ↓
Componente "controis" (hijo)
    ├─ x = 50
    ├─ y = 100
    └─ emit() → xChange: 50, yChange: 100
    ↓
Componente "app" (padre)
    ├─ recibe xChange: 50 → this.x = 50
    ├─ recibe yChange: 100 → this.y = 100
    └─ pasa datos al componente grafica
    ↓
Componente "grafica" (hijo)
    ├─ @Input x: 50
    ├─ @Input y: 100
    └─ dibuja punto en canvas
```

---

## 🔑 Conceptos clave

| Concepto | Explicación |
|----------|-------------|
| **@Output()** | Marca una propiedad como evento emisor del componente |
| **EventEmitter** | Objeto que permite emitir valores |
| **.emit()** | Método que envía un valor a los listeners |
| **$event** | Variable especial en el template que contiene el valor emitido |
| **Padre → Hijo** | Comunicación con `@Input()` y `[propiedad]="valor"` |
| **Hijo → Padre** | Comunicación con `@Output()` y `(evento)="metodo($event)"` |

---

## ✅ Comparación: antes y después

### Antes (zip original)
- `enviar()` es un método vacío
- No hay EventEmitters
- Los inputs no emiten nada
- El padre no puede recibir cambios

### Después (solución)
- `enviar()` emite valores mediante `emit()`
- Se definen `@Output() xChange` y `@Output() yChange`
- Los inputs están vinculados a `enviar()` con `(input)`
- El padre escucha `(xChange)` y `(yChange)` en la plantilla
- El padre actualiza sus propiedades automáticamente
- La gráfica recibe los datos y dibuja el punto

---

## ✅ Resultado final
- El usuario cambia valores en los inputs del componente hijo
- El hijo emite eventos automáticamente
- El padre recibe los valores y los guarda
- La gráfica recibe los valores mediante @Input
- El punto se dibuja según las coordenadas recibidas
- Arquitectura desacoplada y reutilizable

