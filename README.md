# 🎓 DWCC Angular Exam 2 - Comprehensive Study Guide

## 📚 Overview

Este repositorio contiene **documentación completa y paso a paso** de 5 conceptos Angular fundamentales, estudiados como parte de la **2º Evaluación del Módulo DWCC** (Desarrollo Web con Código Client).

Cada pregunta aborda un **patrón arquitectónico clave** en Angular moderno (v18+, standalone components):

| # | Pregunta | Concepto | Puntos | Dificultad |
|---|----------|----------|--------|-----------|
| 1 | Canvas Interactivo | ViewChild + Canvas API + Lifecycle | 2 | ⭐ Baja |
| 2 | Comunicación Componentes | @Input/@Output + EventEmitter | 2 | ⭐⭐ Media |
| 3 | Servicios & Observable | Observable/Subject + Pub/Sub | 2 | ⭐⭐⭐ Alta |
| 4 | Routing Parámetros | Router + Routes + ActivatedRoute | 2 | ⭐⭐ Media |
| 5 | Formularios Reactivos | FormGroup + Validators + Estados | 2 | ⭐⭐⭐ Alta |
| **TOTAL** | | | **10** | **Mixta** |

---

## 🎯 Learning Path Recomendado

### Opción 1: Secuencial (Recomendado para Principiantes)
```
1. PREGUNTA1 (ViewChild, Canvas, Lifecycle)
   └─ Entiende: Lifecycle de componentes, acceso a DOM
   
2. PREGUNTA2 (@Input/@Output, Communication)
   └─ Entiende: Componentes como caja negra, interfaz pública
   
3. PREGUNTA4 (Router, Navigation)
   └─ Entiende: Navegación entre componentes
   
4. PREGUNTA3 (Services, Observable)
   └─ Entiende: Patrones avanzados, Pub/Sub
   
5. PREGUNTA5 (Reactive Forms, Validation)
   └─ Entiende: Validación robusta, estado
```

### Opción 2: Agrupado por Tema (Recomendado para Expertos)
```
GRUPO A: Componentes Individuales
├─ PREGUNTA1 (Canvas - Dentro del componente)
├─ PREGUNTA5 (Formularios - Dentro del componente)

GRUPO B: Comunicación Inter-Componentes
├─ PREGUNTA2 (Directa: @Input/@Output)
├─ PREGUNTA3 (Indirecta: Services)
├─ PREGUNTA4 (Via URL: Router)
```

### Opción 3: Por Arquitectura (Recomendado para Revisión Rápida)
```
PATRÓN MVC: PREGUNTA2 (@Input es Model, métodos son View Logic)
PATRÓN SERVICE: PREGUNTA3 (Service es backend, components son frontend)
PATRÓN ROUTING: PREGUNTA4 (URL es identificador, parámetros es estado)
PATRÓN FORMS: PREGUNTA5 (FormGroup es estado, HTML es vista)
```

---

## 📂 Estructura del Repositorio

```
dwcc-angular-exam2/
├── README.md (Este archivo)
├── .gitignore
│
└── PREGUNTAS/
    ├── PREGUNTA1/
    │   ├── ENUNCIADO.md       ← Requisitos en gallego + castellano
    │   ├── SOLUCION.md        ← Explicación paso a paso (~400 líneas)
    │   ├── CONTEXTO.txt       ← Código fuente completo (portátil)
    │   ├── ANTES/             ← Código incompleto (para practicar)
    │   ├── DESPUÉS/           ← Código resuelto
    │   └── src/, angular.json, etc.
    │
    ├── PREGUNTA2/ ... (misma estructura)
    ├── PREGUNTA3/ ... (misma estructura)
    ├── PREGUNTA4/ ... (misma estructura)
    └── PREGUNTA5/ ... (misma estructura)
```

---

## 🚀 Quick Start

### 1. Clonar el Repositorio

```bash
git clone https://github.com/JCSC79/dwcc-angular-exam2.git
cd dwcc-angular-exam2
```

### 2. Ver Código "ANTES" (Sin resolver - Para practicar)

```bash
git checkout sin-resolver

cd PREGUNTAS/PREGUNTA1
npm install
ng serve --open
# Verás código incompleto para que practiques
```

### 3. Ver Código "DESPUÉS" (Resuelto - Para estudiar)

```bash
git checkout main

cd PREGUNTAS/PREGUNTA1
npm install
ng serve --open
# Verás código completo y funcionando
```

### 4. Leer Documentación

