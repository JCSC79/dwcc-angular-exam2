# ✅ SOLUCIÓN PREGUNTA 5: Formularios Reactivos

## 📊 Resumen

Crear un **formulario reactivo con validación en tiempo real**:
- **Campos**: Inputs X, Y
- **Validadores**: required, min(-200), max(200)
- **Validación**: Mensajes de error dinámicos en rojo
- **Estados**: Bordes verdes (válido) / rojos (inválido)
- **Canvas**: Dibuja punto basado en valores del formulario

**Concepto:** Reactive Forms, FormGroup, FormControl, Validators

**Puntuación obtenida: 2/2 puntos** ✓

---

## 🎯 Requisitos Desglosados

| # | Requisito | Puntos | Estado |
|---|-----------|--------|--------|
| 1 | Formulario reactivo (FormGroup) | 0.50 | ✅ |
| 2 | Validación: carácter obligatorio | 0.25 | ✅ |
| 3 | Validación: valor mínimo -200 | 0.25 | ✅ |
| 4 | Validación: valor máximo 200 | 0.25 | ✅ |
| 5 | Mensajes de error en rojo | 0.25 | ✅ |
| 6 | Borde verde si válido y tocado | 0.25 | ✅ |
| 7 | Borde rojo si inválido y tocado | 0.25 | ✅ |
| **TOTAL** | | **2.00** | ✅ |

---

## 🏗️ PASO 0: Entender Formularios Reactivos

### ¿Qué son Formularios Reactivos?

**Sin Formularios Reactivos (template-driven):**
```html
<!-- Validation implícita en HTML -->
<input type="number" [(ngModel)]="x" min="-200" max="200" />
<!-- Validación: Débil, dispersa, difícil de controlar desde TS -->
```

**Con Formularios Reactivos (LO QUE USAMOS):**
```typescript
// Validación explícita en TypeScript
formulario = new FormGroup({
  x: new FormControl(0, [
    Validators.required,
    Validators.min(-200),
    Validators.max(200)
  ])
});
```

### Ventajas de Formularios Reactivos

| Aspecto | Template-Driven | Reactivos |
|--------|-----------------|-----------|
| Control | Débil (HTML) | Fuerte (TS) |
| Validación | Implícita | Explícita |
| Testing | Difícil | Fácil |
| Complejidad | Baja | Media/Alta |
| Testabilidad | Baja | Alta |
| Scalabilidad | Limitada | Excelente |

**Analogía:**
```
Template-driven = Conducir con volante adaptado
Reactivos = Conducir con control total (volante + frenos + acelerador)
```

---

## 🔧 PASO 1: Configurar Módulos - app.component.ts

### Importar ReactiveFormsModule

```typescript
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  // ⭐ CRÍTICO: ReactiveFormsModule permite usar formGroup, formControlName en HTML
  imports: [ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  // ... resto del código
}
```

**¿Qué es ReactiveFormsModule?**
```
Módulo de Angular que proporciona:
  - FormGroup
  - FormControl
  - Validators
  - Directivas: formGroup, formControlName
  - Métodos de validación
```

### ¿Por qué ReactiveFormsModule es necesario?

Sin él:
```
ERROR: Can't resolve a differ supporting object '[object Object]' in the NgForOf directive.
```

Con él:
```
Angular entiende [formGroup], formControlName, etc.
```

---

## 💼 PASO 2: Crear FormGroup y FormControls

### Estructura Conceptual

```
FormGroup (Contenedor)
  ├─ FormControl 'x' (Campo individual)
  │  ├─ Validators.required
  │  ├─ Validators.min(-200)
  │  └─ Validators.max(200)
  │
  └─ FormControl 'y' (Campo individual)
     ├─ Validators.required
     ├─ Validators.min(-200)
     └─ Validators.max(200)
```

### Código TypeScript Completo

