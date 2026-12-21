# Lista sobre un video de nubes

## Resultado
La vista Lista mostrará el video adjunto en movimiento detrás del contenido, en bucle y sin sonido. Los seis servicios serán enlaces de texto blanco, sin cápsulas, con el mismo azul eléctrico y subrayado redondeado del menú superior al pasar el cursor, enfocar o desplegar una tarjeta.

## Cambios
1. Preparar el archivo `nubes_y_yacare2.mov` para reproducción web, conservando sus imágenes y proporción. El archivo confirmado dura aproximadamente 11 segundos, mide 1280 × 720 y contiene audio; el fondo no reproducirá ese audio.
2. Colocar el video como fondo de toda la vista Lista, cubriendo la pantalla sin deformarse. Permanecerá fijo mientras el contenido se desplaza. Agregar una imagen de respaldo tomada del propio video y un velo oscuro sutil para que el texto blanco se lea.
3. Quitar forma, borde y relleno de los seis controles de servicio y de «Volver a las nubes». Usar el tratamiento de enlaces del menú: azul eléctrico #1420DD y subrayado de 4 px con extremos redondeados en hover y foco; el servicio desplegado conservará el estado activo. Mantener blancos el título, la introducción y los enlaces en reposo.
4. Conservar el comportamiento actual: tocar un servicio despliega su tarjeta compartida con la vista de nubes; tocarlo de nuevo la cierra y elegir otro cambia la tarjeta abierta. Mantener los videos 16:9 de las tarjetas y el acceso directo `?lista`.
5. Mantener los márgenes generosos y las tarjetas azul oscuro traslúcidas, permitiendo ver el fondo detrás. Ajustar los textos largos a celulares sin recortes ni desplazamiento horizontal.

## Detalles técnicos
- Cambiar únicamente `Lista.tsx`, los estilos de la lista en `src/landing.css` y las referencias de medios necesarias en `src/assets/`.
- Guardar el video web y su imagen de respaldo mediante Lovable Assets; no modificar los archivos existentes de `public/assets/` ni `docs/`.
- Fondo decorativo con `muted`, `loop` y `playsInline`, sin controles ni captura de clics. Reproducir solo mientras la lista esté abierta y detenerlo al salir.
- Si el navegador bloquea la reproducción o se solicita movimiento reducido, mostrar la imagen de respaldo. No cambiar el audio ambiente ni sus controles.
- No tocar el entorno 360°, las posiciones de nubes, el menú superior, los contactos ni agregar servicios de datos o cuentas.

## Verificación
- Revisar a 1280 × 1800 y en celular: fondo cubriendo la vista, tipografía blanca, ausencia de cápsulas y enlaces legibles.
- Comprobar reproducción sin sonido y pausa al cerrar la lista.
- Comprobar hover, foco, estado desplegado, abrir/cerrar tarjetas, regreso a las nubes y entrada por `?lista`.
- Confirmar que la imagen de respaldo funciona con movimiento reducido y revisar los controles existentes sin cambios.
- Revisar los errores de compilación y ejecutar las pruebas existentes pertinentes.
