---
asignatura: aamd
tema: T8
num: "8"
titulo: "Métodos bayesianos"
clave: "El <b>teorema de Bayes</b> calcula probabilidades <i>a posteriori</i> a partir de las <i>a priori</i>; <b>Naive Bayes</b> lo usa para clasificar asumiendo <b>independencia condicional</b> de los atributos dada la clase, y las <b>redes bayesianas</b> representan dependencias con un grafo acíclico dirigido."
orden: 8
---

- Conceptos básicos de probabilidad
  - Probabilidad de un suceso: casos favorables / conjunto de posibles resultados (p. ej. par en un dado de 6 caras)
  - <b>Axiomas de Kolmogorov</b> (espacio probabilístico)
    - <span class='mono'>Ω</span>: <b>espacio muestral</b> (todos los posibles resultados o sucesos elementales); <span class='mono'>P(Ω) = 1</span>
    - Para cualquier suceso A: <span class='mono'>0 ≤ P(A) ≤ 1</span>
    - Sucesos <b>mutuamente excluyentes</b>: <span class='mono'>P(A ∪ B) = P(A) + P(B)</span>
    - Probabilidad del conjunto vacío: <span class='mono'>1 − P(Ω) = 0</span>
  - Diagramas de Venn: unión e intersección de sucesos
- Teorema de Bayes
  - Formulado por <b>Thomas Bayes (1702-1761)</b>; forma simple y precisa de trabajar con <b>probabilidades condicionadas</b>
  - <span class='mono'>P(A|B)</span>: «probabilidad de A dado B» (A se calcula a partir de la confirmación de B)
  - Si A y B son <b>independientes</b>: <span class='mono'>P(A|B) = P(A)</span>
  - Ejemplo (empresas por tipo de establecimiento): se usa solo la fila de referencia (quiosqueros) para la condicionada
  - Generalización a <span class='mono'>n</span> eventos <b>mutuamente excluyentes y exhaustivos</b> (con probabilidad ≠ 0)
    - Excluyentes: no pueden ocurrir a la vez · exhaustivos: al menos uno debe ocurrir
    - <span class='mono'>P(A_i)</span>: probabilidades <b><i>a priori</i></b>
    - <span class='mono'>P(B|A_i)</span>: probabilidad de B en la hipótesis <span class='mono'>A_i</span>
    - <span class='mono'>P(A_i|B)</span>: probabilidades <b><i>a posteriori</i></b>
    - <span class='mono'>P(B) = Σ P(B|A_i) · P(A_i)</span>: probabilidad del suceso B (denominador)
  - Test diagnóstico <i>(guía del profesor)</i>
    - <span class='mono'>P(positivo) = P(positivo|enfermo) · P(enfermo) + P(positivo|sano) · P(sano)</span>
    - Ojo: no confundas <span class='mono'>P(positivo|enfermo)</span> con <span class='mono'>P(enfermo|positivo)</span>; si la enfermedad es poco frecuente, muchos positivos son falsos positivos y la probabilidad final puede ser baja aunque el test sea bueno
  - Ejemplo galletas (cadenas A1–A4: 35 %, 20 %, 24 %, 21 %; defectuosas 1 %, 3 %, 2,5 %, 2 %) → <span class='mono'>P(D) = 0,01987</span>
- Clasificador <b>Naive Bayes</b>
  - Clasificadores bayesianos: <b>clasificadores estadísticos</b> que predicen la probabilidad de pertenencia de una instancia a una clase
  - Naive Bayes: el modelo <b>más simple</b>; supone que el valor de un atributo para una clase es <b>independiente</b> de los valores del resto de atributos para dicha clase
  - Usa probabilidades <i>a priori</i> de datos históricos/entrenamiento y predice la <b>clase más probable</b> para datos de clase desconocida
  - Suposición poco realista pero
    - <b>Disminuye los costes computacionales</b> (altos en clasificadores estadísticos)
    - Comportamiento <b>comparable</b> a otros métodos como los árboles de decisión
    - Si la independencia existe realmente → muy preciso
  - Fórmula general: <span class='mono'>P(C_L | F1…Fn)</span> =
    - Producto de las probabilidades de cada evidencia condicionada al nivel de la clase × probabilidad <i>a priori</i> de la clase × factor de escala <span class='mono'>1/Z</span>
  - Aplicaciones: clasificar texto · detección de intrusos en redes · diagnósticos médicos · detección de <i>spam</i>
  - Ejemplo: <span class='mono'>P(Aprueba|Pregunta) = [(4/20)·(20/100)] / (5/100) = 0,8</span>
  - Sin la asunción, el cálculo es <b>computacionalmente costoso</b>: al añadir términos hace falta mucha memoria para todas las combinaciones
  - Por consenso: probabilidad estimada <b>&gt; 0,5</b> → se asigna a la clase estudiada
  - <b>Independencia</b>: A y B independientes ⇒ <span class='mono'>P(A ∩ B) = P(A) · P(B)</span>; si no, son dependientes
  - Asume <b>independencia condicional</b> entre eventos condicionados al mismo valor de la clase → de ahí el adjetivo <i>naïve</i>
  - No supone que las clases sean equiprobables ni que los atributos sigan una normal <i>(guía del profesor)</i>
  - Las probabilidades de clases mutuamente excluyentes se normalizan para que <b>sumen 1</b> (verosimilitud de una clase / suma de verosimilitudes)
- Redes bayesianas
  - Modelos probabilísticos representados mediante <b>grafos dirigidos</b> que muestran las dependencias condicionales
  - Entre los modelos gráficos más populares: estadística bayesiana + independencia condicional entre variables
  - <b>Grafo acíclico dirigido</b>: cada nodo = variable aleatoria con una <b>función de probabilidad condicional</b>
  - Estructura configurada por las relaciones de dependencia e independencia condicional de los datos
  - Ejemplo: Caries es causa directa de Dolor y Huecos · Dolor y Huecos son <b>condicionalmente independientes dada Caries</b> · Tiempo es independiente del resto
