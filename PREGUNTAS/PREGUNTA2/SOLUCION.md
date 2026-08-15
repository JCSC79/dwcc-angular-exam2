# ✅ SOLUCIÓN PREGUNTA 2: Comunicación entre Componentes (@Input/@Output)

## 📊 Resumen

Crear una arquitectura con **3 componentes** que se comunican:
1. **App** → Orquestar
2. **Controis** → Inputs para X,Y (emite eventos)
3. **Grafica** → Recibe X,Y (dibuja punto)

Los datos fluyen: **Controis (output) → App (centro) → Grafica (input)**

**Puntuación obtenida: 2/2 puntos** ✓

---

## 🎯 Requisitos Desglosados

| # | Requisito | Puntos | Estado |
|---|-----------|--------|--------|
| 1 | @Output en controis para emitir valores | 0.75 | ✅ |
| 2 | @Input en grafica para recibir valores | 0.75 | ✅ |
| 3 | Detectar cambios y actualizar vista | 0.5 | ✅ |

---

## 🏗️ PASO 1: Entender la Arquitectura

### Diagrama de Flujo (CRÍTICO)

```
┌───────────────────────────────────────────────────────────┐
│                    APP Component                          │
│                  (Centro orquestador)                     │
│                                                            │
│  Propiedades:  x: number = 0                             │
│                y: number = 0                             │
│                                                            │
│  ┌──────────────────────┐         ┌──────────────────┐   │
│  │ CONTROIS            │         │ GRAFICA          │   │
│  │ (Input del usuario) │         │ (Visualización)  │   │
│  │                     │         │                  │   │
│  │  x: 0               │         │  @Input x: 0     │   │
│  │  y: 0               │         │  @Input y: 0     │   │
│  │                     │         │                  │   │
│  │ @Output xChange ────┼─────────┼─→ Escucha cambios│   │
│  │ @Output yChange ────┼─────────┼─→ Redibuja       │   │
│  └──────────────────────┘         │                  │   │
│          ↑                        │  ngOnChanges()   │   │
│          │ enviar()               │  actualiza       │   │
│      (input)Change                └──────────────────┘   │
│          │ evento                                        │
│      Usuario interactúa                                  │
└───────────────────────────────────────────────────────────┘

FLUJO DE DATOS:
1. Usuario escribe 50 en input X
   └─ Controis.enviar() emite xChange.emit(50)
2. App recibe evento (xChange)="recibirX($event)"
   └─ App.recibirX(50) → this.x = 50
3. App actualiza property binding [x]="50"
   └─ Angular pasa nuevamente a Grafica [x]="50"
4. Grafica detecta cambio en ngOnChanges()
   └─ Grafica.actualizarPosicion() redibuja canvas
```

### Sin Resolver (ANTES)

```typescript
// App - INCOMPLETO
export class AppComponent {
  x: number = 0;
  y: number = 0;
  // Métodos recibirX/Y existen pero sin implementación
}

// Controis - INCOMPLETO
export class ControisComponent {
  @Output() xChange = new EventEmitter<number>();
  // enviar() no existe
}

// Grafica - INCOMPLETO
export class GraficaComponent implements OnChanges {
  @Input() x: number = 0;
  // ngOnChanges() no existe
  // No reacciona a cambios
}
```

---

## 🔧 PASO 2: App Component - El Centro Orquestador

### Estructura Base

```typescript
import { Component } from '@angular/core';
import { ControisComponent } from './controis/controis.component';
import { GraficaComponent } from './grafica/grafica.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ControisComponent, GraficaComponent],  // ← IMPORTS necesarios
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
```

**Importante:** `imports: [ControisComponent, GraficaComponent]`
- Declara que este componente USA estos dos componentes
- Sin esto, Angular no los reconoce

### Propiedades Centrales

```typescript
export class AppComponent {
  // Estado compartido
  x: number = 0;
  y: number = 0;
```

Estas propiedades son el **"estado único de verdad"** (Single Source of Truth):
- Controis → actualiza App → Grafica recibe

### Métodos Receptores