```bash
# Opción 1: En VS Code
code PREGUNTAS/PREGUNTA1/SOLUCION.md

# Opción 2: En terminal
cat PREGUNTAS/PREGUNTA1/SOLUCION.md | less

# Opción 3: En GitHub
# Abre https://github.com/JCSC79/dwcc-angular-exam2/blob/main/PREGUNTAS/PREGUNTA1/SOLUCION.md
```

---

## 📖 Documentación Detallada

Cada PREGUNTA incluye un **SOLUCION.md** extenso (~400-650 líneas) con:

### Estructura de cada SOLUCION.md

```
1. RESUMEN (Qué es, puntos, estado)

2. REQUISITOS (Desglose de cada punto)

3. PASO 0: Entender el Concepto
   - Analogía en español
   - Comparación antes/después
   - Casos de uso

4. PASO 1-5: Implementación Detallada
   - Código completo con comentarios
   - Explicación línea por línea
   - Diagramas ASCII

5. FLUJO TEMPORAL
   - Qué pasa en cada momento
   - Estados intermedios

6. TESTS MANUALES
   - Casos de prueba
   - Resultados esperados

7. CONCEPTOS CLAVE
   - Definiciones
   - Ejemplos
   - Conexiones

8. RECURSOS EXTERNOS
   - Docs de Angular
   - Ejemplos en línea
```

### Links Directos a Documentación

| Pregunta | Tema | Enlace |
|----------|------|--------|
| 1️⃣ | Canvas & ViewChild | [SOLUCION.md](./PREGUNTAS/PREGUNTA1/SOLUCION.md) |
| 2️⃣ | @Input/@Output | [SOLUCION.md](./PREGUNTAS/PREGUNTA2/SOLUCION.md) |
| 3️⃣ | Observable & Services | [SOLUCION.md](./PREGUNTAS/PREGUNTA3/SOLUCION.md) |
| 4️⃣ | Router & Routing | [SOLUCION.md](./PREGUNTAS/PREGUNTA4/SOLUCION.md) |
| 5️⃣ | Formularios Reactivos | [SOLUCION.md](./PREGUNTAS/PREGUNTA5/SOLUCION.md) |

---

## 🧠 Conceptos por Área

### Area 1: Control del DOM y Ciclo de Vida

**PREGUNTA 1** - Canvas Interactivo

```typescript
// PREGUNTA 1: ViewChild
@ViewChild('canvas') canvas!: ElementRef<HTMLCanvasElement>;

// PREGUNTA 1: Lifecycle
ngAfterViewInit() {
  // DOM listo, puedo acceder a canvas
}
```

**Conceptos:**
- `@ViewChild` para acceder a elementos del DOM
- `ngAfterViewInit()` para operaciones post-render
- Canvas 2D API para dibujar
- Event binding con `(input)="..."`

---

### Area 2: Comunicación Padre-Hijo (Directa)

**PREGUNTA 2** - @Input/@Output

```typescript
// PADRE
<app-hijo [valor]="x" (cambio)="recibirCambio($event)"></app-hijo>

// HIJO
@Input() valor: number;
@Output() cambio = new EventEmitter<number>();
```

**Conceptos:**
- `@Input()` para pasar datos al hijo
- `@Output()` + `EventEmitter` para notificar al padre
- Property binding `[prop]="..."` para entrada
- Event binding `(event)="..."` para salida
- `OnChanges` lifecycle para reaccionar a cambios

---

### Area 3: Comunicación entre Hermanos (Indirecta vía Servicio)

**PREGUNTA 3** - Services & Observable

```typescript
// SERVICIO
@Injectable({ providedIn: 'root' })
export class MiServicio {
  dato$ = new Subject<number>();
  enviar(x: number) { this.dato$.next(x); }
}

// COMPONENTE A (Envía)
constructor(servicio: MiServicio) { }
enviar() { this.servicio.enviar(50); }

// COMPONENTE B (Recibe)
constructor(servicio: MiServicio) { }
ngOnInit() { this.servicio.dato$.subscribe(x => ...); }
```

**Conceptos:**
- `@Injectable()` para registrar servicio
- `Subject` como pub/sub
- `Observable` para streams de datos
- `.subscribe()` para escuchar cambios
- Dependency injection con `inject()`

---

### Area 4: Navegación entre Componentes (Via Router)

**PREGUNTA 4** - Router & Routing

```typescript
// DEFINIR RUTAS
const routes: Routes = [
  { path: 'grafica/:x/:y', component: GraficaComponent }
];

// NAVEGAR PROGRAMÁTICAMENTE
this.router.navigate(['/grafica', 50, 100]);

// LEER PARÁMETROS
this.route.paramMap.subscribe(params => {
  const x = params.get('x');
});
```

