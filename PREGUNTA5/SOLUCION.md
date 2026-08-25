# PREGUNTA 5: Reactive Forms (FormGroup y Validators)

## 📋 Objetivo
Implementar **formularios reactivos** usando **FormGroup** y **FormControl** con **validadores** incorporados. Mostrar mensajes de error contextuales y aplicar estilos dinámicos según el estado de validación de cada campo.

## 🎯 Items a completar
1. ✅ Importar `ReactiveFormsModule` y módulos de validación
2. ✅ Crear un `FormGroup` con `FormControl` para cada campo
3. ✅ Aplicar `Validators` (required, min, max)
4. ✅ Vincularse al formulario en el HTML con `formGroup`
5. ✅ Mostrar mensajes de error contextuales
6. ✅ Aplicar clases CSS según el estado de validación

---

## 📝 Explicación paso a paso

### Paso 1: Importar módulos necesarios
```typescript
// En app.component.ts
import { Component } from '@angular/core';
import { 
  ReactiveFormsModule,    // Módulo para usar formGroup, formControlName, etc.
  FormGroup,              // Agrupa múltiples FormControl
  FormControl,            // Representa un campo individual
  Validators              // Funciones de validación predefinidas
} from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule]  // Necesario para usar reactive forms en HTML
})
export class AppComponent {
  // ...
}
```

**¿Qué es ReactiveFormsModule?**
- Módulo que proporciona directivas para reactive forms
- Directivas: `[formGroup]`, `formControlName`, etc.

### Paso 2: Crear el FormGroup
```typescript
export class AppComponent {
  
  // FormGroup agrupa los controles del formulario
  // Cada clave es el nombre del campo
  // Cada valor es un FormControl con validaciones
  formulario = new FormGroup({
    // FormControl(valorInicial, [validadores])
    // Validators.required: el campo no puede estar vacío
    // Validators.min(-200): el valor numérico mínimo es -200
    // Validators.max(200): el valor numérico máximo es 200
    x: new FormControl(0, [Validators.required, Validators.min(-200), Validators.max(200)]),
    y: new FormControl(0, [Validators.required, Validators.min(-200), Validators.max(200)])
  });

  private contextoGrafico!: CanvasRenderingContext2D;

  ngAfterViewInit(): void {
    let lenzo = document.getElementById('lenzo') as HTMLCanvasElement;
    this.contextoGrafico = lenzo.getContext('2d')!;
    this.actualizarPosicion();
  }

  actualizarPosicion(): void {
    // ... código para dibujar
    // Se leen los valores del formulario
    let x = this.formulario.value.x ?? 0;
    let y = this.formulario.value.y ?? 0;
  }
}
```

**¿Qué es FormControl?**
- Representa un campo individual del formulario
- Puede tener validaciones
- Propiedades: `value`, `valid`, `invalid`, `touched`, `dirty`, etc.

**¿Qué son los Validators?**
- Funciones que comprueban si un valor es válido
- `required`: valor no puede ser vacío
- `min(n)`: valor mínimo es n
- `max(n)`: valor máximo es n
- `pattern()`: debe coincidir con una expresión regular
- Se pasan en un array

### Paso 3: Vincular el FormGroup en HTML
```html
<!-- En app.component.html -->
<div>
  <h1>COORDENADAS X E Y</h1>

  <!-- [formGroup] asocia el FormGroup definido en TS con este formulario HTML -->
  <form [formGroup]="formulario">
    
    <label>X:</label>

    <!-- formControlName="x" enlaza este input con el FormControl 'x' del FormGroup -->
    <!-- [class.valido] aplica la clase 'valido' si es válido y tocado -->
    <!-- [class.invalido] aplica la clase 'invalido' si es inválido y tocado -->
    <!-- .touched indica que el usuario ya interactuó con el campo -->
    <input type="number"
           formControlName="x"
           [class.valido]="formulario.get('x')!.valid && formulario.get('x')!.touched"
           [class.invalido]="formulario.get('x')!.invalid && formulario.get('x')!.touched"
           (input)="actualizarPosicion()" />

    <!-- Mostramos mensajes de error solo si el campo fue tocado y tiene errores -->
    <!-- @if es la nueva sintaxis de Angular 17+ (alternativa a *ngIf) -->
    @if (formulario.get('x')!.invalid && formulario.get('x')!.touched) {
      <span class="erro">
        <!-- Comprobamos cuál es el error específico para mostrar mensaje correcto -->
        @if (formulario.get('x')!.hasError('required')) { 
          O valor é obrigatorio.
        }
        @if (formulario.get('x')!.hasError('min')) { 
          O valor mínimo é -200.
        }
        @if (formulario.get('x')!.hasError('max')) { 
          O valor máximo é 200.
        }
      </span>
    }

    <!-- Lo mismo para Y -->
    <label>Y:</label>

    <input type="number"
           formControlName="y"
           [class.valido]="formulario.get('y')!.valid && formulario.get('y')!.touched"
           [class.invalido]="formulario.get('y')!.invalid && formulario.get('y')!.touched"
           (input)="actualizarPosicion()" />

    @if (formulario.get('y')!.invalid && formulario.get('y')!.touched) {
      <span class="erro">
        @if (formulario.get('y')!.hasError('required')) { 
          O valor é obrigatorio.
        }
        @if (formulario.get('y')!.hasError('min')) { 
          O valor mínimo é -200.
        }
        @if (formulario.get('y')!.hasError('max')) { 
          O valor máximo é 200.
        }
      </span>
    }
  </form>

  <canvas id="lenzo" width="400" height="400"></canvas>
</div>
```