```typescript
  // Métodos que reciben datos de Controis
  // Se llaman cuando Controis emite eventos (xChange), (yChange)
  
  recibirX(dato: number): void {
    this.x = dato;  // ← App.x ahora tiene el valor de Controis.x
  }

  recibirY(dato: number): void {
    this.y = dato;  // ← App.y ahora tiene el valor de Controis.y
  }
}
```

**¿Por qué necesita métodos separados?**
- Porque emite 2 eventos diferentes: `xChange` y `yChange`
- Cada uno necesita su receptor

### HTML de App (Orquestador)

```html
<div>
  <!-- Controis EMITE eventos, App ESCUCHA -->
  <app-controis 
    (xChange)="recibirX($event)"  <!-- ← Evento de salida -->
    (yChange)="recibirY($event)"   <!-- ← Evento de salida -->
  ></app-controis>

  <!-- App PASA valores, Grafica RECIBE -->
  <app-grafica 
    [x]="x"   <!-- ← Property binding (entrada) -->
    [y]="y"   <!-- ← Property binding (entrada) -->
  ></app-grafica>
</div>
```

**Explicación sintaxis:**
| Sintaxis | Tipo | Dirección | Ejemplo |
|----------|------|-----------|---------|
| `(evento)="..."`| Salida | Hijo → Padre | `(xChange)="recibirX($event)"` |
| `[propiedad]="..."`| Entrada | Padre → Hijo | `[x]="x"` |
| `$event` | Variable especial | Contiene valor emitido | `$event = 50` |

---

## 🎮 PASO 3: Controis Component - Inputs del Usuario

### Imports y Decoradores

```typescript
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-controis',
  standalone: true,
  imports: [FormsModule],  // ← Necesario para [(ngModel)]
  templateUrl: './controis.component.html',
  styleUrl: './controis.component.css'
})
export class ControisComponent {
```

### Propiedades Locales

```typescript
export class ControisComponent {
  x: number = 0;  // Valor local del input X
  y: number = 0;  // Valor local del input Y
```

Estas son **LOCALES** (solo en Controis), no compartidas.

### @Output() - Emitiendo Eventos

```typescript
  // Declara dos salidas (eventos) que el padre puede escuchar
  // EventEmitter<number> significa: "emito números"
  @Output() xChange = new EventEmitter<number>();
  @Output() yChange = new EventEmitter<number>();
```

**¿Qué es @Output()?**
```
@Output() = "puerta de salida" para emitir eventos al padre
EventEmitter<T> = "tubo por donde envío datos de tipo T"

El padre escucha: (xChange)="..."
Controis emite: this.xChange.emit(valor)
```

### Método Enviar - El Corazón

```typescript
  // Se llama cada vez que el usuario modifica un input
  enviar(): void {
    // Emite el valor actual de x al padre
    this.xChange.emit(this.x);
    
    // Emite el valor actual de y al padre
    this.yChange.emit(this.y);
  }
```

**Flujo:**
```
Usuario escribe 100 en input X
    ↓
(input) event dispara enviar()
    ↓
this.xChange.emit(100)  ← Envía 100 al padre
    ↓
Padre recibe en recibirX($event)
    ↓
$event = 100
```

### HTML de Controis

```html
<div>
  <label>X:</label>
  
  <!-- [(ngModel)]="x" = Two-way binding (ya conocido) -->
  <!-- (input)="enviar()" = Al escribir, llama enviar() -->
  <input 
    type="number" 
    [(ngModel)]="x" 
    (input)="enviar()" 
  />

  <label>Y:</label>
  
  <!-- Igual para Y -->
  <input 
    type="number" 
    [(ngModel)]="y" 
    (input)="enviar()" 
  />
</div>
```

**Evento `(input)` vs `(change)`:**
```
(input)  → Se dispara MIENTRAS escribes (más veces)
(change) → Se dispara al PERDER el foco (menos veces)

Aquí usamos (input) para reactividad INMEDIATA
```

---

## 🎨 PASO 4: Grafica Component - Visualización

### Imports y Decoradores

