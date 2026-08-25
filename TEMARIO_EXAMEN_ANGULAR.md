# 📚 TEMARIO PARA EXAMEN ANGULAR - Tópicos Clave

**Última actualización:** 2026-08-25  
**Nivel:** Angular 17+ (Standalone Components)  
**Tiempo de preparación recomendado:** 15-20 horas

---

## 🎯 Introducción

Este documento es un **temario completo** de los conceptos que necesitas dominar para resolver un examen análogo al que contiene 5 preguntas progresivas de Angular.

Las 5 preguntas cubren:
1. **Basic Fundamentals** - DOM access y data binding
2. **Component Communication** - Padre a hijo (unidireccional)
3. **Services & Reactive** - Comunicación global con RxJS
4. **Routing** - SPA con rutas dinámicas
5. **Forms** - Validación reactiva avanzada

---

## 📊 Tabla Resumen por Tópico

| Tópico | Dificultad | Pregunta | Horas | Prioridad |
|--------|-----------|----------|-------|-----------|
| **FUNDAMENTALS** |
| TypeScript Basics | ⭐ | 1-5 | 2h | 🔴 CRÍTICA |
| Componentes Angular | ⭐ | 1-5 | 2h | 🔴 CRÍTICA |
| Templates & Bindings | ⭐ | 1,2 | 2h | 🔴 CRÍTICA |
| **DOM & VIEWS** |
| @ViewChild & ElementRef | ⭐ | 1 | 1h | 🟠 IMPORTANTE |
| Two-Way Binding [(ngModel)] | ⭐ | 1 | 1h | 🟠 IMPORTANTE |
| Lifecycle Hooks | ⭐ | 1,3,4 | 1.5h | 🟠 IMPORTANTE |
| Canvas 2D API | ⭐ | 1 | 1h | 🟡 MEDIA |
| **COMMUNICATION** |
| @Output & EventEmitter | ⭐⭐ | 2 | 1.5h | 🟠 IMPORTANTE |
| @Input Properties | ⭐⭐ | 2 | 1h | 🟠 IMPORTANTE |
| Componentes Padre-Hijo | ⭐⭐ | 2,3 | 1.5h | 🟠 IMPORTANTE |
| Property & Event Binding | ⭐⭐ | 2 | 1h | 🟠 IMPORTANTE |
| **SERVICES & RxJS** |
| Inyección de Dependencias (DI) | ⭐⭐ | 3,4 | 2h | 🟠 IMPORTANTE |
| Services & inject() | ⭐⭐ | 3,4 | 1.5h | 🟠 IMPORTANTE |
| RxJS Subject | ⭐⭐⭐ | 3 | 2h | 🟠 IMPORTANTE |
| Observable & subscribe() | ⭐⭐⭐ | 3,4 | 2h | 🟠 IMPORTANTE |
| Operators (map, filter, etc) | ⭐⭐⭐ | 3,4 | 1h | 🟡 MEDIA |
| **ROUTER** |
| Angular Router Basics | ⭐⭐ | 4 | 1.5h | 🟠 IMPORTANTE |
| Rutas Paramétradas | ⭐⭐ | 4 | 1.5h | 🟠 IMPORTANTE |
| router.navigate() | ⭐⭐ | 4 | 1h | 🟠 IMPORTANTE |
| ActivatedRoute | ⭐⭐⭐ | 4 | 1.5h | 🟠 IMPORTANTE |
| paramMap Observable | ⭐⭐⭐ | 4 | 1h | 🟠 IMPORTANTE |
| **FORMS** |
| FormGroup & FormControl | ⭐⭐⭐ | 5 | 2h | 🟠 IMPORTANTE |
| Validators | ⭐⭐⭐ | 5 | 1.5h | 🟠 IMPORTANTE |
| Reactive Forms | ⭐⭐⭐⭐ | 5 | 2.5h | 🔴 CRÍTICA |
| Dynamic CSS Classes | ⭐⭐ | 5 | 1h | 🟡 MEDIA |
| Error Messages | ⭐⭐ | 5 | 1h | 🟡 MEDIA |

---

## 🔴 NIVEL 1: FUNDAMENTALS (Prerequisitos)

### 1.1 TypeScript Basics
**¿Qué necesitas saber?**
- ✅ Tipos básicos: `number`, `string`, `boolean`, `any`, `unknown`
- ✅ Interfaces y tipos personalizados
- ✅ Genéricos: `T`, `EventEmitter<number>`, `Observable<any>`
- ✅ Decoradores: `@Component`, `@Input`, `@Output`, `@ViewChild`
- ✅ Modificadores: `private`, `public`, readonly

**¿Dónde aparece en el examen?**
```typescript
// Genéricos en EventEmitter
@Output() xChange = new EventEmitter<number>();

// Tipos personalizados
{ x: number; y: number }

// Decoradores
@ViewChild('lenzo') canvasRef: ElementRef;
```

