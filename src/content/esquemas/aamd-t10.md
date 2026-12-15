---
asignatura: aamd
tema: T10
num: "10"
titulo: "Clustering"
clave: "El <i>clustering</i> crea grupos <b>similares entre sí y diferentes entre grupos</b> usando <b>medidas de similitud</b> (distancias); puede ser <b>jerárquico</b> (aglomerativo/divisivo, dendograma) o <b>probabilista</b> (algoritmo <b>EM</b>), y se evalúa con <b>B-Cubed</b> o métodos implícitos."
orden: 10
---

- Introducción
  - Agrupar individuos o casos según la información de un conjunto de factores
  - Medidas de agrupación basadas generalmente en <b>distancias</b> entre elementos
  - Grupos <b>similares entre sí</b> y <b>diferentes entre los grupos</b>
- Distancias entre elementos (<b>medidas de similitud</b>)
  - <b>Euclídea</b>: de las más conocidas; especialmente buena con <b>variables numéricas</b>
    - <span class='mono'>d(x,y) = √((x_a1 − y_a1)² + … + (x_an − y_an)²)</span>
  - <b>Euclídea ponderada</b>: igual pero con pesos <span class='mono'>w</span> en cada atributo
  - <b>Manhattan</b>: distancia por <b>bloques</b>, como si se atravesaran las calles
  - <b>Chebyshev</b>: la <b>máxima diferencia</b> entre los valores de atributos de dos objetos
- Distancias entre grupos (<b>medidas de conectividad</b>)
  - <b><i>Single linkage</i></b> (enlace sencillo): distancia entre los puntos <b>más cercanos</b>
  - <b><i>Complete linkage</i></b> (enlace completo): distancia <b>mayor</b> entre cualquier punto de uno y otro clúster
  - <b><i>Average linkage</i></b> (enlace promedio): <b>promedio</b> de las distancias entre los puntos de ambos clústeres
  - <b>Enlace de Ward</b> <i>(contado en clase)</i>: une en cada paso los dos grupos que menos aumentan la varianza interna (en el temario solo aparece en el código <code>linkage(X, method='ward')</code>)
- Clustering jerárquico
  - Cuando el problema requiere <b>jerarquías</b> entre clústeres
  - <b>Aglomerativos</b>: cada individuo empieza como un clúster y se agrupa en cada paso con el más cercano
  - <b>Divisivos</b>: todos en un mismo clúster que se va dividiendo, cada vez con el individuo más alejado
  - Ambos finalizan al cumplirse una condición (p. ej. alcanzar un número de clústeres)
  - <b>Dendograma</b>: representación más conocida; en vertical la medida de similitud; se corta según los <span class='mono'>k</span> clústeres pedidos
    - La altura de cada unión es la distancia a la que se fusionan los grupos <i>(guía del profesor)</i>
    - Para <span class='mono'>k</span> grupos: línea horizontal que corte exactamente <span class='mono'>k</span> ramas verticales, por encima de la última unión que se mantiene y por debajo de la siguiente <i>(guía del profesor)</i>
- Métodos probabilistas
  - Agrupan según el comportamiento de los individuos al interaccionar con un sistema
  - Resultados <b>más flexibles</b> que los basados en distancias: dan la <b>probabilidad</b> de pertenecer a cada clúster
  - Problema: conocer los parámetros de las <span class='mono'>k</span> distribuciones de probabilidad y la probabilidad de población de cada clúster
  - Ej.: un atributo y tres clústeres normales → determinar <span class='mono'>μA, σA, μB, σB, μC, σC, pA, pB, pC</span> (mixtura de normales)
- Algoritmo <b>EM</b>
  - <i>Clustering</i> basado en el método probabilista
  - <b><i>Expectation</i></b>: calcula las probabilidades de pertenencia de las instancias a los clústeres según sus parámetros
  - <b><i>Maximization</i></b>: determina los nuevos parámetros que maximizan la verosimilitud esperada (<i>expected likelihood</i>)
  - Útil cuando se sospecha que se puede conocer la distribución de los datos (generalmente <b>normales</b>)
- Método <b>B-Cubed</b> (evaluación)
  - Medida simple de <b>precisión</b>: cuántos objetos de la misma clase pertenecen al mismo clúster
  - <b><i>Recall</i> B-Cubed</b>: también basada en la exactitud; cuántos objetos similares o de la misma categoría pertenecen al mismo clúster
  - Ambas promedian sobre los <span class='mono'>n</span> objetos
- Métodos implícitos (evaluación)
  - Miden lo <b>compactos o uniformes</b> que son los elementos de un clúster respecto a los que no están en él
  - <b>Dispersión</b>: distancia media de los puntos al centro del clúster
  - <b>Separación</b>: respecto al resto de clústeres a los que no pertenece el punto
