# 🔍 MAPEO DE COMENTARIOS A ITEMS

## Guía para encontrar qué comentario corresponde a cada ITEM

Todos los archivos del código ahora tienen comentarios que comienzan con `✅ ITEM #` seguido del número del item de esa pregunta. Esto te permite ver exactamente en el código dónde se implementa cada requisito.

---

## PREGUNTA 1: Template Variables y Two-Way Binding

### Items y dónde están en el código:

**✅ ITEM 1:** Agregar propiedades `x` e `y` al componente
- **Archivo:** `PREGUNTA1/src/app/app.component.ts`
- **Línea:** Propiedades `x: number = 0;` y `y: number = 0;`
- **Comentario:** `// ✅ ITEM 1: Agregar propiedades x e y al componente`

**✅ ITEM 2:** Vincular inputs del formulario a las propiedades con ngModel
- **Archivo:** `PREGUNTA1/src/app/app.component.html`
- **Línea:** `<input type="number" [(ngModel)]="x" ... />`
- **Comentario:** `<!-- ✅ ITEM 2: Vincular inputs con ngModel -->`

**✅ ITEM 3:** Usar @ViewChild para acceder al canvas desde TypeScript
- **Archivo:** `PREGUNTA1/src/app/app.component.ts`
- **Línea:** `@ViewChild('lenzo') canvasRef: ElementRef;`
- **Comentario:** `// ✅ ITEM 3: Usar @ViewChild para acceder al canvas desde TypeScript`
- **También en HTML:** `<!-- ✅ ITEM 3 & 4: Usar @ViewChild para acceder al canvas -->`

**✅ ITEM 4:** Dibujar un punto rojo en las coordenadas indicadas
- **Archivo:** `PREGUNTA1/src/app/app.component.ts`
- **Línea:** Método `actualizarPosicion()`
- **Comentario:** `// ✅ ITEM 4 & 5: Dibujar punto y actualizar posición en tiempo real`

**✅ ITEM 5:** Actualizar la posición en tiempo real cuando cambian los inputs
- **Archivo:** `PREGUNTA1/src/app/app.component.html`
- **Línea:** `(ngModelChange)="actualizarPosicion()"`
- **Comentario:** `<!-- ✅ ITEM 5: Actualizar posición en tiempo real -->`

---

## PREGUNTA 2: Comunicación Padre-Hijo con @Output

### Items y dónde están en el código:

**✅ ITEM 1:** Crear EventEmitters en el componente hijo
- **Archivo:** `PREGUNTA2/src/app/controis/controis.component.ts`
- **Línea:** `@Output() xChange = new EventEmitter<number>();`
- **Comentario:** `// ✅ ITEM 1: Crear EventEmitters en el componente hijo`

**✅ ITEM 2:** Emitir eventos desde el método `enviar()` del hijo
- **Archivo:** `PREGUNTA2/src/app/controis/controis.component.ts`
- **Línea:** Método `enviar()` con `this.xChange.emit(this.x);`
- **Comentario:** `// ✅ ITEM 2: Emitir eventos desde el método enviar()`
- **También en HTML:** `<!-- ✅ ITEM 2: Conectar input con (input)="enviar()" para emitir eventos -->`

**✅ ITEM 3:** Recibir eventos en el componente padre
- **Archivo:** `PREGUNTA2/src/app/app.component.html`
- **Línea:** `<app-controis (xChange)="recibirX($event)" ...></app-controis>`
- **Comentario:** `<!-- ✅ ITEM 3: Recibir eventos en el componente padre -->`

**✅ ITEM 4:** Actualizar propiedades del padre con los valores recibidos
- **Archivo:** `PREGUNTA2/src/app/app.component.html`
- **Comentario:** `<!-- ✅ ITEM 4 & 5: Actualizar propiedades y dibujar con los valores recibidos -->`

**✅ ITEM 5:** Dibujar el punto en la gráfica con los valores recibidos
- **Archivo:** `PREGUNTA2/src/app/app.component.html`
- **Línea:** `<app-grafica [x]="x" [y]="y"></app-grafica>`
- **Comentario:** Mismo comentario que ITEM 4

---

## PREGUNTA 3: Servicios y Observable (Subject)

### Items y dónde están en el código:

**✅ ITEM 2:** Definir un Subject para emitir coordenadas
- **Archivo:** `PREGUNTA3/src/app/coordenadas.service.ts`
- **Línea:** `coordenadas$ = new Subject<{ x: number; y: number }>();`
- **Comentario:** `// ✅ ITEM 2: Definir un Subject para emitir coordenadas`

**✅ ITEM 3:** Implementar método `actualizar()` en el servicio
- **Archivo:** `PREGUNTA3/src/app/coordenadas.service.ts`
- **Línea:** Método `actualizar(x: number, y: number)`
- **Comentario:** `// ✅ ITEM 3: Implementar método actualizar() en el servicio`

**✅ ITEM 4:** Inyectar el servicio en los componentes
- **Archivo:** `PREGUNTA3/src/app/controis/controis.component.ts`
- **Línea:** `private coordenadasService = inject(CoordenadasService);`
- **Comentario:** `// ✅ ITEM 4: Inyectar el servicio en los componentes`
- **También en grafica:** Misma línea en `PREGUNTA3/src/app/grafica/grafica.component.ts`

