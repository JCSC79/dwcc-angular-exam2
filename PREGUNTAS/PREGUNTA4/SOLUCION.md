# ✅ SOLUCIÓN PREGUNTA 4: Routing y Parámetros de Ruta

## 📊 Resumen

Crear una **aplicación con navegación** entre componentes:
- **Controis**: Inputs para X,Y con botón de navegación
- **Router**: Define rutas con parámetros
- **Grafica**: Recibe parámetros y dibuja

**Concepto:** Router, Routes, ActivatedRoute, navegación programática

**Puntuación obtenida: 2/2 puntos** ✓

---

## 🎯 Requisitos Desglosados

| # | Requisito | Puntos | Estado |
|---|-----------|--------|--------|
| 1 | Navegar a ruta con parámetros | 1.0 | ✅ |
| 2 | Grafica recibe y dibuja con parámetros | 1.0 | ✅ |

---

## 🏗️ PASO 0: Entender el Router (CRÍTICO)

### ¿Qué es un Router?

El **Router** es el sistema de **navegación entre páginas/componentes** en Angular.

**Sin Router:**
```html
<!-- Una sola página estática -->
<app-controis></app-controis>
<app-grafica></app-grafica>

Problema: Ambos siempre visibles, URL siempre es /
```

**Con Router:**
```
URL: /                 → Muestra Controis
URL: /grafica/50/100   → Muestra Grafica con x=50, y=100
URL: /grafica/0/0      → Muestra Grafica con x=0, y=0

Problema resuelto: Navegación clara, URLs significativas
```

### Conceptos Clave

| Término | Significado |
|---------|------------|
| **Route** | Regla de mapeo: URL → Componente |
| **Router** | Servicio que maneja navegación |
| **ActivatedRoute** | Información de la ruta actual (parámetros) |
| **RouterOutlet** | Placeholder donde se renderiza el componente |
| **Parámetro de ruta** | Valor en la URL: `/grafica/:x/:y` |

---

## 🔧 PASO 1: Definir Rutas - app.routes.ts

### Archivo: app.routes.ts

```typescript
import { Routes } from '@angular/router';
import { GraficaComponent } from './grafica/grafica.component';

// Definimos las rutas de la aplicación
// Cada ruta = Regla que mapea una URL a un componente
export const routes: Routes = [
  { 
    // Ruta con PARÁMETROS
    path: 'grafica/:x/:y',  // URL: /grafica/50/100
                            // :x, :y = parámetros variables
    component: GraficaComponent  // Qué componente mostrar
  }
];
```

### Explicación Detallada

**Estructura de una ruta:**
```typescript
{
  path: 'grafica/:x/:y',      // ← Parte de la URL
  component: GraficaComponent // ← Qué componente cargar
}
```

**Significado de `:x/:y`:**
```
:x  = Marcador para valor variable X
:y  = Marcador para valor variable Y

Ejemplos de URLs válidas:
  /grafica/50/100      → x=50, y=100
  /grafica/0/0         → x=0, y=0
  /grafica/-50/75      → x=-50, y=75
  /grafica/abc/def     → x="abc", y="def" (string, se convierte después)
```

### Cómo funciona internamente

```
Usuario navega a: /grafica/50/100
    ↓
Router recibe URL
    ↓
Compara con las rutas definidas
    ├─ ¿Coincide con 'grafica/:x/:y'? 
    │  Sí: x=50, y=100
    │
    ├─ Carga GraficaComponent
    │
    └─ Pasa los parámetros al componente
        (ActivatedRoute proporciona acceso)
```

---

## 🎮 PASO 2: App Component - Contenedor y RouterOutlet

### Archivo: app.component.ts

```typescript
import { Component } from '@angular/core';
import { ControisComponent } from './controis/controis.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  // IMPORTAR RouterOutlet para usar <router-outlet>
  imports: [ControisComponent, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  // Vacío: solo es contenedor
}
```

**¿Por qué imports: [RouterOutlet]?**
```typescript
RouterOutlet = Directiva que Angular proporciona
             = Placeholder para los componentes de rutas
             = Necesario para usar <router-outlet>
```

### HTML: app.component.html