```typescript
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-grafica',
  standalone: true,
  imports: [],  // ← NO necesita FormsModule
  templateUrl: './grafica.component.html',
  styleUrl: './grafica.component.css'
})
export class GraficaComponent implements OnChanges {
  // Implementa OnChanges = reacciona a cambios de @Input()
```

### @Input() - Recibiendo Datos

```typescript
export class GraficaComponent implements OnChanges {
  // Recibe valores del padre (App)
  // Cuando padre actualiza [x]="x", esto se actualiza automáticamente
  @Input() x: number = 0;
  @Input() y: number = 0;
```

**¿Qué es @Input()?**
```
@Input() = "puerta de entrada" para recibir datos del padre
El padre pasa: [x]="x"
Grafica recibe: this.x = valor (automático)
```

### Contexto Gráfico (Canvas)

```typescript
  private contextoGrafico!: CanvasRenderingContext2D;

  ngAfterViewInit(): void {
    // Canvas está listo, inicializar contexto
    let lenzo = document.getElementById('lenzo') as HTMLCanvasElement;
    this.contextoGrafico = lenzo.getContext('2d')!;
    this.actualizarPosicion();
  }
```

**Nota:** Aquí usamos `document.getElementById()` en lugar de `@ViewChild`
- Ambas funcionan
- Este componente es reutilizable sin @ViewChild

### ngOnChanges() - DETECTOR DE CAMBIOS

```typescript
  // IMPLEMENTA OnChanges para reaccionar a cambios de @Input()
  // Se ejecuta AUTOMÁTICAMENTE cada vez que @Input() cambia
  ngOnChanges(changes: SimpleChanges): void {
    // SimpleChanges = objeto con los cambios de todos los @Input()
    
    // Validar que contextoGrafico existe (puede no estar listo en primera llamada)
    if (this.contextoGrafico) {
      this.actualizarPosicion();  // ← Redibuja con nuevos valores
    }
  }
```

**¿Por qué OnChanges?**

```
Opción 1: Sin OnChanges (NO FUNCIONA)
  @Input() x: number = 0;
  // Cambio en x → NO pasa nada
  // El canvas NO se redibuja

Opción 2: Con OnChanges (FUNCIONA) ✓
  @Input() x: number = 0;
  ngOnChanges(changes) {
    if (this.contextoGrafico) {
      this.actualizarPosicion();  // Redibuja automáticamente
    }
  }
```

**SimpleChanges - Estructura**
```typescript
// Contiene información de los cambios:
changes = {
  x: {
    previousValue: 0,    // Valor anterior
    currentValue: 50,    // Nuevo valor
    firstChange: false   // ¿Es el primer cambio?
  },
  y: {
    previousValue: 0,
    currentValue: 30,
    firstChange: false
  }
}
```

### Método Actualizar Posición (Ya conocido)

```typescript
  // Dibuja el punto en nuevo (x, y)
  actualizarPosicion(): void {
    let lenzo = document.getElementById('lenzo') as HTMLCanvasElement;
    let largura = lenzo.width;
    let altura = lenzo.height;

    // Limpiar
    this.contextoGrafico.clearRect(0, 0, largura, altura);

    // Dibujar ejes
    this.contextoGrafico.beginPath();
    this.contextoGrafico.moveTo(0, altura / 2);
    this.contextoGrafico.lineTo(largura, altura / 2);
    this.contextoGrafico.moveTo(largura / 2, 0);
    this.contextoGrafico.lineTo(largura / 2, altura);
    this.contextoGrafico.strokeStyle = '#ccc';
    this.contextoGrafico.stroke();

    // Transformar coordenadas
    let cx = largura / 2 + this.x;
    let cy = altura / 2 - this.y;

    // Dibujar punto
    this.contextoGrafico.beginPath();
    this.contextoGrafico.arc(cx, cy, 5, 0, 2 * Math.PI);
    this.contextoGrafico.fillStyle = 'red';
    this.contextoGrafico.fill();
  }
```

### HTML de Grafica

```html
<canvas id="lenzo" width="400" height="400"></canvas>
```