**Recursos de estudio:**
- TypeScript Handbook: types-basics
- PREGUNTA 1-5: Todos usan tipos fuertemente tipados

---

### 1.2 Componentes Angular (Standalone)
**¿Qué necesitas saber?**
- ✅ Estructura de un componente: `@Component` decorator
- ✅ Standalone components (sin NgModule)
- ✅ Propiedades y métodos del componente
- ✅ `selector`, `templateUrl`, `styleUrls`
- ✅ `imports` array para dependencias

**¿Dónde aparece en el examen?**
```typescript
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html'
})
export class AppComponent { }
```

**Recursos de estudio:**
- Angular Docs: Components
- PREGUNTA 1-5: Todos son componentes standalone

---

### 1.3 Templates & Bindings
**¿Qué necesitas saber?**
- ✅ **Interpolación:** `{{ expresion }}`
- ✅ **Property binding:** `[propiedad]="valor"`
- ✅ **Event binding:** `(evento)="metodo()"`
- ✅ **Two-way binding:** `[(ngModel)]="propiedad"`
- ✅ **Class binding:** `[class.nombre]="condicion"`
- ✅ **Structural directives:** `@if`, `@for`, `@switch` (Angular 17+)

**Tabla de Bindings:**

| Binding | Sintaxis | Uso | Ejemplo |
|---------|----------|-----|---------|
| Interpolación | `{{ }}` | Mostrar datos | `{{ x }}` |
| Property | `[ ]` | Pasar datos | `[x]="10"` |
| Event | `( )` | Escuchar eventos | `(click)="enviar()"` |
| Two-way | `[( )]` | Entrada/salida | `[(ngModel)]="x"` |
| Class | `[class.]` | CSS dinámico | `[class.activo]="true"` |
| Attribute | `[attr.]` | Atributos HTML | `[attr.id]="nombre"` |

**¿Dónde aparece en el examen?**
```html
<!-- Property binding -->
<app-componente [x]="miX"></app-componente>

<!-- Event binding -->
<button (click)="enviar()">Enviar</button>

<!-- Two-way binding -->
<input [(ngModel)]="x" />

<!-- Class binding -->
<div [class.valido]="formulario.valid"></div>
```

**Recursos de estudio:**
- Angular Docs: Template Syntax
- PREGUNTA 1: Two-way binding
- PREGUNTA 2: Property y event binding
- PREGUNTA 5: Class binding

---

## 🟠 NIVEL 2: DOM & VIEWS (Intermedio)

### 2.1 @ViewChild & ElementRef
**¿Qué necesitas saber?**
- ✅ `@ViewChild()` accede a elementos del template
- ✅ `ElementRef` envuelve elementos HTML nativos
- ✅ `.nativeElement` para acceso directo
- ✅ Lifecycle hook `ngAfterViewInit()` para uso seguro
- ✅ Template reference variables: `#nombre`

**Sintaxis:**
```typescript
// Declarar la referencia
@ViewChild('lenzo') canvasRef: ElementRef;

// Usar en ngAfterViewInit()
ngAfterViewInit(): void {
  const canvas = this.canvasRef.nativeElement;
  const ctx = canvas.getContext('2d');
}
```

**HTML Template:**
```html
<canvas #lenzo width="400" height="400"></canvas>
```

**¿Por qué se necesita ngAfterViewInit?**
- Angular aún no ha procesado el template en `ngOnInit()`
- `ngAfterViewInit()` se ejecuta **después** de renderizar

**Recursos de estudio:**
- Angular Docs: Component Lifecycle
- PREGUNTA 1: Ejemplo práctico de @ViewChild

---

### 2.2 Two-Way Binding [(ngModel)]
**¿Qué necesitas saber?**
- ✅ Sintaxis: `[(ngModel)]="propiedad"`
- ✅ Equivale a: `[ngModel]="prop"` + `(ngModelChange)="prop=$event"`
- ✅ Requiere `FormsModule` en `imports`
- ✅ Actualiza automáticamente en ambas direcciones
- ✅ Se dispara `ngModelChange` cuando el usuario cambia el valor

**Sintaxis:**
```typescript
// En el componente
export class AppComponent {
  x: number = 0;
  
  actualizarPosicion(): void {
    // x se actualiza automáticamente por el two-way binding
    console.log(this.x); // Cambió sin hacer nada
  }
}
```

```html
<!-- En el template -->
<input type="number" [(ngModel)]="x" (ngModelChange)="actualizarPosicion()" />
```

**¿Dónde aparece en el examen?**
- PREGUNTA 1: Es la característica principal
- PREGUNTA 2-5: No se usa (se usan otros patrones)

**Recursos de estudio:**
- Angular Docs: NgModel
- PREGUNTA 1/SOLUCION.md: Explicación detallada

---

### 2.3 Lifecycle Hooks
**¿Qué necesitas saber?**
- ✅ `ngOnInit()`: Después de crear el componente
- ✅ `ngAfterViewInit()`: Después de renderizar el template
- ✅ `ngOnDestroy()`: Antes de destruir el componente
- ✅ Otros: ngOnChanges, ngDoCheck, ngAfterContentInit