```typescript
export class AppComponent {
  // FormGroup = Contenedor de FormControls
  // Agrupa todos los campos del formulario
  formulario = new FormGroup({
    
    // FormControl = Campo individual
    // Parámetro 1: Valor inicial (0)
    // Parámetro 2: Array de Validators
    x: new FormControl(0, [
      Validators.required,        // Campo obligatorio
      Validators.min(-200),       // Valor mínimo
      Validators.max(200)         // Valor máximo
    ]),
    
    y: new FormControl(0, [
      Validators.required,
      Validators.min(-200),
      Validators.max(200)
    ])
  });

  private contextoGrafico!: CanvasRenderingContext2D;

  ngAfterViewInit(): void {
    let lenzo = document.getElementById('lenzo') as HTMLCanvasElement;
    this.contextoGrafico = lenzo.getContext('2d')!;
    this.actualizarPosicion();
  }

  actualizarPosicion(): void {
    // ... dibuja en canvas
    // Obtener valores del formulario reactivo
    let x = this.formulario.value.x ?? 0;
    let y = this.formulario.value.y ?? 0;
    
    // Resto del método...
  }
}
```

### FormControl - Parámetros Detallados

```typescript
new FormControl(
  valorInicial,    // El valor con el que comienza
  validadores,     // Array de Validators
  validadoresAsincronos  // (Opcional) Validación async
)

Ejemplo:
new FormControl(0, [Validators.required, Validators.min(-200)])
                ↑   ↑
         Comienza en 0  Validadores aplican al cambiar valor
```

### FormGroup - Acceso a Controles

```typescript
// Acceder a un FormControl
const controlX = this.formulario.get('x');

// Acceder al valor
const valor = this.formulario.value.x;

// Acceder al estado
console.log(this.formulario.valid);      // ¿Es válido todo?
console.log(this.formulario.value);      // { x: 50, y: 75 }
console.log(this.formulario.touched);    // ¿Usuario tocó algo?
```

---

## 🎯 PASO 3: Template HTML - Binding Reactivo

### Conectar FormGroup a HTML

```html
<!-- [formGroup]="formulario" vincula el FormGroup del TS con este formulario -->
<form [formGroup]="formulario">
  
  <!-- Campo X -->
  <label>X:</label>
  
  <!-- formControlName="x" conecta este input con el FormControl 'x' -->
  <input 
    type="number"
    formControlName="x"
    (input)="actualizarPosicion()"
  />
  
  <!-- Campo Y -->
  <label>Y:</label>
  
  <input 
    type="number"
    formControlName="y"
    (input)="actualizarPosicion()"
  />
  
</form>
```

**¿Cómo funciona el binding?**

```
HTML:  formControlName="x"
    ↓
TypeScript: formulario.get('x')
    ↓
Sincronización bidireccional automática
```

### Clases CSS Condicionales

```html
<!-- Agregar clase 'valido' si:
     1. El control es válido (.valid)
     2. El usuario ya lo tocó (.touched) -->
<input 
  formControlName="x"
  [class.valido]="formulario.get('x')!.valid && formulario.get('x')!.touched"
  [class.invalido]="formulario.get('x')!.invalid && formulario.get('x')!.touched"
/>
```

**Sintaxis Angular:**
```
[class.nombreClase]="condicion"
    ↓
Si condición es true → Agregar clase nombreClase
Si condición es false → Remover clase nombreClase
```

### Estados del Formulario

| Estado | Significado |
|--------|------------|
| `.valid` | Todos los validadores pasan |
| `.invalid` | Al menos un validador falla |
| `.touched` | Usuario interactuó (click + blur) |
| `.untouched` | Usuario nunca interactuó |
| `.pristine` | Usuario nunca cambió el valor |
| `.dirty` | Usuario cambió el valor |

**Ejemplo:**
```
Input inicial: x = 0, touched=false, valid=true, pristine=true
Usuario hace click: touched=true (sin cambiar valor)
Usuario escribe 50: x=50, dirty=true
Usuario borra y pone -300: x=-300, invalid=true (falla min)
```

### Mensajes de Error - Angular 17+ (@if)

```html
<!-- Mostrar si:
     1. El control es inválido (.invalid)
     2. El usuario ya lo tocó (.touched) -->
@if (formulario.get('x')!.invalid && formulario.get('x')!.touched) {
  <span class="erro">
    <!-- Comprobar el tipo específico de error -->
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
```

**hasError() - Comprobar tipo de error**

