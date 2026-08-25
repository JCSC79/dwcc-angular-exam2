# PREGUNTA 4: Angular Routing (Navegación entre Componentes)

## 📋 Objetivo
Implementar **enrutamiento** en Angular para navegar entre componentes usando una **URL paramétrica**. El usuario ingresa coordenadas, y la aplicación navega a una URL que lleva esos parámetros.

## 🎯 Items a completar
1. ✅ Definir rutas en `app.routes.ts`
2. ✅ Importar `Router` en el componente
3. ✅ Implementar navegación programática con `router.navigate()`
4. ✅ Pasar parámetros en la URL
5. ✅ Leer parámetros en el componente destino con `ActivatedRoute`

---

## 📝 Explicación paso a paso

### Paso 1: Definir las rutas en app.routes.ts
```typescript
// En app.routes.ts
import { Routes } from '@angular/router';
import { GraficaComponent } from './grafica/grafica.component';

// Definimos la ruta '/grafica' con parámetros :x e :y en la URL
// Cuando se navega a /grafica/50/100, grafica puede leer x=50 e y=100
export const routes: Routes = [
  { 
    path: 'grafica/:x/:y',      // Ruta paramétrica
    component: GraficaComponent  // Componente a mostrar
  }
];
```

**Parámetros en la URL:**
- `:x` y `:y` son segmentos variables
- `/grafica/50/100` → x=50, y=100
- `/grafica/-50/200` → x=-50, y=200

### Paso 2: Inyectar Router en el componente hijo
```typescript
// En controis.component.ts
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-controis',
  standalone: true,
  imports: [FormsModule]
})
export class ControisComponent {
  x: number = 0;
  y: number = 0;

  // Inyección del Router para navegación programática
  private router = inject(Router);

  // Se ejecuta cada vez que el usuario cambia un input
  navegar(): void {
    // router.navigate() acepta un array de segmentos de ruta
    // ['/grafica', this.x, this.y] genera la URL: /grafica/50/100
    this.router.navigate(['/grafica', this.x, this.y]);
  }
}
```

**¿Qué es el Router?**
- Servicio de Angular que gestiona la navegación
- `.navigate()` cambia la URL y carga el componente correspondiente
- Acepta un array de segmentos

### Paso 3: Conectar el método en la plantilla
```html
<!-- En controis.component.html -->
<div>
  <label>X:</label>
  <!-- Cuando cambia el input, llama a navegar() -->
  <input type="number" 
         [(ngModel)]="x" 
         (input)="navegar()" 
         min="-200" 
         max="200" />

  <label>Y:</label>
  <input type="number" 
         [(ngModel)]="y" 
         (input)="navegar()" 
         min="-200" 
         max="200" />
</div>
```

### Paso 4: Leer los parámetros en el componente destino
```typescript
// En grafica.component.ts
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-grafica',
  standalone: true
})
export class GraficaComponent implements OnInit {
  x: number = 0;
  y: number = 0;

  // ActivatedRoute proporciona acceso a los parámetros de la ruta
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    // Suscribirse a los cambios de parámetros
    // params es un Observable que emite cada vez que cambian los parámetros de la URL
    this.route.params.subscribe((params) => {
      // Convertir de string a number (los parámetros de URL siempre son strings)
      this.x = parseInt(params['x']) || 0;
      this.y = parseInt(params['y']) || 0;
      // Dibujar el punto con las nuevas coordenadas
      this.actualizarPosicion();
    });
  }

  actualizarPosicion(): void {
    // ... código para dibujar el punto en (x, y)
  }
}
```

**¿Qué es ActivatedRoute?**
- Proporciona acceso a los parámetros de la ruta actual
- `.params` es un Observable que emite cambios de parámetros
- Siempre devuelve strings, hay que convertir a números

### Paso 5: Usar RouterOutlet en el componente padre
```typescript
// En app.component.ts
import { Component } from '@angular/core';
import { ControisComponent } from './controis/controis.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ControisComponent, RouterOutlet]  // Importar RouterOutlet
})
export class AppComponent {
}
```

