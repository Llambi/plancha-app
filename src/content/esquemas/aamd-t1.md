---
asignatura: aamd
tema: T1
num: "1"
titulo: "Introducción a los procesos de descubrimiento del conocimiento"
clave: "El <b>KDD</b> es el proceso completo e iterativo para extraer conocimiento útil de los datos; la <b>minería de datos</b> es solo una de sus etapas, la que extrae patrones y los representa mediante un modelo."
orden: 1
---

- Definición de KDD (<i>Knowledge Discovery in Databases</i>)
  - Fayyad, Piatetsky-Shapiro y Smith (1996): «el proceso <b>no trivial</b> de identificación de patrones <b>válidos, novedosos, potencialmente útiles y fundamentalmente entendibles</b> al usuario a partir de los datos»
  - Proceso principalmente automático que combina metodologías con análisis para extraer patrones o reglas
  - Implica tratar <i>a priori</i> los datos, hacer minería de datos (<i>data mining</i>) y analizar los resultados
- Conceptos clave
  - <b>Inteligencia artificial</b>: disciplina amplia (aprendizaje automático, sistemas expertos, robótica, PLN)
    - Objetivo científico: comprender los principios que hacen posible el comportamiento inteligente en sistemas artificiales
    - Poole y Mackwoth (2010): analizar agentes naturales y artificiales · formular y testear hipótesis · diseñar y desarrollar el sistema inteligente empírico
    - <b>Turing</b>, <i>Computing Machinery and Intelligence</i> (<span class='mono'>1950</span>): comportamiento inteligente = rendimiento similar al humano en tareas cognitivas
    - Área que crea agentes computacionales que, con estímulos + conocimiento almacenado, producen acciones que maximizan o minimizan una medida de rendimiento
  - <b>Aprendizaje automático</b>: rama de la IA; construcción de modelos que <b>mejoran el rendimiento en una tarea con la experiencia</b>
  - <b>Minería de datos</b>: proceso que usa técnicas estadísticas y de IA sobre grandes volúmenes de datos para identificar y describir patrones de los que obtener un beneficio
    - Ej.: detección de uso fraudulento de tarjetas de crédito con aprendizaje automático
  - Minería de datos ≠ KDD: el KDD incluye todo el proceso (p. ej. la <b>integración</b> de fuentes, que no se resuelve con minería de datos, y la visualización de resultados)
- Perspectiva histórica
  - Años 60: almacenamiento basado en sistemas de ficheros → hoy SGBD con herramientas de análisis
  - S. XVIII: <b>Thomas Bayes</b> (razonamiento bayesiano) · <b>Pearson</b>: regresión y correlación
    - Clasificadores bayesianos: probabilidad de pertenecer a una clase · regresión: predicción numérica (funciones continuas)
  - <b>McCulloch y Pitts (1943)</b>: primer trabajo reconocido; modelo de redes neuronales artificiales capaz de aprender
  - Años 80: redes neuronales <b>multicapa</b> populares (funciones no lineales, gran precisión, pero <b>poco interpretables</b>)
  - <b>Quinlan</b>: árboles de decisión <span class='mono'>ID3</span> (1986) y <span class='mono'>C4.5</span> (1993) → modelos en forma de reglas/árboles fácilmente interpretables
  - <b>Boser, Guyon y Vapnik (1992)</b>: primer artículo sobre <b>SVM</b> (métodos kernel, problemas no lineales) <span class='nocae' title='Dicho en clase (c11): «lo que yo no cuento en las clases no lo considero en la evaluación» (SVM)'>No cae</span>
  - Internet: combinación de BD con <i>data stream</i>, bases documentales (XML, ontologías…)
  - ~2000: <i>data warehouse</i> y <i>business intelligence</i> (extraen de fuentes heterogéneas, unifican formato, agregan)
  - Finales de los 90: <b>minería de texto</b> (información no estructurada de documentos → índices/etiquetas)
  - Principios del s. XXI: <b>análisis de opiniones</b> (<i>sentiment analysis</i>, Liu 2010): sentimientos positivos/negativos
  - <b>Big data</b>: datos estructurados y no estructurados de gran tamaño, no tratables con herramientas convencionales → formatos variados + paralelizar en múltiples máquinas