**Tabla de Lifecycle:**

| Hook | Cuándo | Uso |
|------|--------|-----|
| `ngOnInit()` | Después de crear | Inicializar propiedades |
| `ngAfterViewInit()` | Después de renderizar | Acceder a @ViewChild |
| `ngOnDestroy()` | Antes de destruir | Limpiar subscripciones |
| `ngOnChanges()` | Cambio en @Input | Reaccionar a cambios |

**Ejemplo:**
```typescript
export class AppComponent implements OnInit, AfterViewInit {
  ngOnInit(): void {
    console.log('Componente creado');
  }
  
  ngAfterViewInit(): void {
    console.log('Template renderizado');
  }
  
  ngOnDestroy(): void {
    console.log('Limpiando recursos');
  }
}
```

**Recursos de estudio:**
- Angular Docs: Lifecycle Hooks
- PREGUNTA 1: Usa ngAfterViewInit
- PREGUNTA 3,4: Usan ngOnInit

---

### 2.4 Canvas 2D API
**¿Qué necesitas saber?**
- ✅ `getContext('2d')` para dibujar
- ✅ Métodos: `clearRect()`, `beginPath()`, `moveTo()`, `lineTo()`, `arc()`, `fill()`, `stroke()`
- ✅ Propiedades: `fillStyle`, `strokeStyle`
- ✅ Coordenadas: origen en esquina superior izquierda
- ✅ Transformación de coordenadas matemáticas

**Tabla de Métodos:**

| Método | Uso | Ejemplo |
|--------|-----|---------|
| `clearRect(x, y, w, h)` | Limpiar área | `ctx.clearRect(0, 0, 400, 400)` |
| `beginPath()` | Iniciar camino | `ctx.beginPath()` |
| `moveTo(x, y)` | Mover punto | `ctx.moveTo(100, 100)` |
| `lineTo(x, y)` | Dibujar línea | `ctx.lineTo(200, 200)` |
| `arc(x, y, r, a1, a2)` | Dibujar círculo | `ctx.arc(100, 100, 5, 0, Math.PI*2)` |
| `fill()` | Rellenar | `ctx.fill()` |
| `stroke()` | Trazar línea | `ctx.stroke()` |

**Ejemplo completo:**
```typescript
// Acceder al canvas
const canvas = document.getElementById('lenzo') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;

// Limpiar
ctx.clearRect(0, 0, 400, 400);

// Dibujar punto en (100, 100)
ctx.fillStyle = 'red';
ctx.beginPath();
ctx.arc(100, 100, 5, 0, Math.PI * 2);
ctx.fill();
```

**Transformación de coordenadas:**
```typescript
// Convertir de coordenadas matemáticas a canvas
const canvasX = 200 + x;      // Centro en (200, 200)
const canvasY = 200 - y;      // Y invertido (matemático)
```

**Recursos de estudio:**
- MDN: Canvas API
- PREGUNTA 1/SOLUCION.md: Ejemplo práctico

---

## 🟠 NIVEL 3: COMMUNICATION (Intermedio-Avanzado)

### 3.1 @Output & EventEmitter
**¿Qué necesitas saber?**
- ✅ `@Output()` expone un EventEmitter del hijo
- ✅ `EventEmitter<T>` emite valores de tipo T
- ✅ `.emit()` para enviar valores
- ✅ El padre escucha con `(evento)="metodo($event)"`
- ✅ `$event` contiene el valor emitido

**Sintaxis - Hijo:**
```typescript
export class ChildComponent {
  @Output() xChange = new EventEmitter<number>();
  
  x: number = 0;
  
  enviar(): void {
    this.xChange.emit(this.x);  // Emitir valor
  }
}
```

**Sintaxis - Padre:**
```html
<app-child (xChange)="recibirX($event)"></app-child>
```

```typescript
export class ParentComponent {
  recibirX(valor: number): void {
    console.log('Recibí:', valor);
  }
}
```

**¿Cuándo usar?**
- ✅ Comunicar del hijo al padre
- ✅ Desacoplamiento: hijo no conoce al padre
- ✅ Reutilización: el mismo hijo puede informar a múltiples padres

**Recursos de estudio:**
- Angular Docs: @Output
- PREGUNTA 2/SOLUCION.md: Ejemplo completo

---

### 3.2 @Input Properties
**¿Qué necesitas saber?**
- ✅ `@Input()` recibe valores del padre
- ✅ Property binding: `[propiedad]="valor"`
- ✅ Flujo unidireccional: padre → hijo
- ✅ Se actualiza automáticamente cuando cambia el padre
- ✅ `ngOnChanges()` se ejecuta cuando cambia

**Sintaxis - Hijo:**
```typescript
export class ChildComponent {
  @Input() x: number = 0;
  @Input() y: number = 0;
  
  ngOnChanges(changes: SimpleChanges): void {
    console.log('x cambió a:', this.x);
  }
}
```

