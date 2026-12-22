---
asignatura: aamd
tema: T9
num: "9"
titulo: "Modelos de regresión y de respuesta continua"
clave: "La regresión estima una <b>variable respuesta continua</b>: lineal simple y múltiple por <b>mínimos cuadrados</b> (con residuos homocedásticos, independientes y normales), <b>logística</b> para probabilidades, <b>árboles CART</b> y <b>SVM</b>; se evalúa con el <b>R²</b> o, entre modelos distintos, con el <b>error cuadrático medio</b>."
orden: 9
---

- Introducción
  - Estimar el valor de una <b>variable respuesta continua</b> (dependiente o de interés) a partir de variables <b>independientes</b> o factores
  - Escenario más simple: una <b>recta de regresión</b> que represente bien los datos
- Regresión lineal simple
  - Árboles (aunque C4.5 admite entradas continuas) predicen categorías; con clase y atributos numéricos → <b>regresión lineal</b>
  - <b>Una única variable independiente</b> explica la variable dependiente
  - Primer paso: comprobar si existe relación lineal (intensidad y signo)
  - Modelo: <span class='mono'>Y = β0 + β1·X (modelo) + ε (error)</span>; el error nunca podrá ser explicado por el modelo
  - <b>Mínimos cuadrados</b>: minimizar la suma de los <b>residuos al cuadrado</b> (distancia de cada punto a la recta, al cuadrado para no considerar signos)
    - Residuo = diferencia entre predicción y valor real
    - Coeficientes obtenidos con derivadas parciales igualadas a 0
  - Las variables independientes deben seguir una <b>distribución normal</b>; si no, transformación <b>logarítmica</b> (y luego aplicar la exponencial a las estimaciones)
  - Ejemplo: nº de cervezas vs alcohol en sangre (modelo en R con P_valores)
  - Contrastes de significación
    - Término independiente: estadístico con distribución <b>t de Student</b> (grados de libertad según el tamaño muestral; con más muestra → normal)
    - Pendiente: análogo; su error mejora al <b>aumentar el tamaño muestral</b>
    - Global del modelo: <b>desviación típica residual</b>
  - Hipótesis sobre los <b>residuos</b> (lo que el modelo no explica)
    - <b>Homocedasticidad</b>: variabilidad de los residuos constante sea cual sea la predicción (muy relacionada con la linealidad)
    - <b>Independencia</b>: sin patrón en los residuos
    - <b>Normalidad</b>: distribución normal centrada en 0
- Regresión lineal múltiple
  - <b>Término de interacción</b> β3·x1·x2: el efecto de x1 depende del valor de x2 (∂y/∂x1 = β1 + β3·x2); correlación no implica interacción <i>(contado en clase)</i> <span class='examen' title='Dicho en clase (c12): «si se te pide estimar una interacción»'>Cae en examen</span>
  - Extensión de la simple con <b>varias variables explicativas</b>
  - Mismas premisas, métodos de estimación e hipótesis de los residuos que en la simple
  - Ir quitando las variables con <b>p_values mayores</b> hasta quedarse con las que aportan; luego bondad de ajuste y análisis de residuos
- Regresión logística
  - Relaciona los predictores con la <b>probabilidad</b> de que un suceso ocurra
  - Uso habitual para clasificar: clase si la probabilidad es <b>&gt; 0,5</b>
  - <b>Función logística</b>: probabilidad acotada entre 0 y 1; <span class='mono'>p = 1 / (1 + e^−(b0 + b1·x))</span>
    - Término constante: desplaza la curva lateralmente · término de la variable: modifica la forma
  - Forma <b>Odds-Ratio</b>: <span class='mono'>p / (1 − p) = exp(b0 + b1·x)</span>; aplicando logaritmos naturales queda lineal en <span class='mono'>b0 + b1·x</span>
  - Estimación de parámetros: <b>maximizar la función de verosimilitud</b> (compleja)
  - Datos de ejemplo del UCI Machine Learning Repository
- Árboles de regresión
  - Más conocido: <b>CART</b> (<i>Classification and Regression Trees</i>), <b>Breiman et al. (1984)</b>
  - Basado en <b>particionamiento recursivo</b>; clave = punto de división
  - División binaria en regiones <span class='mono'>R1</span> y <span class='mono'>R2</span> minimizando la <b>suma de cuadrados</b> en cada subconjunto
- Máquinas de soporte vectorial (<b>SVM</b>) <span class='nocae' title='Dicho en clase (c11): no se contó en clase, no se evalúa'>No cae</span>
  - Predicciones <b>sin modelos de probabilidad</b>; desarrolladas por <b>Vapnik en 1965</b>
  - Enfoque geométrico de <b>hiperplanos</b> → problema de optimización con restricciones
  - Objetivo: hiperplano que separe las clases (hay múltiples posibles); distintas estructuras de <i>kernel</i>
  - Hiperplano en dimensión <span class='mono'>p</span> con <b>vector normal</b> unitario (suma de cuadrados = 1)
  - Clasificación: proyección de cada punto <span class='mono'>&gt; 0</span> → una clase · <span class='mono'>&lt; 0</span> → la otra
  - <b><i>Maximum-margin classifier</i></b>: hiperplano que genera mayores diferencias (distancias) entre las clases
- Medidas de bondad de ajuste
  - Regresión: <b>R cuadrado</b> (0 a 1; 1 = explica completamente los datos)
    - <span class='mono'>R² = (TSS − RSS) / TSS = 1 − RSS/TSS</span>; TSS = variabilidad total, RSS = suma de residuos al cuadrado
    - También = cuadrado de la <b>correlación</b> <span class='mono'>r = Corr(X,Y)</span>
  - Regresión logística (aproximaciones al R²)
    - <b>Efron</b>: usa los residuos del modelo, <span class='mono'>1 − Σ(y_i − p_i)² / Σ(y_i − ȳ)²</span>
    - <b>McFadden</b>: ratio de funciones de verosimilitud del modelo final vs el modelo que solo tiene el <i>intercept</i>
    - <b>Conteo</b>: <span class='mono'>R² = Corrects / Total count</span>
  - Comparar modelos diferentes / no paramétricos (árboles, SVM…): <b>error cuadrático medio</b>; elegir el menor