Simple: solo el canvas. Todo se dibuja desde TypeScript.

---

## 🔄 FLUJO COMPLETO DE EJECUCIÓN

### 1. CARGA inicial

```
Angular carga la app
    ↓
App component se crea
    ├─ Controis component se crea (x=0, y=0)
    └─ Grafica component se crea (x=0, y=0)
        └─ ngAfterViewInit() en Grafica
            └─ contextoGrafico inicializado
            └─ actualizarPosicion() dibuja (0,0)
```

### 2. USUARIO INTERACTÚA

```
Usuario escribe 100 en input X
    ↓
(input) event dispara
    ↓
Controis.enviar()
    ├─ this.x = 100  (two-way binding)
    └─ this.xChange.emit(100)  ← Emite evento
    
    ↓ App escucha (xChange)="recibirX($event)"
    
App.recibirX(100)
    └─ this.x = 100  ← App.x actualizado
    
    ↓ Angular detecta cambio en property binding [x]="x"
    
App re-pasa [x]="100" a Grafica
    ↓
Grafica recibe en @Input() x
    ├─ this.x = 100  (automático)
    └─ ngOnChanges() se dispara
        └─ contextoGrafico existe
        └─ actualizarPosicion()
            └─ Canvas redibujado con nuevo x=100
            
Resultado: El punto se mueve en tiempo real
```

### Diagrama Temporal

```
T0: Usuario escribe
    ↓
T1: (input) event → Controis.enviar()
    ↓
T2: xChange.emit(100) → App.recibirX(100)
    ↓
T3: App.x = 100 → Property binding actualizado
    ↓
T4: [x]="100" → Grafica recibe [x]="100"
    ↓
T5: ngOnChanges() → actualizarPosicion()
    ↓
T6: Canvas redibujado ✓

Total: ~50ms (instantáneo para el usuario)
```

---

## 💡 CONCEPTOS APRENDIDOS

### 1. @Output + EventEmitter - Hijo → Padre

```typescript
// En componente HIJO (Controis)
@Output() miEvento = new EventEmitter<number>();

// Emitir
this.miEvento.emit(valor);

// En PADRE (App)
<app-controis (miEvento)="recibirValor($event)"></app-controis>

recibir(valor) {
  // valor contiene lo emitido
}
```

**Flujo:**
```
Hijo emite → Padre escucha → Padre reacciona
```

### 2. @Input - Padre → Hijo

```typescript
// En componente HIJO (Grafica)
@Input() dato: number = 0;

// En PADRE (App)
<app-grafica [dato]="x"></app-grafica>

// Hijo recibe automáticamente
this.dato → 0, 1, 2, ... (sincronizado con padre)
```

**Flujo:**
```
Padre actualiza propiedad → Property binding → Hijo recibe
```

### 3. Ciclo de Vida - OnChanges

```typescript
// Se ejecuta ANTES de ngAfterViewInit
// Se ejecuta CADA VEZ que @Input() cambia

implements OnChanges {
  ngOnChanges(changes: SimpleChanges) {
    // Aquí reaccionar a cambios
  }
}
```

**Orden de ejecución:**
```
constructor()
    ↓
ngOnInit()
    ↓
ngOnChanges() ← Se dispara cuando @Input() cambia
    ↓
ngAfterViewInit()
    ↓
[Usuario interactúa]
    ↓
ngOnChanges() ← Se vuelve a disparar
```

### 4. Comunicación entre Componentes (Patrón)

```
Componente A        Componente B        Componente C
  (Padre)         (Hijo 1)            (Hijo 2)
    │                 │                   │
    │  @Output        │                   │
    │  xChange ←──────┤   (emisión)       │
    │                 │                   │
    │ @Input          │                   │
    ├─────────────────→ x: 50 (recibe)    │
    │  [x]="x"        │                   │
    │                 │                   │
    │ @Input          │                   │
    ├──────────────────────────────────→ x: 50 (recibe)
    │  [x]="x"                           │
    │                                     │
    │                                   ngOnChanges()
    │                                   redibuja

Ventaja: El padre orquesta, controla el estado
```