### Paso 4: Agregar estilos CSS para validación
```css
/* En app.component.css */

/* Estilos normales */
input {
  border: 1px solid #ccc;
  padding: 5px;
  border-radius: 3px;
}

/* Cuando el input es válido y fue tocado */
input.valido {
  border-color: green;
  background-color: #f0fff0;  /* Verde muy claro */
}

/* Cuando el input es inválido y fue tocado */
input.invalido {
  border-color: red;
  background-color: #fff0f0;  /* Rojo muy claro */
}

/* Mensajes de error */
.erro {
  color: red;
  font-size: 12px;
  margin-left: 5px;
  display: inline;
}
```

---

## 🔑 Propiedades de FormControl

| Propiedad | Descripción |
|-----------|-------------|
| `.value` | Valor actual del control |
| `.valid` | ¿El control pasa todas las validaciones? |
| `.invalid` | ¿El control falla en alguna validación? |
| `.touched` | ¿El usuario interactuó con el control? |
| `.untouched` | ¿El usuario NO interactuó? |
| `.dirty` | ¿El usuario cambió el valor? |
| `.pristine` | ¿El usuario NO cambió el valor? |
| `.enabled` | ¿El control está habilitado? |
| `.disabled` | ¿El control está deshabilitado? |
| `.errors` | Objeto con los errores de validación |
| `.hasError(error)` | ¿Tiene este error específico? |

---

## 🔑 Validadores predefinidos

```typescript
import { Validators } from '@angular/forms';

// Validadores más comunes
Validators.required          // No puede estar vacío
Validators.min(n)            // Valor mínimo
Validators.max(n)            // Valor máximo
Validators.pattern(regex)    // Debe coincidir con patrón
Validators.email             // Debe ser email válido
Validators.minLength(n)      // Longitud mínima
Validators.maxLength(n)      // Longitud máxima

// Usar múltiples validadores
x: new FormControl(0, [Validators.required, Validators.min(-200), Validators.max(200)])
```

---

## 📊 Flujo de validación

```
Usuario escribe en input
    ↓
Evento (input) se dispara
    ↓
FormControl valida el valor
    ↓
Se actualizan propiedades: valid, invalid, touched, etc.
    ↓
Las clases CSS se aplican dinámicamente
    ↓
Los mensajes de error se muestran si aplica
    ↓
Se dibuja el punto si el valor es válido
```

---

## ✅ Comparación: antes y después

### Antes (zip original)
- Inputs simples sin validación
- No hay FormGroup
- No hay validadores
- No hay mensajes de error
- No hay estilos dinámicos

### Después (solución)
- FormGroup con FormControls
- Validadores aplicados: required, min, max
- Mensajes de error contextuales
- Clases CSS dinámicas según estado
- Mejor UX: el usuario sabe qué está mal

---

## 🔀 Reactive Forms vs Template-Driven Forms

### Template-Driven (Pregunta 1)
```html
<input [(ngModel)]="x">
```
- Más simple para formularios básicos
- Lógica dispersa entre TS y HTML
- Más difícil de testear
- Menos control

### Reactive Forms (Pregunta 5)
```typescript
x: new FormControl(0, [Validators.required, Validators.min(-200)])
```
```html
<input formControlName="x">
```
- Más compleja pero poderosa
- Lógica centralizada en TypeScript
- Fácil de testear
- Más control y flexibilidad
- Mejor para validaciones complejas

---

## ⚠️ Acceder a controles de forma segura

```typescript
// Opción 1: Con operador ! (no segura)
formulario.get('x')!.valid  // Puede dar error si 'x' no existe

// Opción 2: Con getter (más legible)
get x() {
  return this.formulario.get('x');
}

// En HTML:
[class.valido]="x?.valid && x?.touched"

// Opción 3: Con as (casting)
const control = this.formulario.get('x') as FormControl;
```

---

## ✅ Resultado final
- Formulario con validación reactiva
- Mensajes de error específicos por tipo de validación
- Estilos dinámicos que dan feedback visual
- El usuario sabe exactamente qué está mal
- El punto solo se dibuja con valores válidos
- Mejor experiencia de usuario
- Código más mantenible y testeable

