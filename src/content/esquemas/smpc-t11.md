---
asignatura: smpc
tema: T11
num: "11"
bloque: "Bloque 2 · Percepción computacional"
titulo: "Reconocimiento de formas"
clave: "El <b>análisis de características</b> y la <b>clasificación de patrones</b> (reconocimiento de patrones) son los pasos finales del análisis de imágenes: se extraen características y se clasifican automáticamente los objetos usando <b>medidas de distancia o similaridad</b>."
orden: 11
---

- Análisis de características y clasificación de patrones
  - Suelen ser los <b>pasos finales</b> del proceso de análisis de imágenes
  - <b>Análisis de características</b>: examinar las características extraídas para ver si (y cómo) resuelven el problema
    - Si no lo resuelven, orienta qué otros métodos o características adicionales pueden ser útiles
  - <b>Clasificación de patrones</b> (o <b>reconocimiento de patrones</b>): clasificar objetos en <b>categorías</b>
    - En muchas aplicaciones debe hacerse <b>automáticamente</b> por ordenador
    - Patrón = información de características extraídas asociada a objetos de imagen + clases dependientes de la aplicación
- Extracción de características
  - Objetivo del análisis: extraer información útil mediante la <b>reducción inteligente de datos</b> (segmentación y transformación)
  - Se pasa de los datos de píxeles (nivel más bajo) a <b>representaciones de nivel superior</b>
  - Origen de las características
    - <b>Segmentación</b> → características del objeto
    - <b>Imagen transformada</b> → características basadas en información espectral de frecuencia espacial
  - Tipos de características
    - <b>Propiedades geométricas</b> de objetos binarios
    - Características de <b>histograma</b>
    - Características <b>espectrales</b>
    - Características de <b>textura</b>
    - Características de <b>color</b>
- Algoritmos de clasificación
  - Toman las características extraídas para <b>clasificar automáticamente</b> los objetos de la imagen
  - Se desarrollan algoritmos de clasificación que usan la información de las características
  - <b>Medidas de distancia o similaridad</b> para comparar objetos y sus <b>vectores de características</b>
