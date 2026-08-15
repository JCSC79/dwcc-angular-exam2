# PREGUNTA 1 (2 puntos)

## Enunciado Original (Gallego)

Partindo dos ficheiros contidos en PREGUNTA1.zip e do proxecto en branco fornecido para a exame, completa o código TS, HTML e CSS da compoñente app para que cumpra a seguinte funcionalidade:

1. O canvas terá un tamaño máximo de 400x400. (0,5 puntos)
2. Toma a referencia do canvas do HTML usando @ViewChild para poder manipulalo dende TS (chámalle canvasRef). (0,25 puntos)
3. Os input situados no HTML serán de tipo number, e recibirán e gardaran os seus valores sobre as propiedades de clase x e y, respectivamente. (0,5 puntos)
4. Os input só permitirán introducir números no intervalo [-200, 200]. (0,25 puntos)
5. A posición do punto no canvas actualizarase automaticamente empregando o método actualizarPosicion() ao cambiar os valores dos input. (0,5 puntos)

---

## Enunciado en Castellano

Partiendo de los ficheros contenidos en PREGUNTA1.zip y del proyecto en blanco proporcionado para el examen, completa el código TS, HTML y CSS del componente app para que cumpla la siguiente funcionalidad:

1. El canvas tendrá un tamaño máximo de 400x400. (0,5 puntos)
2. Toma la referencia del canvas del HTML usando @ViewChild para poder manipularlo desde TS (llámale canvasRef). (0,25 puntos)
3. Los input situados en el HTML serán de tipo number, y recibirán y guardarán sus valores sobre las propiedades de clase x e y, respectivamente. (0,5 puntos)
4. Los input solo permitirán introducir números en el intervalo [-200, 200]. (0,25 puntos)
5. La posición del punto en el canvas se actualizará automáticamente empleando el método actualizarPosicion() al cambiar los valores de los input. (0,5 puntos)

---

## Conceptos Clave

- **@ViewChild**: Acceso a elementos del DOM desde TypeScript
- **Canvas**: Elemento HTML para dibujar gráficos
- **Two-way binding**: Sincronización entre propiedades y inputs
- **Métodos del ciclo de vida**: ngAfterViewInit()
- **Validación de inputs**: Restricción de rangos [-200, 200]

## Archivos a modificar

- `app.component.ts` - Lógica principal
- `app.component.html` - Template con canvas e inputs
- `app.component.css` - Estilos
