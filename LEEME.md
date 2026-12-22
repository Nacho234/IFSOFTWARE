# IFSOFTWARE · Noir

Abrí index.html en el navegador. La vista de prueba funciona sin instalar dependencias. Conservá la carpeta assets y los archivos de código junto a index.html.

## Vista previa en Vercel

La raíz del sitio está junto a index.html. La web es estática. No requiere instalación ni compilación para mostrar esta versión. Al subir el proyecto, usá la carpeta motion como raíz y conservá assets junto a los estilos y scripts. No hace falta ningún servicio externo para mostrar las animaciones.

## Comparar el recorrido

Con la tecla P o el interruptor «Incluir Pantallas» en «Vista de prueba», al pie del inicio podés quitar y volver a mostrar el bloque de dispositivos. Al recargar, el bloque vuelve a aparecer.

## Menú, proyectos y Estudio 3D

Los tres accesos comparten assets/menu.js y assets/menu.css. En recorrido/ están los cinco sitios, las dos tiendas y la demo de gestión de Surco. Sus datos de ejemplo se guardan en el navegador. Las compras y las reservas se simulan.

Para probar las escenas de 3d/ serví la carpeta raíz por HTTP. La segunda escena usa el GLB de los JBL Tune 720BT. Los recursos y las instrucciones de compilación figuran en 3d/README.md.

## Edición

En index.html están las secciones y el formulario. Los estilos y fuentes se definen en noir.css. Los movimientos de la portada y el contacto están en noir.js. Las interacciones nuevas se encuentran en pantallas.js, pagos.js y preguntas.js. prueba.js contiene las entradas con scroll, el gesto de deslizar y el interruptor de comparación.

## Tu web en cada pantalla

Senda es una marca ficticia creada para esta demostración en video. En escritorio se abre la Patagonia y se exploran los Dolomitas. En el celular se recorre Islandia. Los dos videos avanzan de forma independiente y cada uno retoma su propia posición al volver a mostrarse.

La sección solicita las portadas y los metadatos al acercarse a los dispositivos. Los videos se reproducen en bucle, sin sonido, mientras se ven en pantalla. Se pausan al salir de la sección o cambiar de pestaña. Si el navegador bloquea el inicio automático, aparece «Ver recorrido». Con movimiento reducido, la página muestra las portadas sin descargar los videos.

Para actualizar la muestra, reemplazá los MP4 y las portadas WebP en assets. Conservá los nombres senda-escritorio y senda-movil, la proporción de 1440 × 900 y 390 × 844 respectivamente y los atributos de reproducción silenciosa en línea. Cada video puede tener una duración distinta.

## Entrada y rendimiento

Al abrir la portada, entrada.css y entrada.js animan la marca mientras se preparan la foto, las fuentes, las partículas y el primer reloj. El contenido se libera también con Escape o si la carga demora demasiado. Al recargar se vuelve al inicio. Los enlaces a secciones internas abiertos por primera vez van directo a su destino.

## Relojes

Se muestra un reloj por vez. Los modelos se alternan cada 8,5 segundos mientras la sección está a la vista. Cada cambio dura unos 1,85 segundos. Los tres botones permiten elegir un modelo y mantenerlo en pantalla. El giro y la flotación son automáticos, sin arrastre. La preferencia de movimiento reducido desactiva la animación y los cambios automáticos.

El acabado fotográfico se aplica a la silueta de cada pieza en relojes/optics.js y relojes/software.js. La versión compilada es collection.js. Para editar los modelos, el motor 3D o las partículas de servicios, trabajá en la carpeta relojes. Para recompilar esos cambios, ejecutá npm install y luego npm run build dentro de la carpeta relojes. La web ya incluye el archivo compilado.

## Alcance

Los medios de pago son ejemplos visuales. El formulario permite copiar o compartir el mensaje. Falta definir el destino del contacto. Los créditos de las fotografías de Senda y las licencias de fuentes y de Three.js están en assets/Licencias.txt.