**Sintaxis - Padre:**
```html
<app-child [x]="valorX" [y]="valorY"></app-child>
```

**Combinación con @Output:**
```html
<!-- Property binding (padre → hijo) -->
<app-child [x]="x" 
           <!-- Event binding (hijo → padre) -->
           (xChange)="x=$event">
</app-child>
```

**Recursos de estudio:**
- Angular Docs: @Input
- PREGUNTA 2/SOLUCION.md: Ejemplo con ambos

---

### 3.3 Patrón Padre-Hijo Completo
**¿Qué necesitas saber?**
- ✅ El patrón: Padre actualiza → pasa @Input → hijo recibe → hijo emite @Output → padre escucha
- ✅ Componentes desacoplados
- ✅ Ideal para: formularios, listas, componentes reutilizables
- ✅ Alternativa: usar Servicios (PREGUNTA 3)

**Diagrama de flujo:**
```
Padre (AppComponent)
  │
  ├─→ [x]="x" → Hijo (ControlsComponent) 
  │                          │
  │                          └─→ @Output xChange
  │
  └─← (xChange)="recibirX($event)"
```

**Tabla comparativa:**

| Patrón | Complejidad | Acoplamiento | Uso |
|--------|------------|--------------|-----|
| Padre-Hijo | ⭐ | Alto | Componentes simples |
| Servicios | ⭐⭐⭐ | Bajo | Múltiples componentes |
| Router | ⭐⭐ | Medio | Entre rutas |

**Recursos de estudio:**
- PREGUNTA 2/SOLUCION.md: Patrón completo
- Angular Style Guide: Component Communication

---

## 🟠 NIVEL 4: SERVICES & RxJS (Avanzado)

### 4.1 Inyección de Dependencias (DI)
**¿Qué necesitas saber?**
- ✅ `inject()` para inyectar dependencias
- ✅ `providedIn: 'root'` para servicios singleton
- ✅ Componentes y servicios son singletons
- ✅ Se comparten instancias automáticamente

**Sintaxis:**
```typescript
// Servicio
@Injectable({
  providedIn: 'root'  // Disponible en toda la app
})
export class MiServicio { }

// Uso en componente
export class MiComponente {
  private miServicio = inject(MiServicio);
}
```

**¿Qué es un singleton?**
- Una clase que solo tiene una instancia
- Todos los componentes comparten la misma instancia
- Ideal para servicios compartidos

**Comparación: inject() vs constructor injection:**
```typescript
// Moderno (Angular 14+)
export class MyComponent {
  private servicio = inject(MyService);
}

// Antiguo (Angular < 14)
export class MyComponent {
  constructor(private servicio: MyService) {}
}
```

**Recursos de estudio:**
- Angular Docs: Dependency Injection
- PREGUNTA 3,4: Usan inject()

---

### 4.2 Services & inject()
**¿Qué necesitas saber?**
- ✅ Un servicio es una clase TypeScript
- ✅ Decorador `@Injectable()`
- ✅ Métodos para lógica compartida
- ✅ Propiedades para datos compartidos
- ✅ `providedIn: 'root'` para singleton

**Ejemplo:**
```typescript
@Injectable({
  providedIn: 'root'
})
export class CoordenadosService {
  coordenadas$ = new Subject<{ x: number; y: number }>();
  
  actualizar(x: number, y: number): void {
    this.coordenadas$.next({ x, y });
  }
}
```

**Uso en componentes:**
```typescript
export class MiComponente {
  private servicio = inject(CoordenadosService);
  
  ngOnInit(): void {
    this.servicio.coordenadas$.subscribe(datos => {
      console.log('Nuevas coordenadas:', datos);
    });
  }
}
```

**¿Cuándo usar?**
- ✅ Lógica de negocio compartida
- ✅ Comunicación entre componentes no relacionados
- ✅ Acceso a datos globales
- ✅ Llamadas HTTP

**Recursos de estudio:**
- Angular Docs: Services
- PREGUNTA 3/SOLUCION.md: Servicio con Subject

---

### 4.3 RxJS Subject
**¿Qué necesitas saber?**
- ✅ `Subject` es un `EventEmitter` de RxJS
- ✅ `.next()` emite valores
- ✅ `.subscribe()` escucha valores
- ✅ Múltiples suscriptores reciben el mismo valor
- ✅ Se usa en servicios para comunicación global

**Tabla de tipos:**

| Tipo | Uso | Se reasigna | Último valor |
|------|-----|----------|--------------|
| `Subject` | Pub/Sub | N/A | No |
| `BehaviorSubject` | Siempre hay valor | Sí | Sí |
| `ReplaySubject` | Histórico | N/A | Varios |

**Ejemplo Subject:**
```typescript
// En servicio
export class CoordenadosService {
  coordenadas$ = new Subject<{ x: number; y: number }>();
  
  actualizar(x: number, y: number): void {
    this.coordenadas$.next({ x, y });
  }
}

// En componentes
constructor(private servicio: CoordenadosService) {
  this.servicio.coordenadas$.subscribe(datos => {
    console.log(datos);  // Recibe cada .next()
  });
}
```

