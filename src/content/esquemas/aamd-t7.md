---
asignatura: aamd
tema: T7
num: "7"
titulo: "Redes neuronales"
clave: "Las redes neuronales son <b>aproximadores universales</b>: cada neurona suma sus entradas ponderadas por <b>pesos</b> más un <b>bias</b> y aplica una <b>función de activación</b>; los pesos se aprenden con <b>backpropagation</b> (descenso del gradiente en fases forward/backward)."
orden: 7
---

- Introducción
  - Metodología de modelización predictiva muy extendida y con muy buenos resultados; gran complejidad matemática
  - Inspiradas en las <b>neuronas biológicas</b> (ej.: estimar el precio de una casa a partir de varias variables agrupadas en conceptos)
  - También conocidas como <i>deep learning</i>; área muy compleja y en constante evolución
- Conceptos básicos
  - <b>Aproximadores universales</b>: pueden representar cualquier función matemática
  - Objetivo principal del algoritmo: encontrar los <b>pesos</b> adecuados que calibran los <i>inputs</i>
  - Cada neurona suma las señales de entrada ponderadas y aplica una <b>función de activación</b> <span class='mono'>f()</span> (esquema de Brett, 2013)
  - Analogía biológica: <b>dendritas</b> = <i>inputs</i> · <b>axón</b> = <i>output</i>; las similitudes acaban pronto
  - Neurona o <b>perceptrón simple</b>
    - <i>Inputs</i> (<span class='mono'>a1, a2, a3…</span>)
    - <b>Pesos</b> <span class='mono'>w</span> (<i>weights</i>)
    - <b><i>Bias</i></b> <span class='mono'>b</span>: constante independiente de los <i>inputs</i> que ayuda a las predicciones
    - <b>Función de activación</b>: se aplica a la suma de cada <i>input</i> por su peso más el <i>bias</i>; define cómo se propaga la información
  - Función <b>sigmoid</b> (la usada principalmente en el curso, por su <b>diferenciabilidad</b>)
    - Transforma <i>inputs</i> lineales en <i>outputs</i> <b>no lineales</b>
    - Su diferenciabilidad permite estimar los pesos muy rápido
    - <i>Output</i> acotado en <span class='mono'>[0,1]</span> → interpretable como <b>probabilidad</b>
- Redes de neuronas simples
  - Una sola neurona representa una <b>función lineal</b>: útil pero limitada al crecer la complejidad
  - Elementos: <b>topología</b> (nº de neuronas y conexiones, arquitectura) · <b>función de activación</b> · algoritmo mediante el cual se calculan los pesos
  - Capas: <b>entrada</b> (<i>input layer</i>) · <b>ocultas</b> (<i>hidden layers</i>; ampliar la red suele ser añadir capas ocultas) · <b>salida</b> (<i>output layer</i>)
  - Más estructura <b>no garantiza</b> más precisión → probar distintas topologías
  - <b><i>Fully connected networks</i></b>: todas las neuronas de una capa conectadas con todas las de la capa anterior
- Algoritmo de <i>backpropagation</i> (propagación inversa del gradiente)
  - Forma más habitual de calcular los pesos en redes no excesivamente complejas
  - Itera en ciclos llamados <b><i>epochs</i></b>, con dos fases
    - <b><i>Forward</i></b>: activación secuencial desde la capa de entrada hacia la de salida
    - <b><i>Backward</i></b>: se compara la salida con el valor real y el error se propaga hacia atrás modificando los pesos
  - Basado en el <b>descenso del gradiente</b> (<i>gradient descend</i>): pesos en la dirección de mayor reducción del error, usando la derivada de la activación; proceso <b>local</b>
  - <b><i>Learning rate</i></b>: cuanto mayor, más rápido desciende por los gradientes
  - Ojo: el algoritmo ajusta <b>pesos</b>; no cambia el número de capas ni poda neuronas <i>(guía del profesor)</i>
  - Esquema general
    - Calcular la salida de la red para una entrada de prueba <span class='mono'>x</span> y compararla con la salida correcta <span class='mono'>t</span> (error)
    - Derivadas parciales del error respecto a los pesos <span class='mono'>W(2)</span> (última oculta → salida) y luego <span class='mono'>W(1)</span> (entrada → oculta)
    - Ajustar los pesos y repetir para cada par entrada-salida
  - Arquitectura habitual de <b>tres o cuatro capas</b>, neuronas de capas adyacentes conectadas
  - Regla de aprendizaje en redes multicapa: <b>gradiente del error</b> = derivada de la función de activación × error en la salida de la neurona
    - Capa oculta: el gradiente tiene en cuenta la influencia de cada salida sobre todas las neuronas de la capa siguiente (pesos <span class='mono'>w_jk</span>)
  - Fases (red de tres capas)
    - Pesos iniciales <b>aleatorios pequeños</b>; calcular salidas para cada entrada
    - Ajustar pesos por retropropagación hasta <b>convergencia</b> (errores pequeños) o criterio de parada (p. ej. máximo de iteraciones)
  - Resumen: <i>forward pass</i> (guardar valores intermedios) → <i>backward pass</i> (función de coste <b>diferenciable</b> a minimizar) → <b><i>stochastic gradient descend</i></b>
- Redes neuronales recurrentes (<b>RNN</b>)
  - Tratan problemas sobre <b>secuencias</b>; muy usadas en procesamiento del lenguaje natural
  - <b>Red de Hopfield</b>: red <b>autoasociativa</b> que almacena informaciones durante el aprendizaje como una memoria
  - Mantienen un estado interno o <b><i>hidden state</i></b> (memoria); cada paso depende del nuevo <i>input</i> <span class='mono'>x</span> y del estado anterior <span class='mono'>h</span>; cada avance = un <b><i>time step</i></b>
  - No todos los problemas son temporales, pero las series temporales (p. ej. vídeo) son grandes candidatas
  - No se limitan a series temporales numéricas: se usan mucho en lenguaje natural <i>(guía del profesor)</i>
  - Formulación: <span class='mono'>h_t = f_w(h_t−1, x_t)</span>
    - <span class='mono'>h_t</span>: <i>hidden state</i> en <span class='mono'>t</span> · <span class='mono'>f_w</span>: transformación no lineal con matriz de pesos <span class='mono'>w</span> · <span class='mono'>x_t</span>: <i>input</i> en <span class='mono'>t</span>