**✅ ITEM 5:** Suscribirse al Subject para recibir cambios
- **Archivo:** `PREGUNTA3/src/app/grafica/grafica.component.ts`
- **Línea:** `this.coordenadasService.coordenadas$.subscribe(datos => { ... });`
- **Comentario:** `// ✅ ITEM 5: Suscribirse al Subject para recibir cambios`

**✅ ITEM 6:** Emitir valores desde el componente hijo
- **Archivo:** `PREGUNTA3/src/app/controis/controis.component.ts`
- **Línea:** Método `enviar()` que llama a `actualizar()`
- **Comentario:** `// ✅ ITEM 6: Emitir valores desde el componente hijo`

---

## PREGUNTA 4: Angular Router

### Items y dónde están en el código:

**✅ ITEM 1:** Definir rutas en `app.routes.ts`
- **Archivo:** `PREGUNTA4/src/app/app.routes.ts`
- **Línea:** `{ path: 'grafica/:x/:y', component: GraficaComponent }`
- **Comentario:** `// ✅ ITEM 1: Definir rutas en app.routes.ts`

**✅ ITEM 2 & 3:** Implementar navegación programática con parámetros
- **Archivo:** `PREGUNTA4/src/app/controis/controis.component.ts`
- **Línea:** Método `navegar()` con `this.router.navigate(...)`
- **Comentario:** `// ✅ ITEM 2 & 3: Implementar navegación programática con parámetros`

**✅ ITEM 4:** Leer parámetros con ActivatedRoute
- **Archivo:** `PREGUNTA4/src/app/grafica/grafica.component.ts`
- **Línea:** `private route = inject(ActivatedRoute);`
- **Comentario:** `// ✅ ITEM 4: Leer parámetros con ActivatedRoute`

**✅ ITEM 5:** Leer parámetros de URL y actualizar
- **Archivo:** `PREGUNTA4/src/app/grafica/grafica.component.ts`
- **Línea:** `this.route.paramMap.subscribe(params => { ... });`
- **Comentario:** `// ✅ ITEM 5: Leer parámetros de URL y actualizar`

---

## PREGUNTA 5: Reactive Forms

### Items y dónde están en el código:

**✅ ITEM 1:** Crear FormGroup con FormControl y Validators
- **Archivo:** `PREGUNTA5/src/app/app.component.ts`
- **Línea:** `formulario = new FormGroup({ x: new FormControl(...), y: new FormControl(...) })`
- **Comentario:** `// ✅ ITEM 1: Crear FormGroup con FormControl y Validators`

**✅ ITEM 2 & 4:** Aplicar estilos dinámicos según validación
- **Archivo:** `PREGUNTA5/src/app/app.component.html`
- **Línea:** `[class.valido]="..." [class.invalido]="..."`
- **Comentario:** `<!-- ✅ ITEM 2 & 4: Aplicar estilos dinámicos según validación -->`

**✅ ITEM 3:** Vincular FormGroup en HTML con `[formGroup]`
- **Archivo:** `PREGUNTA5/src/app/app.component.html`
- **Línea:** `<form [formGroup]="formulario">`
- **Comentario:** `<!-- ✅ ITEM 3: Vincular FormGroup en HTML con [formGroup] -->`

**✅ ITEM 5:** Mostrar mensajes de error contextuales
- **Archivo:** `PREGUNTA5/src/app/app.component.html`
- **Línea:** `@if (formulario.get('x')!.hasError('required')) { ... }`
- **Comentario:** `<!-- ✅ ITEM 5: Mostrar mensajes de error contextuales -->`
- **También en TS:** `// ✅ ITEM 2 & 5: Leer valores del formulario reactivo y dibujar`

---

## 🎯 Cómo Usar Este Mapeo

### Para encontrar qué corresponde a cada item:

1. **Lee el SOLUCION.md** de la pregunta que quieres estudiar
2. **Identifica el número del ITEM** que te interesa (Ejemplo: ITEM 2)
3. **Busca `✅ ITEM 2`** en los archivos de código
4. **Lee el comentario y el código asociado**

### Ejemplo en PREGUNTA1:
Si quieres saber cómo se implementa **ITEM 3** (Usar @ViewChild):
1. Abre `PREGUNTA1/src/app/app.component.ts`
2. Busca `✅ ITEM 3`
3. Verás la línea: `@ViewChild('lenzo') canvasRef: ElementRef;`
4. Los comentarios explican qué hace

---

## ✨ Ventajas del Mapeo

✅ Puedes ver exactamente en el código dónde se implementa cada requisito  
✅ Fácil de encontrar una característica específica  
✅ Entiende la relación entre el enunciado del examen y la solución  
✅ Puedes usar Ctrl+F para buscar `✅ ITEM` y encontrar todo en segundos  
✅ Ideal para estudiar y revisar  

---

## 🔎 Búsqueda Rápida

Usa `Ctrl+F` (o `Cmd+F` en Mac) en tu editor para buscar:
- `✅ ITEM 1` → Encuentra todos los ITEM 1
- `✅ ITEM` → Encuentra todos los items mapeados
- En las carpetas PREGUNTA# → Filtra por pregunta

---

**Nota:** Todos los comentarios están en **castellano/gallego** para facilitar la comprensión en el contexto del examen original.