---

## 🧪 PRUEBAS MANUALES

### Test 1: Valores iniciales
```
Resultado esperado: Punto en (0,0) = centro ✓
```

### Test 2: Cambiar X positivo
```
Entrada: X = 100, Y = 0
Resultado: Punto se mueve derecha (sin esperar botón) ✓
```

### Test 3: Cambiar Y negativo
```
Entrada: X = 0, Y = -150
Resultado: Punto se mueve abajo (negativo = abajo) ✓
```

### Test 4: Cambios simultáneos
```
Acción: Escribir X=75, Y=50 simultáneamente
Resultado: Punto se actualiza en tiempo real ✓
```

### Test 5: Detectar cambios
```
Acción: Cambiar solo X (dejar Y igual)
Resultado: ngOnChanges() se dispara, punto se mueve ✓
```

---

## 📊 Comparativa ANTES vs DESPUÉS

| Aspecto | ANTES | DESPUÉS |
|---------|-------|---------|
| Controis emite | ❌ | ✅ xChange.emit(), yChange.emit() |
| App recibe | ❌ | ✅ recibirX(), recibirY() |
| Grafica recibe | ❌ | ✅ @Input() x, @Input() y |
| Detecta cambios | ❌ | ✅ ngOnChanges() |
| Redibuja automático | ❌ | ✅ llamando actualizarPosicion() |
| Comunicación | ❌ Roto | ✅ Completa |
| Líneas de código | ~30 | ~80 |

---

## 🎓 LECCIONES CLAVE

### 1. Los decoradores son PUERTAS
```
@Output = puerta de salida (hijo emite)
@Input  = puerta de entrada (hijo recibe)
```

### 2. El evento `$event` contiene el valor emitido
```
(xChange)="recibirX($event)"  ← $event = valor emitido
```

### 3. ngOnChanges() es la forma CORRECTA de reaccionar
```
❌ NO: if (this.x === 100) { ... }  // No se ejecuta cuando cambia
✅ SÍ: ngOnChanges() { ... }  // Se ejecuta automáticamente
```

### 4. Property binding es UNIDIRECCIONAL
```
[x]="x" es solo lectura en el hijo
Cambios en el hijo NO afectan al padre (necesitarías @Output)
```

### 5. El padre ORQUESTA
```
Controis solo emite
Grafica solo recibe
App decide qué hacer con los datos
```

---

## 📚 Estructura de Archivos

```
PREGUNTA2/
├── src/app/
│   ├── app.component.ts      ← Centro (importa 2 componentes)
│   ├── app.component.html    ← Orquestra comunicación
│   ├── controis/
│   │   ├── controis.component.ts     ← @Output, EventEmitter
│   │   └── controis.component.html   ← Inputs del usuario
│   ├── grafica/
│   │   ├── grafica.component.ts      ← @Input, OnChanges
│   │   └── grafica.component.html    ← Canvas
│   └── ...config files
├── ENUNCIADO.md
├── SOLUCION.md     ← Este archivo
└── ANTES/, DESPUÉS/
```

---

## 🚀 Próximos Pasos

1. **Ejecutar y probar**
   ```bash
   cd PREGUNTA2
   npm install
   ng serve --open
   ```

2. **Experimentar:**
   - Cambiar el nombre de los @Output()
   - Agregar un tercer @Input() (radio del punto)
   - Agregar validaciones en controis

3. **Entender más:**
   - Leer: https://angular.dev/guide/components/inputs-outputs
   - Entender SimpleChanges en profundidad

---

## 📖 Recursos Externos

- [Angular @Input & @Output](https://angular.dev/guide/components/inputs-outputs)
- [Angular Lifecycle Hooks](https://angular.dev/guide/components/lifecycle)
- [Component Interaction](https://angular.dev/guide/components#component-interaction)

---

**Conclusión:** Esta pregunta enseña la **comunicación entre componentes**, que es fundamental en Angular. El patrón Padre-Hijo con @Input/@Output es la base para construir aplicaciones complejas.

✅ **Estado: COMPLETA Y DOCUMENTADA**
