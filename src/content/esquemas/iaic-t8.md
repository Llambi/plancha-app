---
asignatura: iaic
tema: T8
num: "8"
titulo: "Redes de neuronas"
clave: "Una <b>neurona artificial</b> agrega sus entradas ponderadas por <b>pesos</b> restando un <b>umbral</b> y aplica una <b>función de activación</b>; el <b>perceptrón simple</b> es un clasificador lineal binario (no resuelve <b>XOR</b>) y el <b>perceptrón multicapa</b> aprende funciones no lineales mediante <b>retropropagación</b>."
orden: 8
---

- Fundamentos biológicos
  - Red neuronal: conjunto de neuronas interconectadas; los estímulos producen un proceso de activación
  - <b>Neurona</b>: célula eléctricamente excitable (señales eléctricas y químicas)
    - <b>Soma</b> (cuerpo celular) · <b>dendritas</b> (reciben impulsos) · <b>axón</b> (propaga la salida)
  - Se activa si la <b>suma de potenciales de entrada supera un umbral</b> → <b>potencial de acción</b> enviado indiscriminadamente por el axón
  - Respuesta esencialmente <b>binaria</b> (misma intensidad, se supere por lo que se supere)
  - <b>Sinapsis</b>: conexión axón → dendritas (unas <span class='mono'>7000</span> de media por neurona en el cerebro humano)
  - Propagación normalmente <b>unidireccional</b> (puede haber ciclos); conexiones <b>activadoras o inhibidoras</b>
  - Grupos de neuronas se <b>especializan</b> (forma vertical + horizontal → «T»); especialización congénita o por aprendizaje
- Modelo computacional
  - Ya no se busca emular fielmente el cerebro: modelos más parecidos a <b>modelos estadísticos no lineales</b>
  - Componentes de una neurona artificial
    - <b>Entradas</b> <code>X = {x1,…,xi}</code> (≈ sinapsis): entradas del problema o salidas de otras neuronas
    - <b>Pesos adaptativos</b> <code>W = {w1,…,wi}</code>: uno por entrada; <b>lo que se adapta al aprender</b> <span class='examen' title='Dicho en clase (c14, c15): teoría: la red aprende los pesos; perceptrón lineal frente a MLP'>Cae en examen</span>
    - <b>Umbral</b> <code>θ</code> o <code>U</code>: valor a superar para dispararse (no todos los modelos lo usan)
    - <b>Función de activación</b> y <b>salida</b>
  - Agregación: <code>Σ wn·xn − U = w1·x1 + … + wi·xi − U</code>; restar el umbral <b>normaliza</b> la activación (se activa si &gt; 0)
  - Por defecto la salida es la agregación; activación y salida las elige el diseñador → <b>flexibilidad</b>
  - Funciones habituales
    - <b>Lineal</b>: <code>f(x) = x</code>
    - <b>Umbral</b>: una función u otra según una condición (x ≥ 0 / x &lt; 0)
    - <b>Gaussiana</b>: valores altos para entradas intermedias, bajos para extremas
    - <b>Sigmoidea</b>: <code>f(x) = 1/(1 + e^-x)</code>; entre dos asíntotas horizontales, incremento progresivamente menor
- Redes supervisadas y no supervisadas
  - Esencialmente algoritmos de <b>aprendizaje supervisado</b> (clasificación y regresión): adaptan pesos según el <b>error de la salida</b>
  - No supervisado: <b>mapa autoorganizativo</b> (la topología/posición de la neurona sustituye al valor de salida)
- Perceptrón simple
  - <span class='mono'>1943</span>: primera neurona artificial (<b>McCulloch y Pitts</b>)
  - <span class='mono'>1957</span>: <b>perceptrón simple</b> de <b>Frank Rosenblatt</b>, reconocedor de imágenes (400 fotorreceptores)
  - Una sola neurona = <b>clasificador lineal binario</b> (activa → clase positiva)
    - <code>w1·x1 + … + wi·xi − U = 0</code> define un <b>hiperplano</b> separador
  - Aprendizaje: adaptar W y U para minimizar el error con un <b>factor de aprendizaje α</b>
    - Inicializar W y U (aleatorio o con sesgos) → calcular salida de un ejemplo → si está mal clasificado, <code>wi(t+1) = wi(t) + α·d(s,y)·xi</code> (igual para el umbral)
  - Limitación: no clasifica problemas <b>no linealmente separables</b> → <b>XOR</b> (o exclusivo) no se separa con un hiperplano
- Perceptrón multicapa <span class='nocae' title='Dicho en clase (c14): no caen cálculos de propagar la salida ni de reajustar pesos'>No cae</span>
  - Varias <b>capas</b>; cada neurona se conecta con <b>todas</b> las de la capa siguiente; la primera capa solo propaga entradas (una neurona por entrada)
  - <b>Grafo dirigido acíclico</b>, información siempre <b>hacia delante</b>
  - Salida: normalmente <b>una neurona por clase</b>; gana la de mayor activación
  - <b>Capas ocultas</b>: su topología no se puede fijar a priori → <b>ensayo y error</b>
    - Muy simples: no aproximan la función · muy complejas: <b>sobreentrenamiento</b> prematuro
  - Ventaja: aproxima <b>funciones no lineales</b>, si las funciones de activación son <b>no lineales</b> (normalmente sigmoideas)
  - <b>Retropropagación</b> (<i>backpropagation</i>)
    - Propagar hacia delante, calcular el error y <b>propagarlo hacia atrás</b> para ajustar las capas ocultas
    - Cada neurona recibe una parte del error <b>proporcional a su aporte</b>
    - Optimización por <b>descenso de gradiente</b> → la función de activación debe ser <b>derivable</b>
    - <code>wi(t+1) = wi(t) − α·∂e/∂w</code> (e = error cuadrático medio)
    - Puede caer en <b>mínimos locales</b>; no garantiza convergencia ni que sea eficiente
    - Muy flexible: favorece que partes de la red se <b>especialicen</b> (trazos → caracteres)