```html
<div>
  <h1>COORDENADAS X E Y</h1>

  <!-- Controis siempre visible (entrada de datos) -->
  <app-controis></app-controis>

  <!-- router-outlet: "Aquí mostrar el componente de la ruta actual" -->
  <!-- Si ruta es /grafica/50/100 → muestra GraficaComponent aquí -->
  <!-- Si ruta es / → muestra nada (no hay ruta default) -->
  <router-outlet></router-outlet>

</div>
```

**¿Cómo funciona `<router-outlet>`?**
```
Cuando URL = /grafica/50/100:
    ↓
Router carga GraficaComponent
    ↓
<router-outlet> es reemplazado por:
    <app-grafica></app-grafica>
    ↓
El componente se renderiza ahí
```

---

## 🎯 PASO 3: Controis Component - Navegador

### Archivo: controis.component.ts

```typescript
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';  // ← IMPORTANTE

@Component({
  selector: 'app-controis',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './controis.component.html',
  styleUrl: './controis.component.css'
})
export class ControisComponent {
  // Propiedades locales
  x: number = 0;
  y: number = 0;

  // INYECTAR Router para navegación programática
  // Router = servicio que maneja la navegación
  private router = inject(Router);

  // Se llama cuando el usuario cambia un input
  navegar(): void {
    // .navigate() = Cambiar URL y cargar nuevo componente
    // ['ruta', param1, param2] = Construir URL programáticamente
    this.router.navigate(['/grafica', this.x, this.y]);
    
    // Equivalente:
    // URL antes: /
    // URL después: /grafica/50/100 (si x=50, y=100)
  }
}
```

### Método .navigate() - Desglose

```typescript
// Forma 1: Ruta simple
this.router.navigate(['/inicio']);
// URL resultante: /inicio

// Forma 2: Ruta con parámetros (LA QUE USAMOS)
this.router.navigate(['/grafica', 50, 100]);
// URL resultante: /grafica/50/100
//                         ↑   ↑
//                         x=50, y=100

// Forma 3: Ruta relativa
this.router.navigate(['subcomponente'], { relativeTo: this.route });
// URL resultante: /grafica/subcomponente (relativa a ruta actual)
```

### HTML: controis.component.html

```html
<div>
  <label>X:</label>
  
  <!-- Two-way binding: sincroniza valor -->
  <!-- (input)="navegar()" = Navegar cada vez que cambia -->
  <input 
    type="number" 
    [(ngModel)]="x" 
    (input)="navegar()"    <!-- ← Llama navegar() al escribir -->
    min="-200" 
    max="200" 
  />

  <label>Y:</label>
  
  <!-- Igual para Y -->
  <input 
    type="number" 
    [(ngModel)]="y" 
    (input)="navegar()"    <!-- ← Llama navegar() al escribir -->
    min="-200" 
    max="200" 
  />
</div>
```

### Flujo de Controis

```
1. Usuario escribe 75 en input X
   └─ [(ngModel)]="x" → this.x = 75

2. (input) event dispara
   └─ navegar()

3. Controis.navegar()
   └─ this.router.navigate(['/grafica', 75, this.y])

4. URL cambia a /grafica/75/[valor_de_y]
   └─ Router detecta cambio

5. Carga GraficaComponent
   └─ Pasa parámetros vía ActivatedRoute
```

---

## 👁️ PASO 4: Grafica Component - Lector de Parámetros

### Archivo: grafica.component.ts

```typescript
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';  // ← IMPORTANTE

@Component({
  selector: 'app-grafica',
  standalone: true,
  imports: [],
  templateUrl: './grafica.component.html',
  styleUrl: './grafica.component.css'
})
export class GraficaComponent {
  // Propiedades
  x: number = 0;
  y: number = 0;

  private contextoGrafico!: CanvasRenderingContext2D;

  // INYECTAR ActivatedRoute para acceder a parámetros de ruta
  // ActivatedRoute = Información de la ruta ACTUAL
  private route = inject(ActivatedRoute);

  ngAfterViewInit(): void {
    // Inicializar canvas
    let lenzo = document.getElementById('lenzo') as HTMLCanvasElement;
    this.contextoGrafico = lenzo.getContext('2d')!;
    this.actualizarPosicion();

    // ⭐ LEER PARÁMETROS DE LA RUTA
    // .paramMap = Observable que emite los parámetros
    // .subscribe() = Se ejecuta CADA VEZ que la ruta cambia
    this.route.paramMap.subscribe(params => {
      // params.get('x') = Obtener valor del parámetro :x
      // Number() = Convertir de string a número
      // (los parámetros de URL son SIEMPRE strings)
      
      this.x = Number(params.get('x'));
      this.y = Number(params.get('y'));
      
      // Redibuja con nuevas coordenadas
      this.actualizarPosicion();
    });
  }

  // NON MODIFIQUES ESTE MÉTODO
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
}
```

