# 📚 Guía de Estudio: 5 Preguntas del Examen Angular

## 🎯 Objetivo General
Esta carpeta contiene 5 preguntas progresivas de un examen de Angular, comenzando con conceptos básicos y evolucionando hacia patrones avanzados de comunicación entre componentes.

---

## 📋 Resumen de las 5 Preguntas

### ✅ PREGUNTA 1: Template Variables y Two-Way Binding
**Concepto clave:** `@ViewChild`, `[(ngModel)]`, Canvas API  
**Dificultad:** ⭐ Básica  
**Tema:** Acceso al DOM y sincronización bidireccional de datos

**Qué aprenderás:**
- Cómo acceder a elementos del DOM desde TypeScript
- Two-way binding con `[(ngModel)]`
- Lifecycle hook `ngAfterViewInit`
- Dibujo en canvas con transformación de coordenadas

**Tiempo aproximado:** 30-45 minutos

📁 [Ver solución detallada](./PREGUNTA1/SOLUCION.md)

---

### ✅ PREGUNTA 2: Comunicación Padre-Hijo con @Output
**Concepto clave:** `@Output()`, `EventEmitter`, `@Input()`  
**Dificultad:** ⭐⭐ Intermedia  
**Tema:** Comunicación entre componentes relacionados

**Qué aprenderás:**
- Emitir eventos desde componente hijo
- Escuchar eventos en componente padre
- Property binding con `@Input()`
- Patrones de componentes desacoplados

**Tiempo aproximado:** 45-60 minutos

📁 [Ver solución detallada](./PREGUNTA2/SOLUCION.md)

---

### ✅ PREGUNTA 3: Servicios y Observable (Subject)
**Concepto clave:** `Subject`, `Observable`, `.subscribe()`, `RxJS`  
**Dificultad:** ⭐⭐⭐ Intermedia-Avanzada  
**Tema:** Comunicación global con servicios

**Qué aprenderás:**
- Crear servicios inyectables
- Usar Subject para comunicación bidireccional
- Suscribirse a Observables
- Memory leaks y desuscripción
- Inyección de dependencias con `inject()`

**Tiempo aproximado:** 60-90 minutos

📁 [Ver solución detallada](./PREGUNTA3/SOLUCION.md)

---

### ✅ PREGUNTA 4: Angular Routing (Navegación)
**Concepto clave:** `Router`, `ActivatedRoute`, URL paramétrica  
**Dificultad:** ⭐⭐⭐ Intermedia-Avanzada  
**Tema:** Enrutamiento y navegación programática

**Qué aprenderás:**
- Definir rutas con parámetros
- Navegar programáticamente
- Leer parámetros de la URL
- RouterOutlet y navegación SPA
- URL bookmarkable

**Tiempo aproximado:** 45-60 minutos

📁 [Ver solución detallada](./PREGUNTA4/SOLUCION.md)

---

### ✅ PREGUNTA 5: Reactive Forms (FormGroup y Validators)
**Concepto clave:** `FormGroup`, `FormControl`, `Validators`, validación dinámica  
**Dificultad:** ⭐⭐⭐⭐ Avanzada  
**Tema:** Formularios reactivos y validación

**Qué aprenderás:**
- Crear formularios reactivos con FormGroup
- Aplicar validadores
- Mostrar mensajes de error contextuales
- Estilos dinámicos basados en estado
- Mejor UX con feedback visual

**Tiempo aproximado:** 90-120 minutos

📁 [Ver solución detallada](./PREGUNTA5/SOLUCION.md)

---

## 🗺️ Mapa Conceptual: Evolución de Patrones

```
PREGUNTA 1: Componente aislado
├─ Acceso al DOM: @ViewChild
├─ Sincronización: [(ngModel)]
└─ Dibujo: Canvas API

PREGUNTA 2: Comunicación Padre ↔ Hijo
├─ Hijo → Padre: @Output + EventEmitter
└─ Padre → Hijo: @Input

PREGUNTA 3: Comunicación Global
├─ Servicio centralizado
├─ Subject como bus de eventos
└─ Múltiples suscriptores

PREGUNTA 4: Navegación
├─ URL paramétrica
├─ Router programático
└─ Lectura de parámetros: ActivatedRoute

PREGUNTA 5: Validación avanzada
├─ FormGroup reactivo
├─ Validators incorporados
├─ Feedback visual dinámico
└─ Mejor UX
```

---

## 🔑 Conceptos Clave por Tema

### Ciclo de Vida Angular
- `ngAfterViewInit()` → Después de inicializar la vista
- `ngOnInit()` → Al inicializar el componente
- `ngOnDestroy()` → Al destruir el componente
- `ngOnChanges()` → Cuando cambian @Input

### Comunicación entre Componentes
| Patrón | Uso | Acoplamiento |
|--------|-----|-------------|
| `@Input / @Output` | Padre ↔ Hijo directo | Alto |
| `Subject/Observable` | Comunicación global | Bajo |
| `Router/ActivatedRoute` | Navegación con estado | Medio |

### RxJS Básico
- `Subject` → Observable que emite valores
- `subscribe()` → Escuchar cambios
- `next()` → Emitir nuevo valor
- `unsubscribe()` → Cancelar suscripción (evita memory leaks)

### Validación de Formularios
- Template-driven: `ngModel` + validadores HTML
- Reactive: `FormGroup` + `Validators` + lógica en TS
- Reactive es más poderosa para validaciones complejas

---

## 📊 Comparativa de Técnicas

