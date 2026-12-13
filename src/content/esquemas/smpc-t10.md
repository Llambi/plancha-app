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
  - <b>Segmentación</b>: encontrar regiones que representan <b>objetos o partes significativas</b> de ellos
    - Necesaria antes de cualquier procesamiento a nivel superior al del píxel (identificar objetos reales, pseudo objetos o sombras)
  - Dos conceptos básicos (la mayoría de algoritmos los modifican, extienden o combinan)
    - <b>Homogeneidad</b> dentro del objeto
    - <b>Contraste</b> con los objetos de su frontera
    - Medidas: escala de grises, color, textura; tras una segmentación preliminar, propiedades de nivel superior (forma, color)
  - Tres categorías principales
    - <b>Crecimiento y contracción de regiones</b>: dominio basado en fila y columna <span class='mono'>(r, c)</span>
    - <b>Agrupamiento (clustering)</b>: aplicable a cualquier dominio (espacio n-dimensional de color o características, incluso con las coordenadas <span class='mono'>(r, c)</span>)
    - <b>Detección de bordes</b>
  - Crecimiento/contracción de regiones = subconjunto de los métodos de agrupación en regiones conexas, limitado al <b>dominio espacial</b>
  - Los métodos de detección de contorno son extensiones de la detección de bordes
- Umbralización
  - Entrada: imagen en escala de grises o en color · salida (caso más simple): <b>imagen binaria</b>
    - Negro = fondo, blanco = primer plano (o viceversa)
  - Un único parámetro: el <b>umbral de intensidad</b>
  - En una sola pasada se compara cada píxel con el umbral: mayor → p. ej. blanco; menor → negro
- Detección de contornos
  - Muchos operadores se implementan con <b>máscaras de convolución</b>
  - La mayoría: <b>aproximaciones discretas a operadores diferenciales</b> (miden la tasa de cambio de la función de brillo)
  - <b>Borde</b> = gran cambio de brillo en una distancia espacial pequeña
  - Algunos operadores devuelven la <b>orientación</b> (dirección del borde); otros solo la existencia de una diferencia en cada punto