**Comparación Subject vs EventEmitter:**

| Aspecto | Subject | EventEmitter |
|--------|---------|--------------|
| Proviene de | RxJS | Angular |
| Potencia | Más completo | Limitado |
| Operadores | Sí | No |
| Uso | Services | @Output |

**Recursos de estudio:**
- RxJS Docs: Subject
- PREGUNTA 3/SOLUCION.md: Ejemplo práctico

---

### 4.4 Observable & subscribe()
**¿Qué necesitas saber?**
- ✅ `Observable` es un stream de datos
- ✅ `.subscribe()` escucha valores
- ✅ Se dispara para cada `.next()`
- ✅ **IMPORTANTE:** Siempre desuscribirse en `ngOnDestroy()`
- ✅ Operadores: `map`, `filter`, `switchMap`, etc.

**Sintaxis:**
```typescript
// En componente
ngOnInit(): void {
  this.miServicio.datos$.subscribe(valor => {
    console.log('Nuevo valor:', valor);
  });
}

ngOnDestroy(): void {
  // Desuscribirse (importante para evitar memory leaks)
}
```

**Patrón recomendado (async pipe):**
```typescript
// En TS
datos$ = this.servicio.datos$;

// En HTML
{{ datos$ | async }}  // Se suscribe y desuscribe automáticamente
```

**Operadores comunes:**

| Operador | Uso | Ejemplo |
|----------|-----|---------|
| `map()` | Transformar | `map(x => x * 2)` |
| `filter()` | Filtrar | `filter(x => x > 0)` |
| `take()` | Primeros N | `take(1)` |
| `switchMap()` | Cambiar stream | `switchMap(id => getUser(id))` |

**Recursos de estudio:**
- RxJS Docs: Observable
- PREGUNTA 3,4/SOLUCION.md: subscribe()

---

## 🟠 NIVEL 5: ROUTER (Avanzado)

### 5.1 Angular Router Basics
**¿Qué necesitas saber?**
- ✅ Crear Single Page Applications (SPA)
- ✅ Navegación sin recargar página
- ✅ Array `routes` en `app.routes.ts`
- ✅ `<router-outlet>` donde se renderiza
- ✅ `RouterLink` y `routerLink` para navegar

**Estructura:**
```typescript
// app.routes.ts
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'user/:id', component: UserComponent }
];
```

```html
<!-- app.component.html -->
<nav>
  <a routerLink="/">Home</a>
  <a routerLink="/about">About</a>
</nav>

<router-outlet></router-outlet>  <!-- Donde se renderiza -->
```

**Tabla de rutas:**

| Ruta | Componente | URL | Tipo |
|------|-----------|-----|------|
| `` | Home | `localhost:4200/` | Raíz |
| `about` | About | `localhost:4200/about` | Fija |
| `user/:id` | User | `localhost:4200/user/123` | Dinámica |

**Recursos de estudio:**
- Angular Docs: Router
- PREGUNTA 4/SOLUCION.md: Ejemplo completo

---

### 5.2 Rutas Paramétradas
**¿Qué necesitas saber?**
- ✅ Sintaxis: `/ruta/:param1/:param2`
- ✅ Parámetros en URL: `localhost:4200/user/123/post/456`
- ✅ Leer con `ActivatedRoute.paramMap`
- ✅ Se actualiza automáticamente si cambian

**Ejemplo:**
```typescript
// Ruta
{ path: 'grafica/:x/:y', component: GraficaComponent }

// URL resultante
/grafica/100/200

// En componente se lee así (ver siguiente sección)
```

**Ventajas:**
- ✅ URLs semánticas
- ✅ Puede compartir URL
- ✅ Historial del navegador funciona
- ✅ Bookmarks/favoritos funcionan

**Recursos de estudio:**
- Angular Docs: Router Params
- PREGUNTA 4/SOLUCION.md: Ejemplo

---

### 5.3 router.navigate()
**¿Qué necesitas saber?**
- ✅ Navegar programáticamente (no con link)
- ✅ `router.navigate(['/ruta', param1, param2])`
- ✅ Útil para botones, cambios de estado, etc.
- ✅ Inyectar `Router` con `inject()`

**Sintaxis:**
```typescript
export class MiComponente {
  private router = inject(Router);
  
  navegar(): void {
    this.router.navigate(['/grafica', 100, 200]);
    // URL resultante: /grafica/100/200
  }
}
```

**Comparación: navigate() vs routerLink:**

| Forma | Uso | Ejemplo |
|------|-----|---------|
| `routerLink` | HTML estático | `<a routerLink="/home">` |
| `navigate()` | Lógica programática | `this.router.navigate([...])` |

**Recursos de estudio:**
- Angular Docs: Router.navigate
- PREGUNTA 4/SOLUCION.md: Método navegar()

---

