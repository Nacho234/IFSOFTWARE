# Estudio 3D de IFSOFTWARE

La portada abre la subpágina desde «Explorar en 3D». Para probarla desde el proyecto, serví la raíz de motion por HTTP y entrá en /3d/. Los navegadores suelen bloquear la lectura del modelo desde file://. Para abrirla con doble clic usá la versión independiente IFSOFTWARE-Estudio-3D.html.

- Nike Dunk usa el GLB provisto por el estudio. El arrastre horizontal gira el calzado y el gesto vertical permite seguir bajando en el teléfono. Al soltar la zapatilla o el control de giro, recupera su pose por el camino más corto. Con movimiento reducido vuelve de inmediato. Los colores Negro, Rojo y Verde se leen de KHR_materials_variants.
- Después de la Nike, `#recorrido` es una sola escena fija que avanza con el scroll. Va de los auriculares a la lata y de la lata al agua. La imagen depende solo de la posición, así que subir muestra lo mismo al revés. El guion completo está en `src/recorrido/historia.js`.
- JBL Tune 720BT en `#audio`. El auricular aparece completo, muestra la costura, se abre pieza por pieza con los nombres de cada parte y deja ver la membrana. Los anillos naranjas salen de ella. Se elige Negro o Azul.
- Del boceto al 3D cierra el recorrido en `#coleccion`. La misma lata se ve en cuatro franjas que se corren con el scroll: boceto, modelado, materiales e iluminación.
- La lata en `#nace` empieza cuando la tapa del auricular se suelta, gira como una moneda y se vuelve el disco de aluminio. Desde ahí siguen los cuadros originales, recortados sobre negro, con cuadros intermedios para que el avance sea parejo. El giro en que la lata se pinta va a 24 cuadros por segundo como máximo: por más rápido que se baje, la escena espera. Cuando se cierra la tapa, la lata pasa a ser el modelo 3D.
- La escena de Coca-Cola en `#impacto` y `#brio` usa la lata, la naranja y el agua de siempre. La entrada al agua la mueve el scroll.

El navegador comparte un solo contexto WebGL entre escenas. Sin WebGL, los auriculares y el agua se ven con fotos y la lata con sus propios cuadros. Con movimiento reducido, cada escena muestra un cuadro quieto. Sin JavaScript quedan los textos. Los estilos y fuentes compartidos se leen de la raíz del sitio.

## El recorrido

| Archivo | Para qué |
|---|---|
| `recorrido.css` | Los estilos. Todo cuelga de `#recorrido`. |
| `recorrido.js` | El paquete compilado, con la Nike incluida. |
| `src/recorrido/historia.js` | El guion: qué pasa en cada momento del scroll. |
| `src/recorrido/guion.js` | Las funciones de tiempo y el pulso. |
| `src/recorrido/jbl.js`, `jbl-acabados.js` | El auricular, su luz y los reflejos del mundo naranja. |
| `src/recorrido/parlante.js`, `interior.js` | La membrana, la bobina y el imán, y los materiales de las piezas de adentro. |
| `src/recorrido/anillos.js` | Los anillos, el polvo de aire y la sombra del auricular. |
| `src/recorrido/moneda.js` | La tapa que gira y se vuelve el disco de aluminio. |
| `src/recorrido/secuencia.js`, `cuadros.js` | Los cuadros de la lata de metal: cómo se bajan y a qué cuadro original corresponde cada uno. |
| `src/recorrido/agua.js`, `pasadas.js` | La lata terminada, el agua y el cierre en boceto, malla, material y luz. |
| `src/recorrido/main.js` | El arranque. La parte de la Nike es la de `src/main.js`. |
| `media/recorrido/` | Los cuadros del metal (`lata/` y `lata-m/` para celular), las texturas de las piezas y las fotos de respaldo. |

En `historia.js`, `s` es el momento del guion. Cada escena es una lista de momentos y valores, por ejemplo `alto:pista([[1.55,.244],[2.05,.247]])`.