- Etapas del proceso KDD <span class='nocae' title='Dicho en clase (c03): «nadie te va a preguntar por el proceso de descubrimiento del conocimiento»'>No cae</span>
  - KDD (Roiger y Geatz, 2003): procedimiento general para extraer conocimiento útil, aprovechable y <b>previamente desconocido</b>; <b>complejo e iterativo</b>
  - «Ingeniería de conocimiento»: construir un sistema inteligente para obtener conocimiento a partir de datos
  - Inicio siempre: <b>identificar el objetivo</b> / definir el problema, con participación de todo el personal implicado (criterios de éxito)
  - Etapa 1 · <b>Integración</b> de los datos: múltiples fuentes → pretratamiento
  - Etapa 2 · <b>Selección</b>: conjunto de datos objetivo (todo o una muestra representativa)
    - Realizada o supervisada por expertos del dominio
    - Excluir campos sin información (p. ej. identificador único de transacción) o sin relación con el problema
  - Etapa 3 · <b>Preprocesamiento/limpieza</b> (<i>data cleaning</i>): calidad de los datos
    - Datos ruidosos, desconocidos (<i>missing</i> y <i>empty</i>), nulos, duplicados, inconsistentes
    - Detección de <i>outliers</i>; riesgo de descartar ejemplos válidos poco frecuentes
    - Suma importancia de la interacción con el usuario o analista
  - Etapa 4 · <b>Transformación/reducción</b>: características útiles, reducción de dimensiones (Timarán et al., 2016)
    - <b>Reducción horizontal</b>: elimina tuplas idénticas (generalizar en jerarquía o discretizar, p. ej. edad → rango)
    - <b>Reducción vertical</b>: elimina atributos insignificantes o redundantes (llaves, columnas dependientes como edad y fecha de nacimiento)
  - Etapa 5 · <b>Minería de datos</b>: técnicas estadísticas o de IA para extraer patrones y representarlos mediante un modelo
    - <b>Predictivos</b>: estiman valores futuros de la variable objetivo (dependiente/clase) a partir de variables independientes/predictivas <span class='examen' title='Dicho en clase (c02): «seas capaz de distinguir entre estos tipos de modelos»'>Cae en examen</span>
      - <b>Clasificación</b> (categorías o variables dicotómicas) vs <b>regresión</b> (variables continuas)
    - Para saber si es clasificación o regresión hay que mirar el <b>target</b>: cualitativo → clasificación; continuo → regresión <i>(contado en clase)</i>
    - <b>Descriptivos</b>: identifican tendencias que resumen los datos, no predicen (reglas de asociación, patrones secuenciales, <i>clustering</i>, correlaciones)
    - <b>Asociativos</b>: relaciones entre atributos; típico en <b>análisis de la cesta de la compra</b>
  - Etapa 6 · <b>Interpretación/evaluación</b>: ¿son útiles e interesantes los patrones? Posible repetir pasos previos; técnicas de visualización
- Técnicas utilizadas
  - <b>Estadísticas</b>
    - Modelar datos y clases: algoritmo <b>EM</b> (esperanza-maximización) → clústeres modelados con distribuciones de probabilidad
    - Exploración inicial: modelar el ruido, detectar <i>outliers</i>
    - Verificación: <b>test de hipótesis</b> (resultado estadísticamente significante, no por casualidad)
  - <b>Aprendizaje automático</b>: modelos descriptivos, predictivos, asociativos o clústeres
    - Descriptivos: <b>árboles de decisión</b> y reglas de clasificación (muy fáciles de comprender)
    - Predictivos: <b>redes neuronales</b> (muy buenas predictoras pero poco interpretables); también árboles
    - Asociativos: algoritmo <b>a priori</b> (reglas asociativas)
    - <i>Clustering</i>: exclusivo (<b>K-means</b>: un objeto en un solo clúster) vs solapado (grados de pertenencia)