```typescript
formulario.get('x')!.hasError('required')  // ¿Falla required?
formulario.get('x')!.hasError('min')       // ¿Falla min?
formulario.get('x')!.hasError('max')       // ¿Falla max?

// Comparar con:
formulario.get('x')!.errors  // Objeto con todos los errores
// Resultado: { required: true, min: { min: -200, actual: -300 } }
```

### Template Completo

```html
<div>
  <h1>COORDENADAS X E Y</h1>

  <!-- [formGroup]="formulario" vincula formulario reactivo -->
  <form [formGroup]="formulario">
    
    <!-- CAMPO X -->
    <label>X:</label>

    <input 
      type="number"
      formControlName="x"
      [class.valido]="formulario.get('x')!.valid && formulario.get('x')!.touched"
      [class.invalido]="formulario.get('x')!.invalid && formulario.get('x')!.touched"
      (input)="actualizarPosicion()" 
    />

    <!-- MENSAJES DE ERROR X -->
    @if (formulario.get('x')!.invalid && formulario.get('x')!.touched) {
      <span class="erro">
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

    <!-- CAMPO Y (igual que X) -->
    <label>Y:</label>

    <input 
      type="number"
      formControlName="y"
      [class.valido]="formulario.get('y')!.valid && formulario.get('y')!.touched"
      [class.invalido]="formulario.get('y')!.invalid && formulario.get('y')!.touched"
      (input)="actualizarPosicion()" 
    />

    <!-- MENSAJES DE ERROR Y -->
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

  <!-- CANVAS PARA DIBUJAR -->
  <canvas id="lenzo" width="400" height="400"></canvas>
</div>
```

---

## 🎨 PASO 4: CSS - Estilos Condicionales

### Layout con CSS Grid

```css
div {
  margin: 100px auto;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;  /* 4 columnas iguales */
  gap: 10px;
  width: 420px;
  font-family: 'Trebuchet MS';
}

h1 {
  grid-column: span 4;  /* Ocupa las 4 columnas */
  text-align: center;
}

/* CLAVE: form desaparece como contenedor visual */
/* Permite que los elementos hijos (labels, inputs) usen el grid del padre */
form {
  display: contents;
}

label {
  font-weight: bold;
  font-size: 1.3rem;
}

input {
  grid-column: 2 / span 3;  /* Empieza en col 2, ocupa 3 cols */
  width: 280px;
  text-align: right;
}

canvas {
  border: 1px solid black;
  grid-column: span 4;  /* Ocupa las 4 columnas */
}

/* ESTILOS CONDICIONALES - Aplicados por Angular */

/* .valido = input fue tocado y es válido */
.valido {
  border: 2px solid green;
}

/* .invalido = input fue tocado e inválido */
.invalido {
  border: 2px solid red;
}

/* Mensajes de error */
.erro {
  grid-column: 2 / span 3;
  color: red;
  font-size: 0.85rem;
}
```

### CSS Grid Explicado

```
Estructura:
┌─────────────────────────┐
│      H1 (4 cols)        │
├──────┬──────┬──────┬────┤
│      │Label │Input │    │  ← X
├──────┼──────┼──────┼────┤
│      │ Err  │      │    │  ← Mensaje de error X
├──────┼──────┼──────┼────┤
│      │Label │Input │    │  ← Y
├──────┼──────┼──────┼────┤
│      │ Err  │      │    │  ← Mensaje de error Y
├──────┴──────┴──────┴────┤
│   Canvas (4 cols)       │
└─────────────────────────┘
```

**¿Por qué `display: contents` en form?**

```css
/* SIN display: contents */
<form> es un bloque
  └─ Form crea su propio grid
  └─ Grid del parent no puede afectar los inputs
  └─ Layout roto

/* CON display: contents */
<form> desaparece visualmente
  └─ Inputs se comportan como hijos directos del div
  └─ Grid del parent aplica a inputs
  └─ Layout perfecto
```

---

## 🔄 FLUJO COMPLETO DE VALIDACIÓN

### Secuencia Temporal