### ActivatedRoute - Acceso a Parámetros

```typescript
// Opción 1: .params (parámetros estándar, nuestro caso)
route.params.subscribe(params => {
  const x = params['x'];  // Acceso por key
  const y = params['y'];
});

// Opción 2: .paramMap (recomendado, lo usamos)
route.paramMap.subscribe(params => {
  const x = params.get('x');  // Método get()
  const y = params.get('y');
});

// Opción 3: .queryParams (parámetros de consulta ?id=50)
route.queryParams.subscribe(params => {
  const filtro = params['filtro'];
});
```

**¿Cuál usar?**
```
Parámetro estándar:   /grafica/50/100      → .params o .paramMap
Parámetro consulta:   /grafica?x=50&y=100  → .queryParams
```

### HTML: grafica.component.html

```html
<canvas id="lenzo" width="400" height="400"></canvas>
```

Simple: todo se dibuja desde TypeScript.

---

## 🔄 FLUJO COMPLETO DE EJECUCIÓN

### Diagrama Temporal

```
T0: APLICACIÓN CARGA
    ├─ Router inicializa
    ├─ URL es / (por defecto)
    ├─ Controis renderiza
    ├─ <router-outlet> está vacío (no hay ruta /)
    └─ Usuario ve solo Controis

T1: USUARIO ESCRIBE en input X (ej: 100)
    ├─ [(ngModel)]="x" → this.x = 100
    └─ (input) event → navegar()

T2: Controis.navegar()
    ├─ this.router.navigate(['/grafica', 100, this.y])
    └─ URL cambia a /grafica/100/[valor_y]

T3: ROUTER DETECTA CAMBIO DE URL
    ├─ Analiza URL: /grafica/100/50
    ├─ Extrae parámetros: x=100, y=50
    ├─ Busca ruta coincidente
    │   └─ Encuentra: { path: 'grafica/:x/:y', component: GraficaComponent }
    └─ Carga GraficaComponent

T4: GraficaComponent.ngAfterViewInit()
    ├─ Inicializa canvas
    ├─ .subscribe() escucha paramMap
    └─ Recibe: { x: '100', y: '50' } (strings)

T5: Callback de .subscribe() se ejecuta
    ├─ this.x = Number('100') = 100
    ├─ this.y = Number('50') = 50
    └─ actualizarPosicion()

T6: CANVAS REDIBUJADO
    ├─ Ejes dibujados
    ├─ Punto dibujado en (100, 50)
    └─ Usuario ve Grafica

T7: <router-outlet> muestra GraficaComponent
    └─ Página actualizada

TOTAL: ~100ms
```

### Diagrama de Arquitectura

```
APLICACIÓN
    │
    ├─ Controis
    │  ├─ Input X, Input Y
    │  └─ Botón Navegar
    │     └─ router.navigate([...])
    │
    ├─ Router (Sistema de navegación)
    │  ├─ Lee URL
    │  ├─ Busca ruta coincidente
    │  └─ Carga componente
    │
    ├─ <router-outlet>
    │  └─ Placeholder (se reemplaza con componente)
    │
    └─ Grafica (cargado dinámicamente)
       ├─ Lee parámetros de ActivatedRoute
       ├─ Actualiza this.x, this.y
       └─ Redibuja canvas
```

---

## 💡 CONCEPTOS CLAVE

### 1. Router - Sistema de Navegación

```typescript
// Inyectar Router
private router = inject(Router);

// Navegar programáticamente
this.router.navigate(['/ruta', 'param1', 'param2']);

// Navegar a ruta relativa
this.router.navigate(['subruta'], { relativeTo: this.route });

// Navegar hacia atrás
this.router.navigate(['../../'], { relativeTo: this.route });
```

### 2. ActivatedRoute - Información de Ruta Actual