**Conceptos:**
- `Routes` array para definir rutas
- `Router` servicio para navegación
- `ActivatedRoute` para leer parámetros actuales
- Parámetros de ruta (`:x`) vs query params (`?x=`)
- URL como estado de la aplicación

---

### Area 5: Validación y Estado de Formularios

**PREGUNTA 5** - Reactive Forms

```typescript
// DEFINIR FORMULARIO
formulario = new FormGroup({
  x: new FormControl(0, [
    Validators.required,
    Validators.min(-200),
    Validators.max(200)
  ])
});

// USAR EN TEMPLATE
<input formControlName="x" />
@if (formulario.get('x')!.invalid) { Error }

// APLICAR ESTILOS
[class.error]="formulario.get('x')!.invalid && formulario.get('x')!.touched"
```

**Conceptos:**
- `FormGroup` como contenedor
- `FormControl` para campos individuales
- `Validators` para reglas
- Estados (`.valid`, `.touched`, `.dirty`)
- `hasError()` para tipos específicos de error

---

## 🗺️ Matriz de Conceptos

```
                  P1        P2        P3        P4        P5
                  ───────────────────────────────────────
ViewChild         ✅ Key
Lifecycle         ✅ Key
Canvas            ✅ Key
─────────────────────────────────────────────────────────
@Input                      ✅ Key
@Output                     ✅ Key
EventEmitter              ✅ Key
─────────────────────────────────────────────────────────
Service                               ✅ Key
Observable                            ✅ Key
Subject                               ✅ Key
subscribe()                           ✅ Key
─────────────────────────────────────────────────────────
Router                                          ✅ Key
Routes                                          ✅ Key
ActivatedRoute                                  ✅ Key
navigate()                                      ✅ Key
─────────────────────────────────────────────────────────
FormGroup                                               ✅ Key
FormControl                                             ✅ Key
Validators                                              ✅ Key
formControlName                                         ✅ Key

─────────────────────────────────────────────────────────
@Component        ✅ All   ✅ All   ✅ All   ✅ All   ✅ All
import/inject     ✅ All   ✅ All   ✅ All   ✅ All   ✅ All
standalone        ✅ All   ✅ All   ✅ All   ✅ All   ✅ All
```

---

## 💡 Conexiones Entre Preguntas

```
PREGUNTA 1 (Canvas)
  │
  ├─→ PREGUNTA 2 (¿Cómo pasar datos a Canvas?)
  │   └─→ @Input propiedades, @Output eventos
  │
  ├─→ PREGUNTA 3 (¿Cómo sincronizar dos Canvas?)
  │   └─→ Service como puente entre componentes
  │
  └─→ PREGUNTA 4 (¿Cómo guardar estado en URL?)
      └─→ Router.navigate() + ActivatedRoute
      
PREGUNTA 2 (@Input/@Output)
  │
  ├─→ PREGUNTA 3 (Alternativa: Service)
  │   └─→ Mismo resultado, diferente arquitectura
  │
  └─→ PREGUNTA 5 (Validación de entrada)
      └─→ FormGroup en lugar de @Input
      
PREGUNTA 3 (Service/Observable)
  │
  ├─→ PREGUNTA 4 (Routing con data)
  │   └─→ Pasar datos por URL vs por servicio
  │
  └─→ PREGUNTA 5 (Formularios reactivos)
      └─→ Observable en validadores
      
PREGUNTA 4 (Router)
  │
  └─→ PREGUNTA 5 (Dentro de cada ruta)
      └─→ Formularios en componentes enrutados

PREGUNTA 5 (Reactive Forms)
  │
  └─→ Puede ser parte de CUALQUIER componente
      ├─ PREGUNTA 1: Canvas con FormGroup
      ├─ PREGUNTA 2: Input/Output con validación
      ├─ PREGUNTA 3: Formularios en servicio
      └─ PREGUNTA 4: Formularios en ruta
```

---

## 📊 Comparativa de Patrones

### Comunicación entre Componentes