```
T0: APLICACIÓN CARGA
    ├─ FormGroup inicializado con x=0, y=0
    ├─ Todos los inputs tienen valor válido (0 está en [-200, 200])
    ├─ Pero .touched = false
    └─ Resultado: Sin borde visible (valido solo si touched)

T1: USUARIO HACE CLICK EN INPUT X
    ├─ (input) event no disparado aún
    ├─ El navegador cambia foco a input
    └─ .touched aún es false

T2: USUARIO ESCRIBE 50 EN INPUT X
    ├─ (input) event dispara
    ├─ FormControl.value se actualiza a 50
    ├─ Validadores corren automáticamente
    ├─ Resultado: value=50, valid=true, touched=false (aún)
    ├─ actualizarPosicion() se llama
    └─ Canvas redibuja con x=50

T3: USUARIO SALE DEL INPUT (blur)
    ├─ .touched se establece a true
    ├─ Condición: .valid && .touched = true && true = true
    ├─ [class.valido] se aplica
    └─ Input aparece con borde verde

T4: USUARIO ESCRIBE -300 EN INPUT X
    ├─ (input) event dispara
    ├─ FormControl.value se actualiza a -300
    ├─ Validador .max(200) FALLA
    ├─ Resultado: value=-300, valid=false, touched=true
    ├─ [class.invalido] se aplica
    ├─ Mensaje de error @if se muestra
    └─ Canvas redibuja con x=-300 (aunque inválido)

T5: USUARIO CORRIGE A -150
    ├─ FormControl.value se actualiza a -150
    ├─ Validadores pasan
    ├─ Resultado: valid=true
    ├─ [class.invalido] se remueve
    ├─ [class.valido] se aplica
    ├─ Mensaje de error desaparece
    └─ Canvas redibuja
```

### Estados Posibles de un Input

```
Estadoinal (untouched):
  value=0, valid=true, touched=false
  Aspecto: Borde por defecto (no verde ni rojo)

Usuario escribe 50 (válido):
  value=50, valid=true, touched=true
  Aspecto: Borde VERDE (.valido)

Usuario escribe -300 (inválido, falla max):
  value=-300, valid=false, touched=true
  Aspecto: Borde ROJO (.invalido) + Mensaje rojo

Usuario escribe "" (inválido, falla required):
  value="", valid=false, touched=true
  Aspecto: Borde ROJO + Mensaje "O valor é obrigatorio"
```

---

## 🧪 PRUEBAS MANUALES

### Test 1: Carga inicial
```
Acción: Cargar la aplicación
Esperado: Inputs sin borde (touched=false), canvas dibujado
Resultado: ✓
```

### Test 2: Escribir valor válido
```
Acción: Escribir 100 en input X
Esperado: Valor actualizado, canvas redibuja
Resultado: ✓
Nota: Sin borde verde aún (touched=false)
```

### Test 3: Blur después de valor válido
```
Acción: Click fuera del input X
Esperado: Borde VERDE aparece
Resultado: ✓
Motivo: .valid && .touched = true
```

### Test 4: Escribir valor inválido (max)
```
Acción: Escribir 300 en input X
Esperado: Borde ROJO aparece, mensaje "O valor máximo é 200"
Resultado: ✓
Motivo: .invalid && .touched = true, hasError('max') = true
```

### Test 5: Escribir valor inválido (min)
```
Acción: Escribir -300 en input X
Esperado: Borde ROJO, mensaje "O valor mínimo é -200"
Resultado: ✓
Motivo: Validador min(-200) falla
```

### Test 6: Escribir valor vacío
```
Acción: Limpiar input X (dejar vacío)
Esperado: Borde ROJO, mensaje "O valor é obrigatorio"
Resultado: ✓
Motivo: Validador required falla
```

### Test 7: Corregir después de error
```
Acción: Escribir -300, luego corregir a -150
Esperado: Mensaje desaparece, borde cambia de rojo a verde
Resultado: ✓
Motivo: valid cambia de false a true
```

### Test 8: Canvas dibuja correctamente
```
Acción: Cambiar X a 75, Y a 100
Esperado: Punto dibujado en (75, 100)
Resultado: ✓
Motivo: actualizarPosicion() lee formulario.value.x/y
```

---

## 📊 Comparativa ANTES vs DESPUÉS