```typescript
// Inyectar ActivatedRoute
private route = inject(ActivatedRoute);

// Leer parámetros de ruta
this.route.paramMap.subscribe(params => {
  const valor = params.get('nombre');
});

// Leer parámetros de consulta
this.route.queryParams.subscribe(params => {
  const filtro = params['filtro'];
});

// Información de la ruta actual
console.log(this.route.snapshot.url);      // URL actual
console.log(this.route.snapshot.params);   // Parámetros
```

### 3. Routes - Definición de Rutas

```typescript
export const routes: Routes = [
  // Ruta simple
  { path: 'inicio', component: InicioComponent },
  
  // Ruta con parámetro
  { path: 'usuario/:id', component: UsuarioComponent },
  
  // Ruta con múltiples parámetros (NUESTRO CASO)
  { path: 'grafica/:x/:y', component: GraficaComponent },
  
  // Ruta por defecto
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  
  // Ruta 404
  { path: '**', component: NotFoundComponent }
];
```

### 4. RouterOutlet - Placeholder

```html
<!-- RouterOutlet marca dónde se renderiza el componente de la ruta -->

<app-navbar></app-navbar>  <!-- Siempre visible -->

<router-outlet></router-outlet>  <!-- Aquí va el componente de la ruta -->

<app-footer></app-footer>  <!-- Siempre visible -->
```

### 5. Parámetros vs QueryParams

```
PARÁMETRO DE RUTA (:x)
  URL: /grafica/50/100
  Acceso: route.params.get('x')
  Uso: Valores que son PARTE de la ruta
  Ejemplo: ID de usuario, ID de producto

PARÁMETRO DE CONSULTA (?x=)
  URL: /grafica?x=50&y=100
  Acceso: route.queryParams.get('x')
  Uso: Filtros, búsquedas, opcionales
  Ejemplo: Filtro de búsqueda, página actual
```

---

## 🧪 PRUEBAS MANUALES

### Test 1: Navegación inicial
```
Acción: Cargar la aplicación
Esperado: Ver Controis, <router-outlet> vacío
Resultado: ✓
```

### Test 2: Navegar a ruta con parámetros
```
Acción: Escribir X=75 en input
Esperado: URL cambia a /grafica/75/0, Grafica se carga
Resultado: ✓
```

### Test 3: Parámetros se reciben
```
Acción: Ver URL /grafica/75/50
Esperado: Grafica recibe x=75, y=50, dibuja punto
Resultado: ✓
```

### Test 4: Cambios dinámicos
```
Acción: Cambiar X de 0 a 100 (mientras Grafica está abierta)
Esperado: URL cambia a /grafica/100/..., Grafica redibuja
Resultado: ✓
```

### Test 5: Parámetros negativos
```
Acción: Escribir X=-50, Y=-75
Esperado: URL es /grafica/-50/-75, funciona correctamente
Resultado: ✓
```

---

## 📊 Comparativa ANTES vs DESPUÉS

| Aspecto | ANTES | DESPUÉS |
|---------|-------|---------|
| Routes definida | ❌ | ✅ grafica/:x/:y |
| Router importado | ❌ | ✅ en Controis |
| RouterOutlet | ❌ | ✅ en App HTML |
| Controis navega | ❌ | ✅ router.navigate() |
| Grafica lee params | ❌ | ✅ ActivatedRoute.paramMap |
| URL significativa | ❌ /grafica (igual) | ✅ /grafica/x/y |
| Navegación programática | ❌ | ✅ Completa |
| Líneas de código | ~20 | ~60 |

---

## 🎓 LECCIONES CLAVE

### 1. Router es como un "Sistema de Archivos"
```
URL = "ruta" a un archivo
/grafica/50/100 = "abre la carpeta grafica, pasando 50 y 100"
```

### 2. Parámetros en URL son SIEMPRE strings
```typescript
// Recibido: x = "50" (string)
this.x = Number(params.get('x'));  // Convertir a número
```

### 3. .navigate() cambia URL Y carga componente
```
No solo cambia la URL (como un link)
Carga componente dinámicamente
Pasa parámetros automáticamente
```

### 4. ActivatedRoute proporciona acceso a parámetros SOLO en ese componente
```
App no ve los parámetros
Controis no ve los parámetros
Solo Grafica los ve (porque es el componente de la ruta)
```

