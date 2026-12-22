# Estudio 3D de IFSOFTWARE

La portada abre la subpágina desde «Explorar en 3D». Para probarla desde el proyecto, serví la raíz de motion por HTTP y entrá en /3d/. Los navegadores suelen bloquear la lectura del modelo desde file://. Para abrirla con doble clic usá la versión independiente IFSOFTWARE-Estudio-3D.html.

- Nike Dunk usa el GLB provisto por el estudio. El arrastre horizontal gira el calzado y el gesto vertical permite seguir bajando en el teléfono. Al soltar la zapatilla o el control de giro, recupera su pose por el camino más corto. Con movimiento reducido vuelve de inmediato. Los colores Negro, Rojo y Verde se leen de KHR_materials_variants.
- JBL Tune 720BT. El auricular aparece completo y levita suavemente. Elegí Negro o Azul. Recorre tres ángulos una sola vez, con siete segundos en cada posición y tres por giro. Vuelve al ángulo inicial y sigue levitando. Las ondas pasan de ámbar a azul según el color elegido.
- Colección 3D tiene cuadrícula y lista. Calzado, Bebidas y Audio llevan a sus escenas. Perfumería amplía una imagen de la propuesta visual.
- En plena caída usa el avance por la sección para controlar la lata y las trayectorias de la fruta y del agua. Los botones permiten volver a cualquier capítulo.

El navegador comparte un solo contexto WebGL entre escenas. Sin WebGL hay vistas estáticas de los productos. Con movimiento reducido se desactivan los movimientos automáticos y los capítulos se eligen con botones. Los estilos y fuentes compartidos se leen de la raíz del sitio.

## Desarrollo

La versión compilada lab.js está incluida. Para reconstruirla desde esta carpeta hacé npm install y npm run build. Las dependencias son las mismas versiones de Three.js y esbuild del proyecto principal. Las licencias de Three.js y de las fuentes están en ../assets/Licencias.txt.

La copia distribuida en media/nike_dunk.bin usa un filtro reversible seguido de gzip. Para regenerarla con Node 22.12 o posterior desde esta carpeta ejecutá `node src/pack.mjs "ruta/al/nike_dunk.glb" media/nike_dunk.bin`. El empaquetador comprueba byte por byte que se recupera el original antes de guardar la salida. El filtro requiere el formato de vistas independientes del GLB entregado. Serví el .bin como application/octet-stream, sin asignarle Content-Encoding gzip manualmente.

Las sombras de contacto de la Dunk están en media/contact.bin. Para recalcularlas con el mismo modelo usá `node src/bake-contacts.mjs "ruta/al/nike_dunk.glb" media/contact.bin`. El script y la escena separan los cruces de los cordones con la misma función. El sombreado se calcula una vez en el equipo de desarrollo. El navegador también guarda un mapa de sombras de la luz principal que acompaña el giro. Las estelas se anclan al borde de cada letra de NIKE y se animan con independencia del modelo.

Para los JBL se conserva el GLB original en `media/jbl/jbl_tune720bt.bin` como respaldo. Para generar la versión web, ejecutá `node src/pack-jbl.mjs media/jbl/jbl_tune720bt.bin media/jbl-exterior.bin`. El script copia los bloques Meshopt de las piezas visibles y el atlas de oclusión sin alterar sus datos. Usa el mismo filtro de piezas que el cálculo de sombras. Serví el archivo como `application/octet-stream` sin asignarle Content-Encoding gzip manualmente. Las texturas y el decodificador están acreditados en media/jbl/LICENSE.txt.

El visor prepara el modelo, las texturas y las sombras en paralelo tras el primer cuadro de la Nike. Si el navegador informa ahorro de datos o una red 2G, espera a que se vea la sección. El acceso directo a `#audio` prioriza el auricular. Mientras carga se ve `media/jbl-start.webp`, un render cuadrado de la pose inicial negra sin las ondas. Si cambia el encuadre de `productFrame`, actualizá también el tamaño de `.ears .poster` en `lab.css`.

El ajuste de los terminales de la vincha está en `src/jbl-fit.js`. La luz principal sigue el giro del auricular. Su sombra se calcula de antemano sobre el modelo ajustado y se guarda en `media/jbl-light.bin`. Si cambia la geometría, el encastre o la dirección de esa luz, ejecutá `node src/bake-jbl.mjs media/jbl/jbl_tune720bt.bin media/jbl-light.bin` desde la carpeta `3d` con las dependencias instaladas. El servidor debe entregar este archivo como datos binarios. Si no se puede leer, el auricular sigue usando la oclusión incluida en el GLB.

Los originales se conservan en las carpetas de origen. Ámbar es la imagen de perfumería de la propuesta de diseño y aparece solamente dentro de la colección.