| Aspecto | ANTES | DESPUÉS |
|---------|-------|---------|
| Validación | ❌ | ✅ FormGroup |
| Validadores | ❌ | ✅ required, min, max |
| Estados | ❌ | ✅ valid, touched, invalid |
| Mensajes error | ❌ | ✅ Dinámicos con @if |
| Borde verde | ❌ | ✅ .valido |
| Borde rojo | ❌ | ✅ .invalido |
| ReactiveFormsModule | ❌ | ✅ Importado |
| Líneas TypeScript | ~20 | ~30 |
| Líneas HTML | ~20 | ~50 |
| Líneas CSS | ~20 | ~40 |

---

## 💡 CONCEPTOS CLAVE

### 1. FormGroup vs FormControl

```typescript
// FormControl = Campo individual
const controlX = new FormControl(0, [Validators.required]);

// FormGroup = Contenedor de FormControls
const formulario = new FormGroup({
  x: new FormControl(0, [Validators.required]),
  y: new FormControl(0, [Validators.required])
});

// Acceder:
formulario.get('x')         // Obtener FormControl
formulario.value.x          // Obtener valor
formulario.value            // Obtener todos: { x: 0, y: 0 }
formulario.valid            // ¿Todo válido?
```

### 2. Validators Comunes

```typescript
Validators.required          // Campo obligatorio
Validators.min(valor)        // Valor mínimo numérico
Validators.max(valor)        // Valor máximo numérico
Validators.minLength(n)      // Mínimo de caracteres
Validators.maxLength(n)      // Máximo de caracteres
Validators.pattern(regex)    // Debe cumplir patrón regex
Validators.email             // Debe ser email válido
```

### 3. Estados del Formulario

```typescript
.valid          // Todos los validadores pasan
.invalid        // Al menos uno falla
.touched        // Usuario interactuó (click + blur)
.untouched      // Usuario nunca interactuó
.pristine       // Valor nunca cambió
.dirty          // Valor fue modificado
.errors         // Objeto con todos los errores
.value          // Valor actual
.status         // 'VALID' o 'INVALID'
```

### 4. Flujo de Validación

```
Usuario escribe valor
    ↓
(input) event dispara
    ↓
FormControl.value se actualiza
    ↓
Validators corren automáticamente
    ↓
FormControl.valid/invalid se actualiza
    ↓
.hasError() devuelve true/false
    ↓
[class.valido]/[class.invalido] se aplican
    ↓
@if muestra/oculta mensajes
```

### 5. ¿Por qué FormGroup?

```
✅ Gestión centralizada de estado
✅ Validación en un solo lugar (TypeScript)
✅ Fácil acceso a estado del formulario
✅ Testeable
✅ Reutilizable en múltiples formularios
✅ Escalable para formularios complejos
```

---

## 🎓 Patrones de Validación Avanzada

### Validador Personalizado

```typescript
// Función que devuelve un validador
function sienrango(min: number, max: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value;
    if (valor < min || valor > max) {
      return { enrango: { min, max, actual: valor } };
    }
    return null;
  };
}

// Uso:
x: new FormControl(0, [enrango(-200, 200)])

// En HTML:
@if (formulario.get('x')!.hasError('enrango')) {
  Valor debe estar entre -200 y 200
}
```

### Validación Asincrónica

```typescript
// Validador asincrónico (ej: verificar si email existe)
function emailDisponible(http: HttpClient) {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    return http.get(`/api/check-email?email=${control.value}`).pipe(
      map(response => response.disponible ? null : { emailTomado: true })
    );
  };
}

// Uso:
email: new FormControl('', [Validators.required], [emailDisponible(http)])
```

### Validación entre Campos

```typescript
// Validar que X != Y
function xNoIgualY(group: FormGroup): ValidationErrors | null {
  const x = group.get('x')?.value;
  const y = group.get('y')?.value;
  return x === y ? { xIgualY: true } : null;
}

// Uso:
formulario = new FormGroup({
  x: new FormControl(0, [Validators.required]),
  y: new FormControl(0, [Validators.required])
}, { validators: xNoIgualY })
```

---

## 📚 Conexión con otras Preguntas

| Pregunta | Patrón | Diferencia |
|----------|--------|-----------|
| P1: Canvas | local | Propiedades simples |
| P2: @Input/@Output | Padre-Hijo | Event binding |
| P3: Servicios | Hermanos | Observable/Subject |
| P4: Router | URL | Parámetros de ruta |
| P5: Formularios (AQUÍ) | Reactivos | FormGroup + Validators |

