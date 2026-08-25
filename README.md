# 📚 Análisis de Examen Angular - Guía de Estudio Completa

## 🎯 ¿Qué es esto?

Este proyecto contiene el análisis **antes y después** de 5 preguntas progresivas de un examen de Angular (del 27 de mayo). Cada pregunta está resuelta y documentada de forma que sea una **guía de estudio paso a paso**.

## 📂 Estructura del Proyecto

```
/
├── PREGUNTA1/           ← Two-Way Binding y @ViewChild
│   ├── SOLUCION.md      ← Explicación detallada
│   └── src/             ← Código con comentarios
├── PREGUNTA2/           ← @Output y EventEmitter
│   ├── SOLUCION.md
│   └── src/
├── PREGUNTA3/           ← Subject y Observable
│   ├── SOLUCION.md
│   └── src/
├── PREGUNTA4/           ← Angular Router
│   ├── SOLUCION.md
│   └── src/
├── PREGUNTA5/           ← Reactive Forms
│   ├── SOLUCION.md
│   └── src/
├── PREGUNTA*.zip        ← Estados originales (antes de resolver)
├── INDICE_GENERAL.md    ← Guía de estudio completa
├── Ex27Mayo.pdf         ← Enunciados originales del examen
└── README.md            ← Este archivo
```

## 🚀 Cómo usar esta guía

### Opción 1: Estudio Completo (4-5 horas)
1. Lee [INDICE_GENERAL.md](./INDICE_GENERAL.md) para contexto
2. Para cada pregunta, en orden:
   - Lee `PREGUNTA#/SOLUCION.md`
   - Revisa el código en `PREGUNTA#/src/`
   - Los comentarios explican qué cambió y por qué

### Opción 2: Estudio Rápido (1-2 horas)
1. Lee [INDICE_GENERAL.md](./INDICE_GENERAL.md) resumen
2. Abre cualquier `PREGUNTA#/SOLUCION.md` que te interese
3. Ejecuta la aplicación para ver cómo funciona

### Opción 3: Por Tema
- **Acceso al DOM:** PREGUNTA1
- **Comunicación Simple:** PREGUNTA2
- **Comunicación Global:** PREGUNTA3
- **Navegación:** PREGUNTA4
- **Validación:** PREGUNTA5

## 📋 Contenido de cada Pregunta

### PREGUNTA 1: Template Variables y Two-Way Binding ⭐
**Conceptos:** `@ViewChild`, `[(ngModel)]`, Canvas API, Lifecycle Hooks

Aprendes a:
- Acceder a elementos del DOM desde TypeScript
- Sincronizar datos automáticamente (two-way binding)
- Dibujar en canvas con transformación de coordenadas

### PREGUNTA 2: Comunicación Padre-Hijo ⭐⭐
**Conceptos:** `@Output`, `EventEmitter`, `@Input`, comunicación bidireccional

Aprendes a:
- Emitir eventos desde componente hijo
- Escuchar eventos en componente padre
- Pasar datos entre componentes relacionados

### PREGUNTA 3: Servicios y Observable ⭐⭐⭐
**Conceptos:** `Subject`, `Observable`, `.subscribe()`, RxJS

Aprendes a:
- Crear servicios inyectables
- Usar Subject como bus de eventos global
- Suscribirse a cambios con Observable

### PREGUNTA 4: Angular Router ⭐⭐⭐
**Conceptos:** `Router`, `ActivatedRoute`, URL paramétrica, navegación SPA

Aprendes a:
- Definir rutas con parámetros
- Navegar programáticamente
- Leer parámetros de la URL

### PREGUNTA 5: Reactive Forms ⭐⭐⭐⭐
**Conceptos:** `FormGroup`, `FormControl`, `Validators`, validación dinámica

Aprendes a:
- Crear formularios reactivos
- Aplicar validadores
- Mostrar errores contextuales y feedback visual

## 💡 Características de esta Guía

✅ **Documentación Detallada:** Cada SOLUCION.md explica paso a paso  
✅ **Código Comentado:** Comentarios en el código explicando cambios  
✅ **Comparativa Antes/Después:** Ves exactamente qué se modificó  
✅ **Conceptos Clave:** Tabla con conceptos importantes  
✅ **Ejemplos de Código:** Todo con contexto completo  
✅ **Ejercicios Propuestos:** Ideas para practicar más  
✅ **Guía Progresiva:** De básico a avanzado  

## 🎓 Recursos Incluidos

| Archivo | Propósito |
|---------|-----------|
| `SOLUCION.md` | Explicación detallada de cada pregunta |
| `src/app/**/*.ts` | Código TypeScript con comentarios |
| `src/app/**/*.html` | Templates con explicaciones |
| `src/app/**/*.css` | Estilos cuando son relevantes |
| `PREGUNTA*.zip` | Estado original (para comparar) |

## 🔍 Comparación: Antes vs Después

Para cada pregunta, puedes comparar:

**ANTES (en los .zip):**
- Código esqueleto incompleto
- Métodos vacíos
- Sin lógica implementada

**DESPUÉS (en las carpetas PREGUNTA#):**
- Código completo y funcional
- Explicaciones paso a paso
- Comentarios detallados

## 📊 Progresión de Dificultad

```
⭐           ⭐⭐        ⭐⭐⭐       ⭐⭐⭐⭐
BÁSICA    INTERMEDIA   AVANZADA    MUY AVANZADA

PREGUNTA1   PREGUNTA2   PREGUNTA3   PREGUNTA5
            PREGUNTA4
```

## 🧪 Ejecutar los Ejemplos

Cada pregunta es una aplicación Angular independiente:

```bash
cd PREGUNTA1
npm install
ng serve

# Abre http://localhost:4200
```

## 📚 Referencias Externas

- [Angular Docs Oficial](https://angular.io/docs)
- [RxJS Documentation](https://rxjs.dev/)
- [Angular Router Guide](https://angular.io/guide/router)
- [Reactive Forms](https://angular.io/guide/reactive-forms)

## ✅ Checklist de Conceptos

- [ ] Entiendo @ViewChild
- [ ] Domino [(ngModel)] two-way binding
- [ ] Sé crear @Output EventEmitter
- [ ] Comprendo Subject y Observable
- [ ] Sé usar Router para navegación
- [ ] Domino FormGroup y Validators
- [ ] Evito memory leaks en Observables

## 🎯 Objetivo Final

Después de completar esta guía, serás capaz de:

✅ Crear componentes Angular desacoplados y reutilizables  
✅ Implementar patrones avanzados de comunicación  
✅ Usar Angular Router en aplicaciones SPA  
✅ Crear formularios validados y profesionales  
✅ Manejar Observables y RxJS fundamentalmente  
✅ Escribir código limpio y mantenible  

## 📝 Notas

- Todas las soluciones usan Angular 17+ (standalone components)
- El código está en Gallego (idioma de origen del examen)
- Cada pregunta se puede estudiar independientemente
- Los comentarios explican tanto el "QUÉ" como el "POR QUÉ"

## 🚀 ¿Por dónde empiezo?

1. **Si eres principiante:** Lee [INDICE_GENERAL.md](./INDICE_GENERAL.md)
2. **Si tienes experiencia:** Ve directo a [PREGUNTA5/SOLUCION.md](./PREGUNTA5/SOLUCION.md)
3. **Si quieres practica:** Abre cualquier PREGUNTA y ejecuta con `ng serve`

---

**Última actualización:** 2026-08-25  
**Versión:** Análisis Completo v1.0  
**Autor:** Análisis y Documentación de Examen Angular

¡Mucho éxito en tu aprendizaje! 🎓

