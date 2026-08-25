# PREGUNTA 1: Template Variables y Two-Way Binding

## 📋 Objetivo
Crear un formulario interactivo donde al cambiar valores numéricos en inputs, se actualice en tiempo real la posición de un punto en un canvas, usando **@ViewChild** para acceder al elemento del DOM y **[(ngModel)]** para sincronización bidireccional de datos.

## 🎯 Items a completar
1. ✅ Agregar propiedades `x` e `y` al componente
2. ✅ Vincular inputs del formulario a las propiedades con ngModel
3. ✅ Usar @ViewChild para acceder al canvas desde TypeScript
4. ✅ Dibujar un punto rojo en las coordenadas indicadas
5. ✅ Actualizar la posición en tiempo real cuando cambian los inputs

---

## 📝 Explicación paso a paso

### Paso 1: Definir propiedades de coordenadas
```typescript
// En app.component.ts, agregamos las propiedades
x: number = 0;
y: number = 0;
```
**¿Por qué?** Estas propiedades guardarán los valores introducidos por el usuario.

### Paso 2: Usar @ViewChild para acceder al canvas
```typescript
import { Component, ElementRef, ViewChild } from '@angular/core';

@ViewChild('lenzo') canvasRef: ElementRef;
```
**¿Por qué?** @ViewChild nos permite acceder al elemento HTML con id `#lenzo` desde TypeScript.  
`ElementRef` es un wrapper que contiene el elemento nativo del DOM.

### Paso 3: Obtener el contexto 2D del canvas
```typescript
ngAfterViewInit(): void {
  // ngAfterViewInit se ejecuta DESPUÉS de que Angular inicialice la vista
  // Es el momento correcto para acceder a elementos del DOM vía @ViewChild
  this.contextoGrafico = this.canvasRef.nativeElement.getContext('2d')!;
  // Dibujamos la posición inicial (0,0) al cargar
  this.actualizarPosicion();
}
```
**¿Por qué?** `getContext('2d')` obtiene el contexto de dibujo 2D del canvas.

### Paso 4: Vincular inputs en el HTML
```html
<!-- [(ngModel)] hace two-way binding: lee y escribe la propiedad 'x' -->
<!-- (ngModelChange) ejecuta actualizarPosicion() cada vez que cambia -->
<!-- min/max limitan la entrada al intervalo [-200, 200] -->
<input type="number" 
       [(ngModel)]="x" 
       min="-200" max="200" 
       (ngModelChange)="actualizarPosicion()" />
```

**¿Cómo funciona [(ngModel)]?**
- `[ngModel]="x"` → Lee el valor de x (one-way binding: TS → HTML)
- `(ngModelChange)="..."` → Se ejecuta cuando cambia (one-way binding: HTML → TS)
- Juntos: `[(ngModel)]` = two-way binding (bidireccional)

### Paso 5: Dibujar el punto en el canvas
```typescript
actualizarPosicion(): void {
  let lenzo = this.canvasRef.nativeElement;
  let largura = lenzo.width;   // 400
  let altura = lenzo.height;    // 400
  
  // Limpiamos el canvas
  this.contextoGrafico.clearRect(0, 0, largura, altura);
  
  // Dibujamos ejes de referencia (líneas grises)
  // Eje X: línea horizontal en el centro
  // Eje Y: línea vertical en el centro
  this.contextoGrafico.beginPath();
  this.contextoGrafico.moveTo(0, altura / 2);
  this.contextoGrafico.lineTo(largura, altura / 2);
  this.contextoGrafico.moveTo(largura / 2, 0);
  this.contextoGrafico.lineTo(largura / 2, altura);
  this.contextoGrafico.strokeStyle = '#ccc';
  this.contextoGrafico.stroke();
  
  // Transformación: convertir coordenadas matemáticas a píxeles
  // Centro del canvas = (200, 200)
  // Sumamos x e y a las coordenadas del centro
  let cx = largura / 2 + this.x;    // Posición X en píxeles
  let cy = altura / 2 - this.y;     // Posición Y (invertida porque canvas crece hacia abajo)
  
  // Dibujamos un punto rojo
  this.contextoGrafico.beginPath();
  this.contextoGrafico.arc(cx, cy, 5, 0, 2 * Math.PI);  // Círculo de 5px
  this.contextoGrafico.fillStyle = 'red';
  this.contextoGrafico.fill();
}
```

**¿Por qué `cy = altura / 2 - this.y`?**  
En matemáticas, Y aumenta hacia arriba (0,0 abajo a la izquierda).  
En canvas, Y aumenta hacia abajo (0,0 arriba a la izquierda).  
Por eso restamos: para invertir la dirección.

---

## 🔑 Conceptos clave

| Concepto | Explicación |
|----------|-------------|
| **@ViewChild** | Accede a elementos del DOM desde TypeScript |
| **ElementRef** | Wrapper del elemento nativo del DOM |
| **[(ngModel)]** | Two-way binding: sincronización bidireccional |
| **ngAfterViewInit** | Lifecycle hook para acceder al DOM después de la inicialización |
| **Canvas 2D** | API para dibujar gráficos pixel a pixel |
| **Coordenadas** | Sistema de transformación matemático ↔ píxeles |

---

## ✅ Resultado final
- El usuario introduce valores en dos inputs
- Los valores se sincronizan automáticamente con las propiedades `x` e `y`
- El método `actualizarPosicion()` se ejecuta automáticamente
- El punto rojo en el canvas se mueve según las coordenadas introducidas
- Rango válido: -200 a 200 (limitado por min/max en HTML)