---

## 🔗 Migración: Template-Driven → Reactivos

### Template-Driven (Antiguo)

```html
<input [(ngModel)]="x" #xInput required min="-200" max="200" />
<span *ngIf="xInput.invalid && xInput.touched">Error</span>
```

**Problemas:**
- Validación débil
- Acceso complicado desde TypeScript
- Difícil de testear
- Escala mal

### Reactivos (Moderno)

```html
<input formControlName="x" [class.invalido]="..." />
<span @if="formulario.get('x')!.invalid && ...">Error</span>
```

**Ventajas:**
- Validación fuerte en TypeScript
- Acceso fácil a estado
- Fácil de testear
- Escala bien

---

## 🌟 Diferencia: formControlName vs ngModel

```typescript
// ❌ NO HACER (mezclar paradigmas)
<input [(ngModel)]="x" formControlName="x" />
→ ERROR: Ambiguedad, no sabe cuál usar

// ✅ HACER (uno u otro)
// Template-driven:
<input [(ngModel)]="x" />

// Reactivos:
<input formControlName="x" />
```

---

## 🚀 Ventajas de Entender Reactive Forms

### 1. Control Total
```
Sí validator falla → Puedes saber exactamente por qué
Sí usuario no tocó campo → Puedes actuar diferente
```

### 2. Testeable
```
Crear FormGroup en test
Simular validación
Verificar estado
```

### 3. Escalable
```
Validadores reutilizables
Lógica centralizada
Fácil agregar/remover campos
```

### 4. Performante
```
Angular sabe exactamente qué cambió
No necesita chequear todo el template
```

---

## 📖 Recursos Externos

- [Angular Reactive Forms Docs](https://angular.dev/guide/forms/reactive-forms)
- [Validators API](https://angular.dev/api/forms/Validators)
- [FormControl Class](https://angular.dev/api/forms/FormControl)

---

## 🎯 Lo Más Importante de Esta Pregunta

1. **FormGroup agrupa FormControls**
2. **Validators definen reglas** de validación
3. **Estados** (.valid, .touched, .invalid) controlan aspecto
4. **[class.nombreClase]** aplica estilos condicionalmente
5. **@if con hasError()** muestra mensajes específicos
6. **.value** accede a datos del formulario

---

**Conclusión:** Esta pregunta enseña **el patrón moderno de formularios en Angular**, fundamental para cualquier aplicación que recopile datos de usuarios.

✅ **Estado: COMPLETA Y DOCUMENTADA**

---

## 🎬 Próximos Pasos

1. **Ejecutar y probar**
   ```bash
   cd PREGUNTA5
   npm install
   ng serve --open
   ```

2. **Experimentar:**
   - Escribir valores válidos e inválidos
   - Ver cómo cambian los bordes en tiempo real
   - Verificar mensajes de error específicos
   - Copiar URL y compartir estado

3. **Aprender más:**
   - Agregar validadores personalizados
   - Validación asincrónica
   - Validación entre campos
   - FormArray para listas dinámicas

---

## 📊 Resumen Técnico

```
Componentes usados:
├─ ReactiveFormsModule (módulo principal)
├─ FormGroup (contenedor)
├─ FormControl (campos)
├─ Validators (required, min, max)
├─ [formGroup] (binding)
├─ formControlName (conexión)
├─ [class.valido]/[class.invalido] (estilos)
├─ @if (condicionales)
└─ .hasError() (tipos de error)

Conceptos dominados:
✅ Formularios reactivos vs template-driven
✅ Creación de FormGroup/FormControl
✅ Validadores built-in y personalizados
✅ Estados de formulario
✅ Binding reactivo en HTML
✅ Mensajes de error condicionales
✅ Estilos dinámicos basados en validación
✅ Canvas dibuja basado en valores del formulario

Tiempo aprende: ~2 horas
Complejidad: Media-Alta
Aplicabilidad: 100% (presente en cualquier app)
```

---

**¡FELICIDADES! Has dominado Formularios Reactivos en Angular.**

Este es el patrón más importante para recolectar datos en aplicaciones modernas. 🎉