### 5.4 ActivatedRoute & paramMap
**¿Qué necesitas saber?**
- ✅ `ActivatedRoute` accede a parámetros actuales
- ✅ `.paramMap` es un Observable
- ✅ `.get('nombreParam')` obtiene un parámetro
- ✅ Hay que convertir a `Number` manualmente
- ✅ Se actualiza si cambio de ruta

**Sintaxis:**
```typescript
export class GraficaComponent implements OnInit {
  private route = inject(ActivatedRoute);
  
  x: number = 0;
  y: number = 0;
  
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.x = Number(params.get('x'));
      this.y = Number(params.get('y'));
      // Ahora x=100, y=200 si URL es /grafica/100/200
    });
  }
}
```

**Tabla de métodos:**

| Método | Retorna | Tipo |
|--------|---------|------|
| `params.get('x')` | string \| null | string |
| `params.getAll('x')` | string[] | string[] |
| `params.keys` | string[] | string[] |
| `params.has('x')` | boolean | boolean |

**Conversión de tipos:**
```typescript
// Parámetro es siempre string
const xString = params.get('x');  // "100"

// Convertir a número
const x = Number(xString);        // 100
const x = +xString;               // 100
const x = parseInt(xString);      // 100
```

**Recursos de estudio:**
- Angular Docs: ActivatedRoute
- PREGUNTA 4/SOLUCION.md: Lectura de parámetros

---

## 🔴 NIVEL 6: FORMS - Reactive Forms (Muy Avanzado)

### 6.1 FormGroup & FormControl
**¿Qué necesitas saber?**
- ✅ `FormGroup` agrupa múltiples campos
- ✅ `FormControl` representa un campo individual
- ✅ Cada control tiene estado: `value`, `valid`, `touched`, `dirty`, `errors`
- ✅ Se usa `new FormGroup()` para crear
- ✅ Alternativa a template-driven forms (ngModel)

**Estados de un FormControl:**

| Estado | Significado | Uso |
|--------|------------|-----|
| `value` | Valor actual | Leer entrada del usuario |
| `valid` | Sin errores | Habilitación botones |
| `invalid` | Con errores | Mostrar mensajes |
| `touched` | Usuario interactuó | Mostrar errores después |
| `untouched` | Usuario no tocó | No mostrar errores |
| `dirty` | Valor cambió | Detectar cambios |
| `pristine` | Valor no cambió | Mostrar "*" si cambió |

**Ejemplo:**
```typescript
export class FormComponent {
  // ✅ ITEM 1: Crear FormGroup
  formulario = new FormGroup({
    x: new FormControl(0),
    y: new FormControl(0)
  });
  
  obtenerValores(): void {
    console.log(this.formulario.value);  // { x: 0, y: 0 }
  }
  
  comprobarValido(): void {
    console.log(this.formulario.valid);  // true o false
  }
}
```

**Recursos de estudio:**
- Angular Docs: FormGroup
- PREGUNTA 5/SOLUCION.md: Ejemplo completo

---

### 6.2 Validators
**¿Qué necesitas saber?**
- ✅ Validadores incorporados: `required`, `min`, `max`, `pattern`, `email`, etc.
- ✅ Pasar como array: `[Validators.required, Validators.min(10)]`
- ✅ Crear validadores personalizados
- ✅ Mensajes de error específicos por validador
- ✅ `getError()` y `hasError()` para comprobar

**Validadores comunes:**

| Validador | Parámetro | Uso | Ejemplo |
|-----------|-----------|-----|---------|
| `required` | - | Campo obligatorio | `required` |
| `min` | número | Valor mínimo | `min(0)` |
| `max` | número | Valor máximo | `max(100)` |
| `minLength` | número | Largo mínimo | `minLength(3)` |
| `maxLength` | número | Largo máximo | `maxLength(50)` |
| `pattern` | regex | Expresión regular | `pattern(/^\d+$/)` |
| `email` | - | Email válido | `email` |

**Ejemplo:**
```typescript
formulario = new FormGroup({
  edad: new FormControl(0, [
    Validators.required,
    Validators.min(0),
    Validators.max(150)
  ]),
  email: new FormControl('', [
    Validators.required,
    Validators.email
  ])
});
```

**Comprobar errores:**
```typescript
const control = this.formulario.get('edad');

// ¿Hay error?
if (control?.hasError('required')) {
  console.log('El campo es obligatorio');
}

// ¿Qué error?
console.log(control?.errors);  // { required: true }
```

**Validador personalizado:**
```typescript
function puedeSerPar(control: AbstractControl): ValidationErrors | null {
  if (control.value % 2 === 0) {
    return null;  // Válido
  }
  return { 'noEsPar': true };  // Inválido
}

// Usar:
new FormControl(0, [puedeSerPar])
```

**Recursos de estudio:**
- Angular Docs: Validators
- PREGUNTA 5/SOLUCION.md: Todos los validadores

---