```
NECESIDAD: Componente A quiere hablar con Componente B

PATRÓN 1: @Input/@Output (Pregunta 2)
├─ Relación: Padre → Hijo (directa)
├─ Acoplamiento: Alto (saben una de la otra)
├─ Complejidad: Baja
├─ Escalabilidad: Limitada
└─ Caso de uso: 1-2 niveles de profundidad

PATRÓN 2: Service/Observable (Pregunta 3)
├─ Relación: Cualquiera ↔ Cualquiera (indirecta)
├─ Acoplamiento: Bajo (no se conocen)
├─ Complejidad: Media
├─ Escalabilidad: Excelente
└─ Caso de uso: Componentes sin relación padre-hijo

PATRÓN 3: Router/URL (Pregunta 4)
├─ Relación: Global (a través de URL)
├─ Acoplamiento: Muy bajo
├─ Complejidad: Media
├─ Escalabilidad: Buena
└─ Caso de uso: Estado que debe persistir en URL
```

---

## 🎬 Workflow Típico para Estudiar una Pregunta

### Paso 1: Leer Enunciado
```bash
cat PREGUNTAS/PREGUNTA1/ENUNCIADO.md
# Entender qué pide el examen
```

### Paso 2: Ver Código ANTES (Sin resolver)
```bash
git checkout sin-resolver
cd PREGUNTAS/PREGUNTA1
npm install
ng serve
# Intentar resolver usando solo el enunciado
# Tomar 30-45 minutos
```

### Paso 3: Ver Código DESPUÉS (Resuelto)
```bash
git checkout main
cd PREGUNTAS/PREGUNTA1
npm install
ng serve
# Ver cómo quedó realmente
```

### Paso 4: Leer Documentación SOLUCION.md
```bash
cat PREGUNTAS/PREGUNTA1/SOLUCION.md
# Leer cada paso
# Entender el "por qué", no solo el "cómo"
# Tomar 45-60 minutos
```

### Paso 5: Resolver Sin Documentación
```bash
# Closear todo y volver a resolver desde cero
# Sin mirar la solución
# Validar aprendizaje
```

---

## 📱 Usar CONTEXTO.txt para AI Chat

Cada pregunta incluye un `CONTEXTO.txt` con **todo el código fuente** en formato portátil:

```bash
# Copiar contenido
cat PREGUNTAS/PREGUNTA1/CONTEXTO.txt | pbcopy  # macOS
cat PREGUNTAS/PREGUNTA1/CONTEXTO.txt | xclip   # Linux

# Pegar en:
# - ChatGPT
# - Claude
# - GitHub Copilot Chat
# - Cualquier AI que accepte contexto de texto

# Ventaja: No necesitas npm install, no necesitas máquina local
# Estudia desde cualquier dispositivo, cualquier AI
```

### Formato CONTEXTO.txt

```
═══════════════════════════════════════
PREGUNTA 1 - Canvas Interactivo
═══════════════════════════════════════

FILE: src/app/app.component.ts
═════════════════════════════════════
[Contenido del archivo]

FILE: src/app/app.component.html
═════════════════════════════════════
[Contenido del archivo]

FILE: src/app/app.component.css
═════════════════════════════════════
[Contenido del archivo]

... (más archivos)
```

---

## 🧪 Tests y Validación

### Cómo Validar que Entiendes una Pregunta

```
✅ Nivel 1: BASIC
   - Puedes ejecutar ng serve sin errores
   - La aplicación carga
   - No aparecen errores en consola

✅ Nivel 2: UNDERSTAND
   - Puedes explicar qué hace cada línea
   - Entiendes por qué se usan ciertos decoradores
   - Puedes hacer cambios pequeños (colores, posiciones)

✅ Nivel 3: MODIFY
   - Puedes agregar funcionalidad
   - Cambiar validadores (Pregunta 5)
   - Agregar nuevas rutas (Pregunta 4)

✅ Nivel 4: CREATE
   - Puedes crear una pregunta similar desde cero
   - Sin copiar código
   - Usando los mismos patrones
```

---

## 🚨 Errores Comunes

### PREGUNTA 1 - Canvas
```
❌ Error: @ViewChild undefined
   ✅ Solución: Usar ngAfterViewInit(), no ngOnInit()

❌ Error: Canvas no dibuja
   ✅ Solución: Verificar que getContext('2d') no es null
   
❌ Error: Coordenadas invertidas
   ✅ Solución: Recordar que Y crece hacia abajo en canvas
```

### PREGUNTA 2 - @Input/@Output
```
❌ Error: Hijo no recibe @Input
   ✅ Solución: Verificar que está dentro de imports en @Component

❌ Error: Padre no recibe @Output
   ✅ Solución: Usar $event, no this.propiedad

❌ Error: Eventos no disparan
   ✅ Solución: Verificar que usaste .emit()
```

