---
asignatura: iaic
tema: T7
num: "7"
titulo: "Aprendizaje no supervisado"
clave: "En el <b>aprendizaje no supervisado</b> los datos <b>no están etiquetados</b> y el algoritmo debe descubrir los grupos (<b>clustering</b>) según una <b>distancia</b>; <b>k-medias</b> (algoritmo de <b>Lloyd</b>) divide el espacio en <b>k regiones de Voronoi</b> y alcanza un <b>óptimo local</b>."
orden: 7
---

- Agrupación (clustering)
  - Datos de entrada <b>no etiquetados</b>; no hay clase a priori: las relaciones las encuentra el algoritmo
  - Ejemplo: clientes que compran DVDs los viernes también compran pañales (familias con niños, dato ausente de la entrada)
  - <b>Minería de datos</b> vs aprendizaje no supervisado
    - Mismos métodos y algoritmos
    - No supervisado: <b>generalizar</b> y clasificar nuevos ejemplos según su grupo
    - Minería de datos: se centra en las <b>relaciones en sí</b> y sus características
  - <b>Cluster</b>: conjunto de entidades <b>a poca distancia</b> unas de otras; ejemplos como puntos en un espacio n-dimensional
  - Todos los ejemplos deben pertenecer a algún grupo (los puntos frontera son ambiguos)
  - Evaluación
    - <b>Agrupación interna</b>: «calidad» de los clusters → alta similitud dentro del grupo y baja entre grupos
    - <b>Agrupación externa</b>: contrastar con datos de grupo conocido (si hay datos etiquetados, suele ser mejor el supervisado) <span class='examen ins' title='Insinuado en clase (c15): dado un problema, elegir supervisado o no y qué algoritmo'>Insinuado</span>
    - La distancia media no basta: depende de la <b>densidad</b>; la valoración es subjetiva
- Distancia y clustering
  - La definición de distancia es <b>parte intrínseca del modelado</b> y condiciona el éxito
  - <b>Distancia euclídea</b> (n-dimensional): <code>d(x,x') = √(Σ_{r=1..n} (x[r] − x'[r])²)</code>
  - No sirve para todos los problemas (clusters alargados) → <b>espacios kernelizados</b> o algoritmos menos sensibles
- Agrupación plana y jerárquica
  - Los grupos suelen pertenecer a una <b>jerarquía</b> (coches ⊂ vehículos)
  - <b>Agrupación jerárquica</b>: grupos pequeños que componen grupos mayores; se añaden ejemplos o se <b>fusionan</b> grupos (lo común: sustituir un grupo por un ejemplo representativo)
  - Cuándo parar: medida de agrupación interna e intuición del experto
  - <b>Dendogramas</b>: estructura arbórea; relación más compleja que el clustering plano, pero no todo es arbóreo (adulto y diabético a la vez)
- Aplicaciones
  - Recomendadores · visión computerizada · análisis de genomas · diagnóstico automatizado · monitorización de poblaciones
- K-medias
  - Popular por su <b>sencillez</b> y fácil implementación
  - Divide el espacio en <b>k regiones</b> definidas por un <b>centroide</b> (cada punto está más cerca de su centroide que de los demás)
    - Regiones = <b>regiones de Voronoi</b>, separadas por <b>hiperplanos equidistantes</b> a dos centroides (perpendiculares al segmento que los une)
    - Centroide = prototipo del cluster, normalmente la <b>media</b> de sus puntos <span class='examen' title='Dicho en clase (c15, c20): interpretar la salida de SimpleKMeans (centroide = vector de medias)'>Cae en examen</span>
  - <b><code>k</code> se elige de antemano</b> y es un parámetro crucial
  - Calcular los centroides óptimos es complejo → métodos <b>heurísticos</b> que alcanzan <b>óptimos locales</b> eficientemente
  - <b>Algoritmo de Lloyd</b>: minimizar <code>Σ_{i=1..k} Σ_{x∈X_i} d(x, μ_i)</code> (suma de distancias de cada punto a su centroide)
    - Funciona bien con clusters en forma de <b>hiperesferas</b>
    - Pasos: elegir k e inicializar k centroides al azar → <b>asignar</b> cada punto al centroide más cercano → <b>actualizar</b> cada centroide a la media → repetir hasta que <b>ningún punto cambie de cluster</b>
    - Garantiza un <b>óptimo local</b> para ese k; <b>sin garantías de óptimo global</b>
  - Inconvenientes
    - <b>Parametrización</b>: elección de k e inicialización esenciales → usar conocimiento a priori o probar varios k y varias ejecuciones por k
    - Bien con clusters <b>esféricos y de diámetro similar</b>; con formas distintas o tamaños diferentes, resultados mediocres (tiende a crear clusters de <b>tamaño equiparable</b>)