- Velocidad: la tabla `RITMO` dice qué momento del guion corresponde a cada pantalla de scroll. `DURA` es lo que tarda como mínimo el giro en que la lata se pinta, en segundos.
- Largo total: `LARGO` y `PASO` en `historia.js`, y `--largo` y `--paso` en `recorrido.css`. Tienen que coincidir. Si cambian, revisá también los `--en` de los enlaces en `index.html`.
- Textos: están en `index.html`. `data-de` y `data-a` dicen cuándo entra y cuándo sale cada uno.
- Datos técnicos: `ponerDato` cuenta los triángulos y las gotas del modelo. Los 158 segmentos, los 4096 píxeles de la etiqueta y el índice de refracción están escritos ahí. El número de gotas también figura en el texto de la etapa 05.
- Despiece del auricular: la tabla `DESPIECE`, en milímetros.

Quedaron en el proyecto, sin uso, los archivos de la versión anterior: `lab.js`, `src/main.js`, `src/nace.js`, `src/nace-frames.js`, `src/table.js`, `src/condensation.js`, `src/headphones.js`, `src/brio.js`, `src/process.js`, `src/drink-scroll.js`, `src/sound-waves.js`, `media/disco/`, `media/jbl-exterior.bin`, `media/jbl-start.webp`, `media/cola-inicio.webp` y los `media/proceso-*.webp`.

## Desarrollo

La versión compilada `recorrido.js` está incluida. Para reconstruirla desde esta carpeta hacé npm install y npm run build. Las dependencias son las mismas versiones de Three.js y esbuild del proyecto principal. Las licencias de Three.js y de las fuentes están en ../assets/Licencias.txt.

La copia distribuida en media/nike_dunk.bin usa un filtro reversible seguido de gzip. Para regenerarla con Node 22.12 o posterior desde esta carpeta ejecutá `node src/pack.mjs "ruta/al/nike_dunk.glb" media/nike_dunk.bin`. El empaquetador comprueba byte por byte que se recupera el original antes de guardar la salida. El filtro requiere el formato de vistas independientes del GLB entregado. Serví el .bin como application/octet-stream, sin asignarle Content-Encoding gzip manualmente.

Las sombras de contacto de la Dunk están en media/contact.bin. Para recalcularlas con el mismo modelo usá `node src/bake-contacts.mjs "ruta/al/nike_dunk.glb" media/contact.bin`. El script y la escena separan los cruces de los cordones con la misma función. El sombreado se calcula una vez en el equipo de desarrollo. El navegador también guarda un mapa de sombras de la luz principal que acompaña el giro. Las estelas se anclan al borde de cada letra de NIKE y se animan con independencia del modelo.

El recorrido usa el GLB completo de los JBL, `media/jbl/jbl_tune720bt.bin`, porque muestra las piezas de adentro. Las texturas y el decodificador están acreditados en media/jbl/LICENSE.txt.

Primero carga la Nike. Los auriculares se preparan cuando el navegador queda libre, y la lata y el agua mientras se miran los auriculares. Si el navegador informa ahorro de datos o una red 2G, cada parte espera a que haga falta.

El ajuste de los terminales de la vincha está en `src/jbl-fit.js`. La luz principal sigue el giro del auricular. Su sombra se calcula de antemano sobre el modelo ajustado y se guarda en `media/jbl-light.bin`. Si cambia la geometría, el encastre o la dirección de esa luz, ejecutá `node src/bake-jbl.mjs media/jbl/jbl_tune720bt.bin media/jbl-light.bin` desde la carpeta `3d` con las dependencias instaladas. El servidor debe entregar este archivo como datos binarios. Si no se puede leer, el auricular sigue usando la oclusión incluida en el GLB.

Para regenerar la lata desde esta carpeta, ejecutá `node src/pack-lata.mjs ruta/lata-web.glb ruta/lata.glb media/lata-web.bin`. El script usa la geometría y las texturas web y extrae del modelo completo las posiciones, los radios y la inclinación de las 33.922 gotas del cuerpo. El empaquetador conserva las 20.905 gotas del cuerpo que pueden mirar a la cámara y descarta caras ocultas de la base, el cuerpo y el rocío de la tapa. Antes de cambiar la trayectoria o habilitar giro libre, revisá las cotas de visibilidad en `pack-lata.mjs` y regenerá el archivo. El shader aproxima cada gota del cuerpo sobre un plano tangente. Las gotas de la tapa conservan su geometría.