### PREGUNTA 3 - Observable
```
❌ Error: Observable no emite
   ✅ Solución: Verificar que llamaste .next()

❌ Error: Subscribe nunca se ejecuta
   ✅ Solución: Verificar que el servicio se inyectó correctamente

❌ Error: Memory leak
   ✅ Solución: Desuscribirse con .unsubscribe() o async pipe
```

### PREGUNTA 4 - Router
```
❌ Error: URL no cambia
   ✅ Solución: Verificar que importaste Router, no Route

❌ Error: Parámetros son undefined
   ✅ Solución: Verificar que los convertiste a Number()

❌ Error: router-outlet vacío
   ✅ Solución: Verificar que existe ruta para la URL actual
```

### PREGUNTA 5 - Forms
```
❌ Error: Clases CSS no aplican
   ✅ Solución: Verificar que [class.xxx] es bidireccional

❌ Error: Validadores no funcionan
   ✅ Solución: Verificar que importaste ReactiveFormsModule

❌ Error: Mensajes no aparecen
   ✅ Solución: Verificar que usaste @if, no *ngIf
```

---

## 📚 Recursos Recomendados

### Documentación Oficial
- [Angular Docs](https://angular.dev)
- [ViewChild & ViewChildren](https://angular.dev/api/core/ViewChild)
- [Component Interaction](https://angular.dev/guide/components/inputs-outputs)
- [Services](https://angular.dev/guide/di)
- [Router](https://angular.dev/guide/routing)
- [Reactive Forms](https://angular.dev/guide/forms/reactive-forms)

### Tutoriales en Español
- [Angular en Español - YouTube](https://www.youtube.com/results?search_query=angular+español)
- [Dev.to - Artículos Angular](https://dev.to/search?q=angular)

### Práctica Online
- [StackBlitz - Editor Angular Online](https://stackblitz.com)
- [Angular Playground](https://angular.dev/playground)

---

## 🎓 Cronograma de Estudio Sugerido

### Semana 1: Fundamentos
- Día 1-2: PREGUNTA 1 (ViewChild, Canvas, Lifecycle)
- Día 3-4: PREGUNTA 2 (@Input/@Output)
- Día 5: Revisión PREGUNTA 1-2

### Semana 2: Intermedio
- Día 1-2: PREGUNTA 4 (Router, Navegación)
- Día 3: PREGUNTA 3 (Observable, Services)
- Día 4-5: Revisión PREGUNTA 3-4

### Semana 3: Avanzado
- Día 1-3: PREGUNTA 5 (Reactive Forms)
- Día 4-5: Práctica libre, resolver todas sin docs

### Semana 4: Repaso
- Día 1-3: Resolver cada pregunta en 45-60 min
- Día 4: Mock exam
- Día 5: Revisión final

---

## 🤝 Contribuciones

Si encuentras errores o mejoras:

```bash
# Fork el repo
# Crea una rama
git checkout -b fix/descripcion

# Haz cambios
git add .
git commit -m "fix: descripción"

# Push
git push origin fix/descripcion

# Abre Pull Request
```

---

## 📝 Licencia

Este material es de uso educativo para el módulo DWCC.

---

## 🎯 El Objetivo Final

**Completar el examen de recuperación en Septiembre sin estrés, demostrando:**

✅ Comprensión profunda de patrones Angular
✅ Capacidad de explicar el "por qué" de cada solución
✅ Habilidad para modificar y extender código
✅ Confianza en entrevistas técnicas

---

## 📞 Preguntas?

Si tienes dudas:
1. Consulta el SOLUCION.md de esa pregunta
2. Busca en la sección "Errores Comunes"
3. Abre un Issue en GitHub
4. Pregunta en clase

---

**¡Éxito en tu recuperación! 🚀**

**Recuerda: No es sobre memorizar, es sobre ENTENDER.**

---

## 🔗 Links Rápidos

- [PREGUNTA 1 - Canvas](./PREGUNTAS/PREGUNTA1/SOLUCION.md)
- [PREGUNTA 2 - @Input/@Output](./PREGUNTAS/PREGUNTA2/SOLUCION.md)
- [PREGUNTA 3 - Observable/Services](./PREGUNTAS/PREGUNTA3/SOLUCION.md)
- [PREGUNTA 4 - Router](./PREGUNTAS/PREGUNTA4/SOLUCION.md)
- [PREGUNTA 5 - Reactive Forms](./PREGUNTAS/PREGUNTA5/SOLUCION.md)

---

**Última actualización:** 15 de Agosto de 2026
**Estado:** ✅ COMPLETO - Listo para Examen de Recuperación