### 6.3 Reactive Forms Completo
**¿Qué necesitas saber?**
- ✅ Template: `[formGroup]`, `formControlName`, event binding
- ✅ TypeScript: `FormGroup`, `FormControl`, `Validators`
- ✅ Sincronización automática bidireccional
- ✅ Validación en tiempo real
- ✅ Acceso a estado para mostrar errores

**HTML Template:**
```html
<form [formGroup]="formulario">
  <!-- Campo X -->
  <label>X:</label>
  <input type="number" 
         formControlName="x"
         [class.error]="formulario.get('x')?.invalid">
  
  <!-- Mensaje de error -->
  @if (formulario.get('x')?.hasError('required')) {
    <span class="error">Obligatorio</span>
  }
  @if (formulario.get('x')?.hasError('min')) {
    <span class="error">Mínimo -200</span>
  }
</form>
```

**TypeScript Component:**
```typescript
export class FormComponent {
  formulario = new FormGroup({
    x: new FormControl(0, [
      Validators.required,
      Validators.min(-200),
      Validators.max(200)
    ]),
    y: new FormControl(0, [
      Validators.required,
      Validators.min(-200),
      Validators.max(200)
    ])
  });
  
  actualizar(): void {
    if (this.formulario.valid) {
      console.log(this.formulario.value);  // Usar valores
    }
  }
}
```

**Flujo de datos:**
```
Template
  ↓
input formControlName="x"
  ↓
FormControl conectado
  ↓
formulario.get('x').value
  ↓
TypeScript accede a valor
```

**Recursos de estudio:**
- Angular Docs: Reactive Forms
- PREGUNTA 5/SOLUCION.md: Ejemplo completo

---

### 6.4 Dynamic CSS Classes
**¿Qué necesitas saber?**
- ✅ `[class.nombre]="condicion"` aplica clase si es true
- ✅ Útil para validación: `.error`, `.success`, `.valid`, `.invalid`
- ✅ Se actualiza automáticamente
- ✅ Combinable con `touched`, `valid`, etc.

**Ejemplo:**
```html
<input type="text" 
       formControlName="email"
       [class.valido]="formulario.get('email')?.valid && formulario.get('email')?.touched"
       [class.invalido]="formulario.get('email')?.invalid && formulario.get('email')?.touched">
```

**CSS correspondiente:**
```css
input {
  border: 1px solid #ccc;
  padding: 10px;
}

input.valido {
  border-color: green;
  background-color: #f0fff0;
}

input.invalido {
  border-color: red;
  background-color: #fff5f5;
}
```

**Tabla de combinaciones útiles:**

| Condición | Uso | Ejemplo |
|-----------|-----|---------|
| `valid && touched` | Campo correcto | `.valido` |
| `invalid && touched` | Campo con error | `.invalido` |
| `dirty` | Usuario modificó | `.modificado` |
| `invalid` | Tiene error | `.error` |

**Recursos de estudio:**
- Angular Docs: Class Binding
- PREGUNTA 5/SOLUCION.md: Estilos dinámicos

---

### 6.5 Error Messages
**¿Qué necesitas saber?**
- ✅ `hasError()` comprueba validador específico
- ✅ `getError()` obtiene valor del error
- ✅ `@if` para mostrar solo si es necesario
- ✅ `touched` para mostrar después de interacción
- ✅ Mensajes personalizados por error

**Ejemplo completo:**
```html
<div>
  <label>Email:</label>
  <input type="email" 
         formControlName="email">
  
  <!-- Solo mostrar si hay error y fue tocado -->
  @if (formulario.get('email')?.invalid && formulario.get('email')?.touched) {
    <div class="error-messages">
      @if (formulario.get('email')?.hasError('required')) {
        <span>El email es obligatorio</span>
      }
      @if (formulario.get('email')?.hasError('email')) {
        <span>Formato de email inválido</span>
      }
      @if (formulario.get('email')?.hasError('minlength')) {
        <span>Mínimo 5 caracteres</span>
      }
    </div>
  }
</div>
```

**Alternativa moderna (Angular 17+):**
```html
@if (email.hasError('required')) { Obligatorio }
@if (email.hasError('email')) { Email inválido }
```

**Antiguo (deprecado):**
```html
*ngIf="email.hasError('required')"  ← No usar
```

**Recursos de estudio:**
- Angular Docs: Form Validation
- PREGUNTA 5/SOLUCION.md: Mensajes de error

---

## 📋 Tabla Resumen - Tópicos por Pregunta