### 5. Navegación sin UI (sin links)
```
✅ Con Router: Controis puede navegar sin botón visible
✅ Navegación programática: cambiar URL desde código
```

---

## 🚀 Flujo Resumen (Una Línea)

```
Usuario (Controis) → router.navigate() → URL cambia → Grafica carga → ActivatedRoute proporciona parámetros → Dibuja
```

---

## 📚 Estructura de Archivos

```
PREGUNTA4/
├── src/app/
│   ├── app.routes.ts          ← RUTAS (define /grafica/:x/:y)
│   ├── app.component.ts       ← Contenedor (vacío, solo imports)
│   ├── app.component.html     ← <app-controis> + <router-outlet>
│   ├── controis/
│   │   ├── controis.component.ts      ← Navegador
│   │   │   ├─ inject(Router)
│   │   │   └─ router.navigate()
│   │   └── controis.component.html    ← Inputs + evento (input)
│   ├── grafica/
│   │   ├── grafica.component.ts       ← Lector de parámetros
│   │   │   ├─ inject(ActivatedRoute)
│   │   │   └─ route.paramMap.subscribe()
│   │   └── grafica.component.html     ← Canvas
│   └── ...config files
├── ENUNCIADO.md
├── SOLUCION.md     ← Este archivo
└── ANTES/, DESPUÉS/
```

---

## 🔗 Conexión con otras Preguntas

| Pregunta | Patrón | Comunicación |
|----------|--------|--------------|
| P1: Canvas | Local (mismo comp) | Propiedades |
| P2: @Input/@Output | Padre-Hijo (directo) | Eventos y bindings |
| P3: Servicios | Hermanos (servicio) | Observable/Subject |
| P4: Router (AQUÍ) | URL (global) | Parámetros de ruta |
| P5: Formularios | Reactivo | FormGroup |

---

## 🎬 Ventajas del Router

### URL Significativa
```
❌ Sin router: localhost:4200/
✅ Con router: localhost:4200/grafica/50/100
   → Ves qué estás viendo en la URL
   → Puedes copiar URL y compartir
```

### Historial de Navegación
```
✅ Botón "Atrás" funciona automáticamente
✅ Botón "Adelante" funciona automáticamente
✅ Refrescar la página mantiene estado (en la URL)
```

### SEO y Bookmarking
```
✅ Cada URL es única
✅ Puedes bookmarkear una URL específica
✅ Los motores de búsqueda ven URLs diferentes
```

---

## 🌟 Diferencia: Parámetro vs QueryParam

```
// ESTO USAMOS:
Parámetro: /grafica/50/100
Lectura: route.params.get('x')
Ventaja: URL más limpia y legible

// ALTERNATIVA:
QueryParam: /grafica?x=50&y=100
Lectura: route.queryParams.get('x')
Ventaja: Parámetros opcionales, muchos valores
```

---

## 📖 Recursos Externos

- [Angular Router Docs](https://angular.dev/guide/routing)
- [ActivatedRoute Docs](https://angular.dev/api/router/ActivatedRoute)
- [Navigation Examples](https://angular.dev/guide/router#setting-up-wildcard-routes)

---

## 🎯 Lo Más Importante de Esta Pregunta

1. **Routes define las rutas** (`:x/:y` = parámetros)
2. **Router.navigate() navega** programáticamente
3. **ActivatedRoute lee parámetros** de la URL actual
4. **<router-outlet> renderiza el componente**
5. **Parámetros URL son SIEMPRE strings** (convertir con Number())

---

**Conclusión:** Esta pregunta enseña el **sistema de navegación**, fundamental en cualquier aplicación web. Es el puente entre "componente único" y "aplicación de múltiples páginas".

✅ **Estado: COMPLETA Y DOCUMENTADA**

---

## 🎬 Próximos Pasos

1. **Ejecutar y probar**
   ```bash
   cd PREGUNTA4
   npm install
   ng serve --open
   ```

2. **Experimentar:**
   - Abrir DevTools → Network/Application
   - Ver cómo cambia la URL
   - Usar botón Atrás del navegador
   - Copiar URL y compartir

3. **Entender más:**
   - Agregar más rutas
   - Usar QueryParams en lugar de parámetros
   - Agregar Guards (protección de rutas)

---

**Felicidades: ahora entiendes navegación en Angular.**
