# IFSOFTWARE · Noir

Abrí index.html en el navegador. La vista de prueba funciona sin instalar dependencias. Conservá la carpeta assets y los archivos de código junto a index.html.

## Vista previa en Vercel

La raíz del sitio está junto a index.html. La web es estática. No requiere instalación ni compilación para mostrar esta versión. Al subir el proyecto, usá la carpeta motion como raíz y conservá assets junto a los estilos y scripts. No hace falta ningún servicio externo para mostrar las animaciones.

## Comparar el recorrido

Con la tecla P o el interruptor «Incluir Pantallas» al pie del menú podés quitar y volver a mostrar el bloque de dispositivos. Al recargar, el bloque vuelve a aparecer.

## Edición

En index.html están las secciones y el formulario. Los estilos y fuentes se definen en noir.css. Los movimientos de la portada y el contacto están en noir.js. Las interacciones nuevas se encuentran en pantallas.js, pagos.js y preguntas.js. prueba.js contiene las entradas con scroll, el gesto de deslizar y el interruptor de comparación.

Materia digital ocupa una única pantalla en ambos dispositivos. La textura original cubre una malla con relieve. Los pétalos se mueven y el color fluye automáticamente. El cursor inclina la flor dentro de límites suaves. flor.js define el relieve y la animación. materia.js controla las dos vistas. Si el sistema indica que se prefiere menos movimiento, se conserva la vista violeta estática.

La dirección del mouse se calcula desde cada flor hasta el puntero en cualquier parte de la ventana. En pantallas táctiles se activa una inclinación automática. Cuando hay datos del sensor, se toma la posición inicial como referencia. En navegadores que requieren permiso aparece la opción «Activar inclinación del teléfono». Para probar el sensor en un teléfono, serví la página por HTTPS. Los datos se usan solo en la pestaña y no se guardan.

Si reemplazás assets/flor.webp, ejecutá node textura-local.cjs desde la raíz para regenerar la copia que permite abrir index.html desde el disco. En la web, la textura se descarga al acercarte a Pantallas. Las imágenes de la portada y de la flor usan WebP sin pérdida a su resolución original. La copia textura.js se usa sólo al abrir index.html desde el disco y se excluye de Vercel.

## Entrada y rendimiento

Al abrir la portada, entrada.css y entrada.js animan la marca mientras se preparan la foto, las fuentes, las partículas y el primer reloj. El contenido se libera también con Escape o si la carga demora demasiado. Al recargar se vuelve al inicio. Los enlaces a secciones internas abiertos por primera vez van directo a su destino.

## Relojes

Se muestra un reloj por vez. Los modelos se alternan cada 8,5 segundos mientras la sección está a la vista. Cada cambio dura unos 1,85 segundos. Los tres botones permiten elegir un modelo y mantenerlo en pantalla. El giro y la flotación son automáticos, sin arrastre. La preferencia de movimiento reducido desactiva la animación y los cambios automáticos.

El acabado fotográfico se aplica a la silueta de cada pieza en relojes/optics.js y relojes/software.js. La versión compilada es collection.js. Para editar los modelos, el motor 3D o las partículas de servicios, trabajá en la carpeta relojes. Para recompilar esos cambios, ejecutá npm install y luego npm run build dentro de la carpeta relojes. La web ya incluye el archivo compilado.

## Alcance

Los medios de pago son ejemplos visuales. El formulario permite copiar o compartir el mensaje. Falta definir el destino del contacto. Las licencias de fuentes y de Three.js están en assets/Licencias.txt.
