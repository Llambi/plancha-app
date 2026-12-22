---
asignatura: smpc
tema: T10
num: "10"
bloque: "Bloque 2 · Percepción computacional"
titulo: "Segmentación de imágenes"
clave: "La <b>segmentación</b> divide la imagen en regiones que representan objetos, buscando <b>homogeneidad</b> interna o <b>contraste</b> con la frontera; técnicas: <b>crecimiento/contracción de regiones, clustering y detección de bordes</b>, además de la <b>umbralización</b>."
orden: 10
---

- Objetivo del tema
  - Pasar de grandes cantidades de datos de píxeles de bajo nivel a información útil de nivel más alto
  - Detección de bordes, detección de líneas y segmentación; bordes y líneas son pasos importantes en una categoría de métodos de segmentación
- Conceptos básicos
  - <b>Segmentación</b>: encontrar regiones que representan <b>objetos o partes significativas</b> de ellos <span class='examen' title='Dicho en clase (c08): segmentar es separar el objeto del fondo'>Cae en examen</span>
    - Necesaria antes de cualquier procesamiento a nivel superior al del píxel (identificar objetos reales, pseudo objetos o sombras)
  - Dos conceptos básicos (la mayoría de algoritmos los modifican, extienden o combinan)
    - <b>Homogeneidad</b> dentro del objeto <span class='examen' title='Dicho en clase (c11): homogeneidad y contraste, «preguntas de examen seguras»'>Cae en examen</span>
    - <b>Contraste</b> con los objetos de su frontera
    - Medidas: escala de grises, color, textura; tras una segmentación preliminar, propiedades de nivel superior (forma, color)
  - Tres categorías principales
    - <b>Crecimiento y contracción de regiones</b>: dominio basado en fila y columna <span class='mono'>(r, c)</span>
    - <b>Agrupamiento (clustering)</b>: aplicable a cualquier dominio (espacio n-dimensional de color o características, incluso con las coordenadas <span class='mono'>(r, c)</span>)
    - <b>Detección de bordes</b>
  - Crecimiento/contracción de regiones = subconjunto de los métodos de agrupación en regiones conexas, limitado al <b>dominio espacial</b>
  - Los métodos de detección de contorno son extensiones de la detección de bordes
- Umbralización
  - Entrada: imagen en escala de grises o en color · salida (caso más simple): <b>imagen binaria</b> <span class='examen' title='Dicho en clase (c01, c16): la umbralización es «pregunta de examen seguro»'>Cae en examen</span>
    - Negro = fondo, blanco = primer plano (o viceversa)
  - Un único parámetro: el <b>umbral de intensidad</b> <span class='examen ins' title='Insinuado en clase (c11): funciona con contraste suficiente; falla con iluminación no uniforme'>Insinuado</span>
  - En una sola pasada se compara cada píxel con el umbral: mayor → p. ej. blanco; menor → negro
- Detección de contornos
  - Muchos operadores se implementan con <b>máscaras de convolución</b>
  - La mayoría: <b>aproximaciones discretas a operadores diferenciales</b> (miden la tasa de cambio de la función de brillo)
  - <b>Borde</b> = gran cambio de brillo en una distancia espacial pequeña
  - Algunos operadores devuelven la <b>orientación</b> (dirección del borde); otros solo la existencia de una diferencia en cada punto
- Umbralización: elegir el umbral (diapositivas)
  - <b>Histograma</b>: si objeto y fondo tienen grises distintos aparecen dos <b>lóbulos</b>; el umbral va en el <b>valle</b>
    - Con ruido los lóbulos se ensanchan: suavizar antes con un <b>filtro paso bajo</b>
  - <b>Método de Otsu</b>: prueba todos los umbrales y elige el que maximiza la varianza entre clases <span class='mono'>ω₀ · ω₁ · (μ₀ − μ₁)²</span>
  - Umbral fijo funciona si hay lóbulos y valle, el objeto tiene el mismo gris en toda la imagen y el fondo no se solapa con él
  - Umbralización generalizada
    - <b>De banda</b>: binaria; se queda con los grises de una franja
    - <b>Multiumbral</b>: varios umbrales, un nivel de gris por clase (ya no es binaria)
    - <b>Semiumbral</b>: el fondo a 0 y el objeto conserva sus grises originales
  - <b>Adaptativa</b> (variable): umbral distinto en cada punto <span class='mono'>U(x,y)</span> = media local de una ventana − C; para iluminación no uniforme <span class='examen ins' title='Insinuado en clase (c11): alternativa cuando la iluminación no es uniforme'>Insinuado</span>
    - La ventana debe ser mayor que el objeto y menor que la escala a la que cambia la iluminación
  - Límites: decide píxel a píxel (ruido = puntos sueltos), no separa objetos en contacto y entrega una imagen binaria (hay que etiquetar componentes conexas)
- Textura
  - Lo que unifica una región no es un gris sino un patrón repetido; elemento básico: <b>texel</b>
  - Enfoque <b>descendente</b> (texel + regla de colocación, texturas regulares) · <b>ascendente</b> (estadísticos en ventana como la varianza, texturas irregulares)
- Bordes y gradiente
  - Primera derivada: <b>pico</b> en el borde (umbralizar la derivada) · segunda derivada: <b>cruce por cero</b> (no da dirección)
  - Gradiente: <span class='mono'>|G| = √(Gx² + Gy²)</span>, <span class='mono'>θ = atan2(Gy, Gx)</span>; el borde es perpendicular a θ
  - Operadores: <b>Roberts</b> (2×2, diagonales, rápido y muy sensible al ruido) · <b>Prewitt</b> (3×3, pesos 1-1-1) · <b>Sobel</b> (3×3, pesos 1-2-1, el más usado) · <b>laplaciana</b> (segunda derivada, borde doble, máxima sensibilidad al ruido)
  - Derivar amplifica el ruido → suavizar antes de derivar (a cambio, bordes más gruesos)
  - <b>Canny</b>: suavizado gaussiano → gradiente con Sobel → supresión de no máximos (bordes de 1 píxel) → umbralización con <b>histéresis</b> (dos umbrales)
  - De bordes a contornos: enlazar bordes vecinos y cerrar huecos; la transformada de <b>Hough</b> detecta rectas por votación
