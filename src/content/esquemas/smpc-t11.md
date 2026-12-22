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
  - Tipos de características <span class='examen' title='Dicho en clase (c15, c16): indica dos tipos de características para describir un objeto'>Cae en examen</span>
    - <b>Propiedades geométricas</b> de objetos binarios
    - Características de <b>histograma</b>
    - Características <b>espectrales</b>
    - Características de <b>textura</b>
    - Características de <b>color</b>
- Algoritmos de clasificación
  - Toman las características extraídas para <b>clasificar automáticamente</b> los objetos de la imagen <span class='examen' title='Dicho en clase (c16): función de la clasificación de patrones'>Cae en examen</span>
  - Se desarrollan algoritmos de clasificación que usan la información de las características
  - <b>Medidas de distancia o similaridad</b> para comparar objetos y sus <b>vectores de características</b> <span class='examen' title='Dicho en clase (c14, c16): las distancias comparan vectores de características'>Cae en examen</span>
- Vocabulario (diapositivas)
  - <b>Característica</b>: propiedad medible expresada con un número · <b>vector de características</b> <span class='mono'>x = (x₁, …, xₙ)</span> · <b>patrón</b>: los valores medidos de un objeto · <b>espacio de características</b>: cada patrón es un punto
  - <b>Función discriminante</b> <span class='mono'>dₖ(x)</span>: se asigna la clase con mayor valor · <b>frontera de decisión</b>: donde dos funciones empatan
  - El clasificador no ve la imagen, solo el vector; más características no siempre es mejor
- Características geométricas
  - Área, perímetro, centroide <span class='mono'>(Σr/A, Σc/A)</span>, caja envolvente
  - <b>Circularidad</b> <span class='mono'>C = 4π · A / P²</span> (1 para un círculo) · <b>elongación</b> = eje mayor / eje menor
  - Momentos (orientación θ; Hu: siete momentos invariantes a traslación, rotación y escala) · <b>número de Euler</b> = objetos − agujeros
- Características de histograma: media, varianza, <b>energía</b> <span class='mono'>Σ p(g)²</span>, <b>entropía</b> <span class='mono'>−Σ p(g) log₂ p(g)</span>
- Selección de características
  - Buena característica: valores distintos entre clases, parecidos dentro de la clase, no redundante y rápida de calcular
  - <b>Muestra de aprendizaje</b>: entrenamiento (ajustar), validación (comparar opciones) y test (estimar el acierto real, una sola vez)
  - <b>Cociente de Fisher</b> <span class='mono'>F = (μ₁ − μ₂)² / (σ₁² + σ₂²)</span>: mayor F, mejor separa · covarianza/correlación alta = información redundante
- Clasificadores
  - <b>Supervisado</b> (a priori, con clase conocida) frente a <b>no supervisado</b> (k-medias)
  - <b>Euclídeo de mínima distancia</b>: distancia a los centroides; fronteras = <b>hiperplanos</b>
  - <b>Mahalanobis</b>: tiene en cuenta la dispersión de cada clase (fronteras cuádricas)
  - <b>k vecinos</b>: vota la clase de los k más próximos; k = 1 memoriza, k grande suaviza
  - <b>Bayes</b>: usa además las <b>probabilidades a priori</b> de las clases
  - Evaluación con la <b>matriz de confusión</b>
