---
asignatura: iaic
tema: T6
num: "6"
titulo: "Aprendizaje supervisado"
clave: "En el <b>aprendizaje supervisado</b> se aprende, a partir de ejemplos entrada-salida, una función que generalice a entradas nuevas: salida discreta = <b>clasificación</b> (p. ej. árboles de decisión con <b>ID3</b> y entropía) y salida continua = <b>regresión</b> (p. ej. regresión lineal por <b>mínimos cuadrados</b>), vigilando siempre el <b>sobreajuste</b>."
orden: 6
---

- Introducción al aprendizaje automático
  - Disciplina que construye algoritmos que <b>aprenden automáticamente a partir de un conjunto de datos</b>; parte de la IA y de la estadística
  - Se basa en <b>modelos generales</b> (no algoritmos específicos): crear un modelo de los datos que vincule salida y objeto del aprendizaje
  - Tres ramas (división no estricta)
    - <b>Supervisado</b>: ejemplos con entrada y su salida; encontrar una función que mapee nuevas entradas a su salida esperada <span class='examen' title='Dicho en clase (c10, c20): distinguir supervisado y no supervisado'>Cae en examen</span>
    - <b>No supervisado</b>: solo entradas; encontrar la estructura o relación de los datos (p. ej. niños vs adultos por altura y peso)
    - <b>Por refuerzo</b>: realizar tareas experimentando/observando el entorno (<i>feedback</i>); acciones y recompensas, buscar en cada estado la acción que maximiza la recompensa
- Aprendizaje supervisado
  - Proceso de modelado
    - Modelar datos como entrada y salida
    - Recolectar ejemplos de entrenamiento <b>representativos</b> y con poco <b>ruido</b>
    - Elegir el algoritmo (<b>ninguno domina a los demás</b>)
    - Parametrizar (ensayo y error o <b>meta-aprendizaje</b>)
    - Evaluar con datos distintos de los de entrenamiento: <b>conjunto de test o de validación</b>
  - Atributos: muy generales → difícil aprender; muy particulares → muchos atributos, peor eficiencia y precisión → <b>preselección de atributos</b>
  - <b>Sobreajuste</b>: la función se ajusta solo al conjunto de entrenamiento y no generaliza
    - Ocurre al iterar demasiado minimizando el error
    - Monitorizar error de entrenamiento y de test: cuando el de validación <b>empieza a subir</b> mientras el de entrenamiento baja → <b>detener</b> (en el ejemplo, iteración 10)
  - <b>Legibilidad</b>: reglas («si presión sistólica &gt; 13 y pulso &lt; 50 → infarto») más útiles para un médico que una combinación numérica
  - Salida <b>discreta = clasificación</b> (¿lloverá?) · salida <b>continua = regresión</b> (temperatura máxima)
- Clasificación
  - Salida en un rango finito; cada valor posible = <b>clase</b>; caso más sencillo: <b>binario</b>
  - Entradas discretas o continuas (algunos algoritmos requieren <b>normalización</b>)
  - Ejemplo: clientes de un banco buenos/malos (vivienda, hijos, tarjeta, contrato)
- Árboles de decisión
  - Hojas = clases · nodos internos = atributos · cada hijo = un valor · camino = <b>conjunción</b> de valores
  - Clasificar: descender siguiendo los valores hasta una hoja
  - Clave: elegir en cada paso el <b>atributo más representativo</b>; árbol más sencillo ⇒ menos sobreajuste
  - <b>ID3</b> (primer algoritmo)
    - Seleccionar el atributo que maximice la separación → crear nodo con una rama por valor → propagar los ejemplos → si todos son de la misma clase, hoja; si no, continuar sin ese atributo
    - Maximizar separación = <b>minimizar la entropía</b> tras discriminar
  - <b>Entropía</b>: <code>H = −Σ_{x∈X} p(x)·log2(p(x))</code> (X clases, p(x) proporción de la clase x) <span class='nocae' title='Dicho en clase (c10): no hay cálculos de entropía; solo el concepto'>No cae</span>
    - Todos de la misma clase → <b>0 (mínima)</b> · equitativamente distribuidos → <b>1 (máxima)</b>
  - <b>Ganancia de información</b>: <code>IG(a) = H − Σ_{t∈T} p(t)·H(t)</code> (T subconjuntos al discriminar por a)
    - Se elige el atributo de <b>mayor IG</b> = mínimo sumatorio de entropías ponderadas
    - Ejemplo: H(vivienda)=0,66, H(hijos)=0,79, H(tarjeta)=0,81, <b>H(contrato)=0,54</b> → se elige Contrato
  - ID3 es <b>heurístico</b>: no garantiza árbol mínimo (ni nodos ni profundidad)
    - Entropía: buena de media, fácil y rápida, <b>robusta al ruido</b> (estadística)
  - Desventajas
    - Atributos <b>continuos</b> hay que <b>discretizarlos</b>; discretos con muchos valores, agruparlos
    - Cada iteración da un árbol más específico → <b>podar</b> comparando error de entrenamiento y validación
    - Limitados para funciones complejas (crecen prohibitivamente)
- Regresión
  - Salida <b>continua</b> (p. ej. nivel de un embalse): se devuelve un valor numérico
  - <b>Regresión lineal</b>: primer método estadístico de regresión estudiado seriamente; función lineal lo más cercana a la real
    - <code>y = β1·x1 + β2·x2 + … + βi·xi + ε</code> (ε = término de error o ruido)
    - El aprendizaje = <b>métodos de estimación</b> de β y ε
  - <b>Mínimos cuadrados</b>: minimizar la suma del error cuadrático sobre el entrenamiento
    - <code>½ Σ_{x∈S} (f(x) − f'(x))²</code> (f valor conocido, f' valor estimado)
    - Es una búsqueda en el espacio de parámetros; lo más frecuente: <b>descenso de gradiente</b>
  - Descenso de gradiente (simplificado)
    - Inicializar parámetros con valores aleatorios pequeños y diferenciales <code>Δβi</code> a 0
    - Con una <b>ratio de aprendizaje <code>η</code></b>, acumular en Δβi el error de cada ejemplo por <code>xi</code>
    - Actualizar <code>βi = βi + Δβi</code>
    - Converge cuando los pesos varían menos que una cantidad; se puede parar antes para evitar sobreajuste
- Validación de resultados <span class='examen' title='Dicho en clase (c11, c20): matriz de confusión de 2 y 3 clases con TPR, FPR y precisión'>Cae en examen</span>
  - Métodos para asegurar que los modelos sirven para clasificar/predecir instancias futuras (lectura complementaria: Gironés et al., 2017)
  - Interpretar la salida de un <b>árbol de Weka</b> (J48 = C4.5, que admite atributos numéricos y poda) <i>(contado en clase)</i>
  - Validación: <b>hold-out</b> (entrenamiento/test) y <b>validación cruzada k-fold</b>; el coste de cada tipo de error depende del problema <i>(contado en clase)</i>
  - <b>Matriz de confusión</b>: fila = clase real, columna = clase predicha; <b>TPR</b> = VP / (VP + FN), <b>FPR</b> = FP / (FP + VN), <b>precisión</b> = VP / (VP + FP); con 3 clases se calculan por clase <i>(contado en clase)</i>
