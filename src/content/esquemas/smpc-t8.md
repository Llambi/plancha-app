---
asignatura: smpc
tema: T8
num: "8"
bloque: "Bloque 2 · Percepción computacional"
titulo: "Análisis de imágenes digitales"
clave: "El análisis de imágenes es un proceso <b>iterativo</b> en tres etapas: <b>preprocesamiento</b>, <b>reducción de datos</b> y <b>análisis de características</b>, con un <b>bucle de realimentación</b> de la aplicación."
orden: 8
---

- Análisis de imágenes digitales
  - Factor clave en cualquier problema de imágenes por computadora
  - Primer paso: adquirir una <b>base de datos de imágenes de muestra</b> y examinarlas
  - Manipula los datos para determinar la información necesaria; ayuda a <b>definir los requisitos</b> del sistema
  - Parte de un proceso más amplio y <b>iterativo</b>
- Etapas del proceso de análisis <span class='examen' title='Dicho en clase (c14, c16): adquisición, preprocesamiento, transformación, segmentación, clasificación'>Cae en examen</span>
  - <b>1. Preprocesamiento</b>: eliminar el <b>ruido</b> (información no deseada de la adquisición) y la información irrelevante
    - También: modificar escala de grises o cuantificación espacial (menos bits por píxel o menor tamaño), buscar regiones de interés
  - <b>2. Reducción de datos</b>: en el <b>dominio espacial</b> y/o transformación al <b>dominio de la frecuencia</b>, y extracción de características
  - <b>3. Análisis de características</b>: examinar y evaluar las características extraídas para la aplicación
  - Flujo detallado: preprocesamiento → segmentación (dominio espacial) o transformación matemática (dominio de la frecuencia) → filtrado opcional (reduce más los datos) → extracción de características → análisis
    - <b>Bucle de realimentación de la aplicación</b>: aspecto clave; se itera hasta lograr resultados satisfactorios
- Preprocesado
  - Facilita la reducción de datos y el análisis posteriores
  - Incluye: extraer regiones de interés, operaciones matemáticas básicas, mejora sencilla de características, transformación del espacio de color, reducción de datos (resolución y brillo)
  - Requisitos normalmente obvios y simples (eliminar artefactos o información innecesaria)
  - Ejemplos: eliminar los bordes de fotos tomadas a través de una ventana · pinza robótica: imagen en escala de grises reducida a <b>imagen binaria</b> para discernir el contorno del objeto · transformación del espacio de color en aplicaciones con color
- Operaciones básicas
  - Procesamiento previo a la <b>segmentación y el reconocimiento</b>: mejorar o destacar elementos de la imagen
  - Se explican con la <b>teoría de filtros</b>
    - <b>Filtro</b>: transforma una señal de entrada aplicando una <b>función de transferencia</b> para obtener una señal de salida <span class='examen' title='Dicho en clase (c09): definición de señal y de filtro'>Cae en examen</span>
    - <b>Señal</b>: toda función de una o varias variables independientes (imágenes y sonidos incluidos)
- Filtrado espacial
  - Actúa sobre la imagen en conjunto → efectos globales, pero es más difícil elegir un buen filtro <span class='examen ins' title='Insinuado en clase (c09): los filtros espaciales actúan sobre la imagen en conjunto'>Insinuado</span>
  - Operación más usada: la <b>convolución</b>, definida sobre la matriz como función discreta de dos variables
  - Mecánica: una <b>máscara</b> (kernel) se desliza por la imagen; el nuevo valor del píxel central = Σ vecinos × pesos
  - Cambiar los pesos cambia el efecto: <b>identidad</b> (1 en el centro) · <b>suavizado</b> (promedia vecinos: quita ruido y difumina bordes) · <b>realce</b> (centro fuerte, vecinos negativos) · <b>bordes</b> (derivada direccional)
  - Ruido «sal y pimienta» (píxeles aislados muy claros u oscuros) → filtro de <b>mediana</b>: descarta los extremos sin emborronar los bordes; la <b>media</b> arrastra a los vecinos y emborrona <i>(contado en clase)</i> <span class='examen' title='Dicho en clase (c14, c16): mediana mejor que media para sal y pimienta'>Cae en examen</span>
  - Suavizar y realzar son opuestos: el suavizado borra diferencias entre vecinos; realce y bordes las calculan
  - Elegir filtro es un compromiso: el suavizado también difumina bordes, esquinas y detalles finos
- Operaciones básicas sobre píxeles (diapositivas)
  - <b>Operación puntual</b>: cambia cada píxel usando solo su propio valor (negativo, binarización); el <b>filtro espacial</b> usa el vecindario
  - <b>Negación (NOT)</b>: <span class='mono'>255 − I(r,c)</span> → negativo (útil en algunas imágenes médicas)
  - <b>Conjunción (AND)</b>: conserva solo los píxeles presentes en las dos imágenes (borrar píxeles, máscara)
  - <b>Disyunción (OR)</b>: une los píxeles de cualquiera de las dos imágenes (añadir píxeles)
  - <b>Multiplicación</b>: píxel a píxel; añade textura o enmascara ponderando el brillo
  - <b>Ecualización del histograma</b>: redistribuye los niveles de intensidad por toda la escala → mejor contraste global (no crea información)
  - Imagen como señal de dos variables <span class='mono'>I(r, c)</span>; el sonido, de una variable