### Lectura de inputs (3 formas diferentes)
```typescript
// PREGUNTA 1: Propiedades simples + ngModel
@Input() x: number = 0;

// PREGUNTA 3: Valores del servicio
this.coordenadasService.coordenadas$.subscribe(datos => {
  this.x = datos.x;
});

// PREGUNTA 4: Parámetros de URL
this.route.paramMap.subscribe(params => {
  this.x = Number(params.get('x'));
});

// PREGUNTA 5: FormControl
this.formulario.value.x
```

---

## ✅ Checklist de Aprendizaje

### Nivel 1: Conceptos Básicos
- [ ] Entiendo @ViewChild y ElementRef
- [ ] Sé usar [(ngModel)] para two-way binding
- [ ] Conozco los lifecycle hooks principales
- [ ] Sé dibujar en canvas

### Nivel 2: Comunicación Simple
- [ ] Entiendo @Output y EventEmitter
- [ ] Sé escuchar eventos en el padre
- [ ] Entiendo property binding con @Input
- [ ] Sé pasar datos entre componentes

### Nivel 3: Patrones Avanzados
- [ ] Entiendo Subject y Observable
- [ ] Sé crear servicios inyectables
- [ ] Conozco los problemas de memory leaks
- [ ] Sé evitar memory leaks con unsubscribe()

### Nivel 4: Enrutamiento
- [ ] Sé definir rutas con parámetros
- [ ] Entiendo router.navigate()
- [ ] Sé leer parámetros con ActivatedRoute
- [ ] Entiendo RouterOutlet

### Nivel 5: Formularios Reactivos
- [ ] Sé crear FormGroup con validadores
- [ ] Entiendo FormControl y su estado
- [ ] Sé mostrar errores dinámicamente
- [ ] Sé aplicar estilos según validación

---

## 🎓 Plan de Estudio Recomendado

### Opción 1: Secuencial (siguiendo la dificultad)
1. Comienza con **PREGUNTA 1** (30-45 min)
2. Practica **PREGUNTA 2** (45-60 min)
3. Estudia **PREGUNTA 3** (60-90 min)
4. Aprende **PREGUNTA 4** (45-60 min)
5. Domina **PREGUNTA 5** (90-120 min)
**Total:** ~4-5 horas

### Opción 2: Por Tema
1. **Acceso al DOM:** PREGUNTA 1
2. **Comunicación:** PREGUNTA 2 → PREGUNTA 3
3. **Navegación:** PREGUNTA 4
4. **Validación:** PREGUNTA 5

### Opción 3: Rápida (2 horas)
1. Lee resúmenes de todas las SOLUCIONES.md
2. Ejecuta las aplicaciones y experimenta
3. Vuelve a las que no entiendas

---

## 🧪 Ejercicios Propuestos

### Después de PREGUNTA 1
- Crea un formulario que dibuje múltiples puntos
- Añade un botón para limpiar el canvas
- Implementa zoom in/zoom out

### Después de PREGUNTA 2
- Crea un componente que se comunique con 3 hermanos
- Implementa validación en el padre
- Agrega un componente de historial

### Después de PREGUNTA 3
- Crea un servicio de registro de cambios
- Implementa undo/redo con el servicio
- Añade persistencia en localStorage

### Después de PREGUNTA 4
- Crea múltiples rutas para diferentes gráficas
- Implementa navegación anterior/siguiente
- Agrega rutas anidadas

### Después de PREGUNTA 5
- Valida que las coordenadas sean pares/impares
- Crea validadores personalizados
- Implementa guardar/cargar formularios

---

## 📚 Recursos Adicionales

### Documentación Oficial
- [Angular Docs](https://angular.io/docs)
- [RxJS Documentation](https://rxjs.dev/)
- [Angular Router Guide](https://angular.io/guide/router)
- [Reactive Forms Guide](https://angular.io/guide/reactive-forms)

### Conceptos Relacionados
- Directives (`@Input`, `@Output`, `@ViewChild`)
- Dependency Injection (inyección de dependencias)
- Observables y RxJS (manejo de streams)
- Component Lifecycle (ciclo de vida)

---

## ❓ Preguntas Frecuentes

### ¿Qué diferencia hay entre @Input y [(ngModel)]?
- `@Input`: Solo lectura, desde padre a hijo
- `[(ngModel)]`: Two-way binding, sincronización automática

### ¿Cuándo usar @Output vs Subject?
- `@Output`: Comunicación directa padre ↔ hijo
- `Subject`: Comunicación global, múltiples componentes

### ¿Qué es `$event` en templates?
- Variable especial que contiene el evento o valor emitido
- Se usa en `(evento)="metodo($event)"`

### ¿Por qué unsubscribe es importante?
- Evita memory leaks
- Detiene observables activos cuando no se necesitan

### ¿Cuál es la diferencia entre Template-driven y Reactive Forms?
- Template-driven: Más simple, lógica en HTML
- Reactive: Más poderosa, lógica centralizada en TS

---

## 🚀 Después de completar esta guía

Estarás preparado para:
- ✅ Crear componentes Angular desacoplados
- ✅ Implementar patrones avanzados de comunicación
- ✅ Usar Angular Router en SPAs
- ✅ Crear formularios validados y profesionales
- ✅ Manejar Observables y RxJS básico
- ✅ Evitar problemas comunes (memory leaks, etc.)

---

## 📝 Notas Finales

Esta guía está diseñada para ser:
- **Progresiva:** Cada pregunta construye sobre la anterior
- **Práctica:** Cada SOLUCION.md explica paso a paso
- **Reutilizable:** Puedes volver a cualquier pregunta en cualquier momento
- **Type-safe:** Usa TypeScript completamente

¡Mucho éxito en tu aprendizaje! 🎓