| Tópico | P1 | P2 | P3 | P4 | P5 | Nivel |
|--------|----|----|----|----|----|----|
| TypeScript | ✓ | ✓ | ✓ | ✓ | ✓ | ⭐ |
| Componentes | ✓ | ✓ | ✓ | ✓ | ✓ | ⭐ |
| Templates | ✓ | ✓ | ✓ | ✓ | ✓ | ⭐ |
| @ViewChild | ✓ |   |   |   |   | ⭐ |
| Two-Way Binding | ✓ |   |   |   |   | ⭐ |
| Canvas 2D | ✓ |   |   |   |   | ⭐ |
| @Output | ✓ | ✓ |   |   |   | ⭐⭐ |
| @Input | ✓ | ✓ |   |   |   | ⭐⭐ |
| Lifecycle | ✓ | ✓ | ✓ | ✓ | ✓ | ⭐⭐ |
| Dependency Inject |   |   | ✓ | ✓ | ✓ | ⭐⭐ |
| Services |   |   | ✓ | ✓ | ✓ | ⭐⭐ |
| Subject |   |   | ✓ |   |   | ⭐⭐⭐ |
| Observable |   |   | ✓ | ✓ |   | ⭐⭐⭐ |
| Router |   |   |   | ✓ |   | ⭐⭐ |
| Param Routes |   |   |   | ✓ |   | ⭐⭐⭐ |
| FormGroup |   |   |   |   | ✓ | ⭐⭐⭐⭐ |
| Validators |   |   |   |   | ✓ | ⭐⭐⭐ |

---

## 🎯 Plan de Estudio Recomendado

### Fase 1: Fundamentos (6 horas)
- [ ] TypeScript Basics
- [ ] Componentes Angular
- [ ] Templates & Bindings
- **Resultado:** Puedes crear componentes básicos

### Fase 2: DOM & Views (3 horas)
- [ ] @ViewChild & ElementRef
- [ ] Two-Way Binding
- [ ] Lifecycle Hooks
- [ ] Canvas 2D
- **Resultado:** Resuelves PREGUNTA 1 ✅

### Fase 3: Communication (4 horas)
- [ ] @Output & EventEmitter
- [ ] @Input Properties
- [ ] Patrón Padre-Hijo
- **Resultado:** Resuelves PREGUNTA 2 ✅

### Fase 4: Services & RxJS (5 horas)
- [ ] Inyección de Dependencias
- [ ] Services & inject()
- [ ] Subject
- [ ] Observable & subscribe()
- **Resultado:** Resuelves PREGUNTA 3 ✅

### Fase 5: Router (3 horas)
- [ ] Angular Router Basics
- [ ] Rutas Paramétradas
- [ ] router.navigate()
- [ ] ActivatedRoute & paramMap
- **Resultado:** Resuelves PREGUNTA 4 ✅

### Fase 6: Forms (5 horas)
- [ ] FormGroup & FormControl
- [ ] Validators
- [ ] Reactive Forms
- [ ] Dynamic CSS Classes
- [ ] Error Messages
- **Resultado:** Resuelves PREGUNTA 5 ✅

**Total: 20-25 horas**

---

## ✨ Tips para el Examen

### Antes del Examen
- ✅ Domina TypeScript (es la base de todo)
- ✅ Practica con pequeños ejemplos
- ✅ Entiende lifecycle hooks
- ✅ Memoriza Validators comunes

### Durante el Examen
- ✅ Lee atentamente qué se pide
- ✅ Empieza por lo más simple
- ✅ Usa tipos TypeScript (beneficio extra)
- ✅ Comenta tu código
- ✅ Verifica que compila sin errores

### Errores Comunes
- ❌ Olvidar `ngAfterViewInit()` al usar @ViewChild
- ❌ No desuscribirse de Observables
- ❌ Olvidar `providedIn: 'root'` en servicios
- ❌ No importar módulos necesarios (FormsModule, etc.)
- ❌ Confundir Subject con Observable
- ❌ Olvidar convertir parámetros de URL a Number
- ❌ No validar FormControl antes de usar valores

---

## 📚 Recursos Externos

### Documentación Oficial
- [Angular Docs](https://angular.io/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [RxJS Docs](https://rxjs.dev/)
- [MDN - Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)

### Herramientas Online
- [StackBlitz](https://stackblitz.com/) - Angular online
- [Angular Playground](https://stackblitz.com/fork/angular) - Sandbox

### Libros Recomendados
- "Angular in Action" - Jeremy Wilken
- "Pro Angular" - Danny Wasserman

---

## 🎓 Resumen Final

Este temario cubre **TODO** lo necesario para resolver un examen Angular análogo a las 5 preguntas proporcionadas.

**Conceptos críticos que NO puedes olvidar:**
1. TypeScript con tipos (genéricos, decoradores)
2. Lifecycle hooks (especialmente ngAfterViewInit, ngOnInit)
3. Comunicación: @Input/@Output → Services → Router
4. RxJS: Subject, Observable, subscribe
5. Reactive Forms: FormGroup, Validators, validación

**Orden recomendado de estudio:**
Fase 1 → 2 → 3 → 4 → 5 → 6

**Tiempo total:** 15-20 horas para dominar completamente

¡Éxito en tu examen! 🚀

---

**Notas:** 
- Todos los código ejemplos están basados en Angular 17+
- Se usa standalone API (sin NgModule)
- Se usa `inject()` en lugar de constructor injection
- Se usa `@if` en lugar de `*ngIf` (Angular 17+ syntax)

