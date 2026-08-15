# PREGUNTA 3 (2 puntos)

## Enunciado Original (Gallego)

Partindo dos ficheiros contidos en PREGUNTA3.zip e do proxecto en branco fornecido para a exame, completa o código TS, HTML e CSS das compoñentes controis e grafica para que cumpra a seguinte funcionalidade:

1. Haberá un servizo coordenadas que permitirá observar os cambios ocorridos sobre os valores das coordenadas X e Y, admitindo subscrición. (0,75 puntos)
2. A compoñente controis actualizará os valores de X e Y a través do servizo, que informará a todos os subscritores. (0,5 puntos)
3. A compoñente grafica subscribirase ao servizo e recibirá en todo momento os datos das coordenadas X e Y actualizados, mantendo tamén actualizada a vista. (0,75 puntos)

---

## Enunciado en Castellano

Partiendo de los ficheros contenidos en PREGUNTA3.zip y del proyecto en blanco proporcionado para el examen, completa el código TS, HTML y CSS de los componentes controis y grafica para que cumpla la siguiente funcionalidad:

1. Habrá un servicio coordenadas que permitirá observar los cambios ocurridos sobre los valores de las coordenadas X e Y, admitiendo suscripción. (0,75 puntos)
2. El componente controis actualizará los valores de X e Y a través del servicio, que informará a todos los suscriptores. (0,5 puntos)
3. El componente grafica se suscribirá al servicio y recibirá en todo momento los datos de las coordenadas X e Y actualizados, manteniendo también actualizada la vista. (0,75 puntos)

---

## Conceptos Clave

- **Servicios**: Patrón para compartir datos
- **RxJS Observables**: Streams de datos reactivos
- **Subject**: Observable que puede emitir y recibir valores
- **Suscripción**: Observar cambios en observables
- **BehaviorSubject** o **Subject**: Almacenar y difundir estado
- **Inyección de dependencias**: Acceso a servicios

## Archivos a modificar

- `servizos/coordenadas.service.ts` - Crear el servicio
- `controis/controis.component.ts` - Emitir cambios al servicio
- `grafica/grafica.component.ts` - Suscribirse al servicio y actualizar
