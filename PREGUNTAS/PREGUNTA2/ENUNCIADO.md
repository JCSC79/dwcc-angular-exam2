# PREGUNTA 2 (2 puntos)

## Enunciado Original (Gallego)

Partindo dos ficheiros contidos en PREGUNTA2.zip e do proxecto en branco fornecido para a exame, completa o código TS, HTML e CSS das compoñentes controis, grafica e app para que cumpra a seguinte funcionalidade:

1. Os valores dos input da compoñente controis pasaranse á compoñente app mediante output. (0,75 puntos)
2. A compoñente app recibirá os valores dos input e pasaraos á compoñente grafica vía @Input. (0,75 puntos)
3. A compoñente grafica detectará os cambios nos valores recibidos por @Input e actualizará automaticamente a vista. (0,5 puntos)

---

## Enunciado en Castellano

Partiendo de los ficheros contenidos en PREGUNTA2.zip y del proyecto en blanco proporcionado para el examen, completa el código TS, HTML y CSS de los componentes controis, grafica y app para que cumpla la siguiente funcionalidad:

1. Los valores de los input del componente controis se pasarán al componente app mediante output. (0,75 puntos)
2. El componente app recibirá los valores de los input y los pasará al componente grafica vía @Input. (0,75 puntos)
3. El componente grafica detectará los cambios en los valores recibidos por @Input y actualizará automáticamente la vista. (0,5 puntos)

---

## Conceptos Clave

- **@Output + EventEmitter**: Comunicación de hijo a padre
- **@Input**: Pasar datos de padre a hijo
- **Detectar cambios**: ngOnChanges() o signals
- **Two-way binding**: Sincronización de datos
- **Architetura de componentes**: Separación de responsabilidades

## Archivos a modificar

- `controis/controis.component.ts`, `.html`, `.css` - Inputs y outputs
- `grafica/grafica.component.ts`, `.html`, `.css` - Recibir inputs y actualizar
- `app.component.ts` - Orquestar la comunicación
