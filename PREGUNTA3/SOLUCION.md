# PREGUNTA 3: Servicios y Observable (Subject) para Comunicación Global

## 📋 Objetivo
Implementar un **servicio compartido** con un **Subject** de RxJS que actúa como bus de eventos global. Permite que **cualquier componente** pueda emitir y recibir valores sin acoplamiento directo entre ellos.

## 🎯 Items a completar
1. ✅ Crear servicio `CoordenadasService`
2. ✅ Definir un Subject para emitir coordenadas
3. ✅ Implementar método `actualizar()` en el servicio
4. ✅ Inyectar el servicio en los componentes
5. ✅ Suscribirse al Subject para recibir cambios
6. ✅ Emitir valores desde el componente hijo

---

## 📝 Explicación paso a paso

### Paso 1: Crear el servicio
```typescript
// En coordenadas.service.ts
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'  // El servicio está disponible en toda la aplicación
})
export class CoordenadasService {

  // Subject es un Observable especial que permite emitir valores
  // Cualquier componente que se suscriba recibirá los valores emitidos
  // El tipo { x: number; y: number } define la forma del objeto que se emite
  coordenadas$ = new Subject<{ x: number; y: number }>();

  // Este método se llama desde los componentes para publicar nuevos valores
  // Todos los subscritores recibirán el objeto {x, y} automáticamente
  actualizar(x: number, y: number): void {
    this.coordenadas$.next({ x, y });
  }
}
```

**¿Qué es un Subject?**
- Es como un "canal de comunicación" que emite valores
- Cualquier componente puede suscribirse con `.subscribe()`
- Cualquier componente puede emitir con `.next()`
- Es un Observable (puede tener múltiples subscriptores)

**¿Qué significa la `$`?**
- Es una convención: los Observables/Subjects se nombran con `$` al final
- Ayuda a identificar de un vistazo que es algo "reactivo"

### Paso 2: Inyectar el servicio en el componente hijo (controis)
```typescript
// En controis.component.ts
import { Component, inject } from '@angular/core';
import { CoordenadasService } from '../coordenadas.service';

@Component({
  selector: 'app-controis',
  standalone: true,
  imports: [FormsModule]
})
export class ControisComponent {
  x: number = 0;
  y: number = 0;

  // Inyección de dependencias usando inject()
  // Es equivalente a constructor(private service: CoordenadasService)
  private servicio = inject(CoordenadasService);

  // Se ejecuta cuando el usuario cambia un input
  enviar(): void {
    // Llamamos al método del servicio para publicar los valores
    this.servicio.actualizar(this.x, this.y);
  }
}
```

**¿Qué es `inject()`?**
- Función de Angular que inyecta dependencias
- Es la forma moderna de inyectar servicios
- Alternativa a `constructor(private servicio: CoordenadasService)`

### Paso 3: Suscribirse al Subject en la gráfica
```typescript
// En grafica.component.ts
import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CoordenadasService } from '../coordenadas.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-grafica',
  standalone: true
})
export class GraficaComponent implements OnInit, OnDestroy {
  x: number = 0;
  y: number = 0;

  private servicio = inject(CoordenadasService);
  private suscripcion!: Subscription;  // Guardamos la suscripción para desuscribirse

  ngOnInit(): void {
    // Al inicializar el componente, nos suscribimos al Subject
    // Cada vez que se emita un valor, se ejecuta esta función
    this.suscripcion = this.servicio.coordenadas$.subscribe((coords) => {
      this.x = coords.x;
      this.y = coords.y;
      this.actualizarPosicion();
    });
  }

  ngOnDestroy(): void {
    // Importante: desuscribirse al destruir el componente para evitar memory leaks
    this.suscripcion.unsubscribe();
  }

  actualizarPosicion(): void {
    // ... código para dibujar el punto en (x, y)
  }
}
```

**¿Por qué desuscribirse?**
- Si no nos desuscribimos, la suscripción sigue activa
- Cuando el componente se destruye, la suscripción sigue emitiendo
- Esto causa memory leaks (fugas de memoria)

### Paso 4: Flujo completo
```
Usuario escribe en input (controis)
    ↓
Método enviar() del hijo
    ↓
servicio.actualizar(x, y)
    ↓
Subject emite { x: 50, y: 100 }
    ↓
Todos los subscriptores reciben el valor
    ├─ grafica.component recibe y dibuja
    └─ Cualquier otro componente que esté suscrito
```

---

## 🔑 Conceptos clave

| Concepto | Explicación |
|----------|-------------|
| **Subject** | Observable que permite emitir valores (`next()`) |
| **Observable** | Stream de datos que puede ser observado |
| **subscribe()** | Se suscribe a los cambios del Observable |
| **next()** | Emite un nuevo valor |
| **Subscription** | Representa la suscripción activa |
| **unsubscribe()** | Cancela la suscripción |
| **OnInit** | Lifecycle hook que se ejecuta al inicializar |
| **OnDestroy** | Lifecycle hook que se ejecuta al destruir el componente |
| **@Injectable()** | Marca una clase como servicio inyectable |
| **providedIn: 'root'** | El servicio está disponible en toda la aplicación (singleton) |

---

## 📊 Comparación de patrones de comunicación

### Patrón 1: @Input / @Output (Pregunta 2)
```
Padre ←→ Hijo (directo)
- Acoplamiento: alto
- Uso: comunicación entre componentes relacionados
```

### Patrón 2: Subject/Observable (Pregunta 3)
```
Componente A → Servicio ← Componente B (indirecto)
- Acoplamiento: bajo
- Uso: comunicación global, componentes independientes
```

---

## ✅ Comparación: antes y después

### Antes (zip original)
- El servicio está vacío
- No hay Subject
- Los componentes no pueden comunicarse

### Después (solución)
- Se crea un Subject en el servicio
- Se implementa el método `actualizar()`
- Los componentes inyectan el servicio
- El hijo emite valores con `actualizar()`
- La gráfica se suscribe al Subject
- La gráfica se desuscribe en `ngOnDestroy()`

---

## ⚠️ Patrón alternativo: Async Pipe
```html
<!-- Opción más moderna con async pipe -->
<div>{{ (servicio.coordenadas$ | async)?.x }}</div>
```
- El async pipe se suscribe y desuscribe automáticamente
- No necesita `Subscription` ni `unsubscribe()`
- Más seguro contra memory leaks

---

## ✅ Resultado final
- El componente hijo emite coordenadas
- El servicio recibe y redistribuye los datos
- Todos los componentes suscritos reciben las actualizaciones
- Comunicación desacoplada y escalable
- Arquitectura type-safe con TypeScript

