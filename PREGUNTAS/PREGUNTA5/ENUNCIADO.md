# PREGUNTA 5 (2 puntos)

## Enunciado Original (Gallego)

Partindo dos ficheiros contidos en PREGUNTA5.zip e do proxecto en branco fornecido para a exame, completa o código TS, HTML e CSS da compoñente app para que cumpra a seguinte funcionalidade:

1. O formulario será reactivo incluíndo os dous input. (0,5 puntos)
2. Ambos input terán validación sendo carácter obrigatorio. (0,25 puntos)
3. Ambos input terán validación para un valor mínimo de -200. (0,25 puntos)
4. Ambos input terán validación para un valor máximo de 200. (0,25 puntos)
5. Ao incumprirse a validación dun campo aparecerá xusto debaixo da mesma unha mensaxe en cor vermella indicando o motivo polo que o formulario é inválido. (0,25 puntos)
6. Cando un input teña un valor válido (e xa fora tocado), aparecerá decorado con borde verde. (0,25 puntos)
7. Cando un input teña un valor inválido (e xa fora tocado), aparecerá decorado con borde vermello. (0,25 puntos)

---

## Enunciado en Castellano

Partiendo de los ficheros contenidos en PREGUNTA5.zip y del proyecto en blanco proporcionado para el examen, completa el código TS, HTML y CSS del componente app para que cumpla la siguiente funcionalidad:

1. El formulario será reactivo incluyendo los dos input. (0,5 puntos)
2. Ambos input tendrán validación siendo carácter obligatorio. (0,25 puntos)
3. Ambos input tendrán validación para un valor mínimo de -200. (0,25 puntos)
4. Ambos input tendrán validación para un valor máximo de 200. (0,25 puntos)
5. Al incumplirse la validación de un campo aparecerá justo debajo del mismo un mensaje en color rojo indicando el motivo por el que el formulario es inválido. (0,25 puntos)
6. Cuando un input tenga un valor válido (y ya haya sido tocado), aparecerá decorado con borde verde. (0,25 puntos)
7. Cuando un input tenga un valor inválido (y ya haya sido tocado), aparecerá decorado con borde rojo. (0,25 puntos)

---

## Conceptos Clave

- **Formularios reactivos**: FormGroup, FormControl
- **Validators**: required, min, max
- **Validación personalizada**: Mensajes de error
- **Estados de formulario**: pristine, touched, valid, invalid
- **Estilos condicionales**: Bordes rojo/verde según validación
- **Mensajes de error dinámicos**: Mostrar según tipo de error

## Archivos a modificar

- `app.component.ts` - Crear FormGroup con validadores
- `app.component.html` - Template reactivo con validación
- `app.component.css` - Estilos para bordes rojo/verde

## Validadores a usar

```
Validators.required
Validators.min(-200)
Validators.max(200)
```