Para empaquetar el gajo ejecutá `node src/pack-citrus.mjs ruta/naranja-web.glb ruta/Naranja-sanguina-IFSOFTWARE.png media/naranja-web.bin`. El script conserva la malla y los mapas de cáscara del modelo original. A partir de una textura generada con la herramienta integrada de imágenes prepara el color y el relieve de los dos cortes. Cada cara toma una mitad del mismo atlas. La escena aplica una leve variación al contorno del gajo y a las gotas adheridas. Ambos archivos son GLB con Meshopt y se sirven como datos binarios. Las imágenes de carga y de la colección, `media/cola-inicio.webp` y `media/cola-impacto.webp`, se renderizan con cámara cuadrada, tiempo cero y avance 0 y 0,5 respectivamente. Para la imagen de carga ocultá la malla «Luz de fondo» antes de renderizar. La firma aparece con la escena interactiva.

La luz de la escena se ajusta en `src/drink-studio.js`. La dirección de la luz principal se comparte entre las gotas, el metal, la etiqueta y el gajo. La sombra suave del gajo y su reflejo usan una aproximación de los dos cortes en coordenadas locales. En `src/citrus.js` el contraluz depende del espesor de la pulpa y de si la lata bloquea la luz.

En `src/drink-studio.js`, `filmGrain` aplica grano monocromático al cuadro completo de Coca-Cola después de dibujar las gotas. Reutiliza la textura de detalle de la lata y combina dos escalas de grano. El patrón cambia 24 veces por segundo sin limitar los cuadros por segundo del movimiento 3D. Con movimiento reducido se mantiene fijo.

Para recalcular la oclusión de la tapa, instalá las dependencias de desarrollo y ejecutá `node src/bake-lid.mjs` después de empaquetar la lata. El archivo `media/lata-lid.webp` contiene la oclusión de la tapa y el aro en el canal rojo, la anilla en el verde y el remache en el azul. Es un mapa de datos lineales. El shader proyecta sobre la tapa una sombra móvil a partir de las medidas de la anilla y el reborde. Si falta el mapa, el metal conserva la iluminación del estudio.

Para reconstruir la salpicadura ejecutá `node src/bake-splash.mjs media/splash.bin`. El script extrae una malla cerrada de un campo de densidad. Para cada vértice mide el espesor hasta la primera salida desde la superficie hacia el interior y lo guarda en la cuarta componente en milésimas de unidad. Meshopt comprime los datos e índices. El navegador deforma la malla según el avance de la sección y calcula las trayectorias de las gotas aparte. En `src/water.js` la refracción usa una copia en la GPU del cuadro ya dibujado con los productos, antes de agregar la salpicadura. Las gotas de la etiqueta y la firma usan las coordenadas de impresión de esta lata. Al reemplazar el modelo, revisá el cálculo de `film` en `src/recorrido/agua.js`, `signature` en `src/drink-studio.js` y el mapa de la tapa.

El agua deja de moverse sola con movimiento reducido.

En `src/water.js`, `fromRim` abre la onda desde la base de la lata y desfasa los chorros laterales. El agua transparente refracta la imagen de la lata y el gajo. Las gotas y los pliegues reflejan la luz fría de la izquierda y el contraluz cálido de la derecha.

La salpicadura proyecta destellos sobre el cilindro de la lata. La función `caustics` acumula la luz refractada de una muestra de la malla en una textura de 256 × 256 píxeles. Este paso se omite si el agua todavía no está en escena. La superficie, la espuma y los destellos comparten la deformación `deformWater`. Las gotas en vuelo se resuelven por píxel sobre dos triángulos por gota. Tanto la refracción como las sombras de los objetos dentro del agua son aproximaciones en tiempo real.

Los originales se conservan en las carpetas de origen.