```html
<!-- En app.component.html -->
<div>
  <!-- RouterOutlet es el espacio donde se muestran los componentes de las rutas -->
  <app-controis></app-controis>
  <router-outlet></router-outlet>  <!-- Aquí se carga GraficaComponent -->
</div>
```

---

## 🔀 Flujo de navegación

```
Usuario escribe en input (controis)
    ↓
Método navegar() se ejecuta
    ↓
router.navigate(['/grafica', 50, 100])
    ↓
URL cambia a: /grafica/50/100
    ↓
Router busca una ruta que coincida
    ↓
Encuentra: { path: 'grafica/:x/:y', component: GraficaComponent }
    ↓
Carga GraficaComponent en <router-outlet>
    ↓
GraficaComponent lee params['x'] y params['y']
    ↓
Se dibuja el punto en las coordenadas
```

---

## 🔑 Conceptos clave

| Concepto | Explicación |
|----------|-------------|
| **Routes** | Array de definiciones de rutas |
| **Router** | Servicio para navegación programática |
| **ActivatedRoute** | Proporciona acceso a parámetros de la ruta actual |
| **RouterOutlet** | Placeholder donde se carga el componente de la ruta |
| **:parametro** | Segmento variable en la URL |
| **navigate()** | Navega a una ruta programáticamente |
| **.params** | Observable con los parámetros de la URL |

---

## 📊 Tipos de parámetros en rutas

### 1. Parámetros de segmento (como en este ejercicio)
```typescript
{ path: 'grafica/:x/:y', component: GraficaComponent }
// URL: /grafica/50/100
// Acceso: params['x'], params['y']
```

### 2. Query parameters
```typescript
{ path: 'grafica', component: GraficaComponent }
// URL: /grafica?x=50&y=100
// Acceso: queryParams['x'], queryParams['y']
// Navegación: router.navigate(['/grafica'], { queryParams: { x: 50, y: 100 } })
```

### 3. Rutas anidadas
```typescript
{
  path: 'admin',
  children: [
    { path: 'usuarios', component: UsuariosComponent }
  ]
}
// URL: /admin/usuarios
```

---

## ✅ Comparación: antes y después

### Antes (zip original)
- No hay rutas definidas
- `navegar()` es un método vacío
- RouterOutlet está en el template pero no se usa

### Después (solución)
- Se define la ruta `/grafica/:x/:y` en app.routes.ts
- Se importa `Router` en controis
- `navegar()` llama a `router.navigate(['/grafica', x, y])`
- Se inyecta `ActivatedRoute` en grafica
- Se leen los parámetros de la URL en `ngOnInit`
- Se convierte de string a número

---

## ⚠️ Consideraciones importantes

### Conversión de parámetros
```typescript
// Los parámetros de URL siempre son strings
params['x']  // "50" (string)

// Hay que convertir a número
parseInt(params['x'])    // 50 (number)
Number(params['x'])      // 50 (number)
params['x'] ?? 0         // valor por defecto
```

### Memory leaks con Observables
```typescript
// Opción 1: Suscripción manual (requiere unsubscribe)
this.suscripcion = this.route.params.subscribe((params) => {
  this.x = parseInt(params['x']) || 0;
});

ngOnDestroy(): void {
  this.suscripcion.unsubscribe();
}

// Opción 2: Async pipe (más seguro)
x$ = this.route.params.pipe(
  map(params => parseInt(params['x']) || 0)
);
// En HTML: {{ x$ | async }}
```

---

## ✅ Resultado final
- El usuario ingresa coordenadas en los inputs
- Al cambiar un valor, se navega a una nueva URL con parámetros
- El componente de gráfica recibe los parámetros de la URL
- Se dibuja el punto en las coordenadas indicadas
- La URL es bookmarkable (se puede guardar y compartir)
- Navegación totalmente desacoplada

