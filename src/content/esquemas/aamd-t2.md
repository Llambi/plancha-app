---
asignatura: aamd
tema: T2
num: "2"
titulo: "Conceptos básicos de aprendizaje automático"
clave: "El aprendizaje <b>supervisado</b> describe un concepto <b>conocido</b> a partir de ejemplos etiquetados (clasificación, regresión); el <b>no supervisado</b> forma un concepto <b>nuevo</b> sin etiquetas (agrupamiento, anomalías)."
orden: 2
---

- Tipos de aprendizaje automático (<i>machine learning</i>)
  - <b>Supervisado</b>: usa ejemplos conocidos (con objetivo o etiqueta) para obtener inferencias <span class='examen ins' title='Insinuado en clase (c03, c04): supervisado = se conoce la variable objetivo'>Insinuado</span>
    - Problemas de <b>regresión</b> y de <b>clasificación</b>
    - Clasificación: identificar la clase de un símbolo, objeto o evento; también los que no son miembros de una clase
  - <b>No supervisado</b>: no dispone de ejemplos con objetivo o etiqueta conocido
    - Problemas de <b>agrupamiento</b>: asignar un grupo a cada individuo de la base de datos
    - Problemas de <b>detección de anomalías</b>: identificar los elementos que son diferentes
  - Los ordenadores aprenden conceptos representados como árboles, reglas o funciones matemáticas
  - Robótica: aprender un procedimiento; los robots aún no superan en rendimiento a las personas
- Aprender un concepto
  - Dado un objeto, identificar correctamente su clase
  - <b>Clasificación</b>: describir los atributos del concepto (p. ej. «animal salvaje»)
  - <b>Generalización</b>: aplicar la clase a todos sus miembros («vive en la jungla»)
  - <b>Discriminación</b>: distinguir los miembros de otra clase («criado en una granja»)
  - Tareas básicas
    - <b>Descripción de conceptos</b>: concepto conocido → <b>aprendizaje supervisado</b>
    - <b>Formación de nuevos conceptos</b>: concepto desconocido → <b>aprendizaje no supervisado</b> (más complicado; p. ej. <i>clustering</i> de pacientes en medicina)
- Características de los buenos modelos (predictivos)
  - Representan la realidad de forma <b>simplificada</b>
  - Usan información conocida para generar predicciones, agrupaciones o descripciones
  - Útiles para contrastar la realidad: pueden <b>evaluarse</b> una vez construidos
  - Pueden <b>recalibrarse</b> fácilmente con nueva información
  - Funcionan razonablemente bien ante <b>realidades desconocidas</b> (objetivo principal)
- Tipos de información de entrada
  - <b>Variables continuas</b>: valor real (edad, peso, longitud…); las más útiles para modelos de ML · se representan p. ej. con <i>boxplot</i>
  - <b>Variables categóricas</b>: número finito de categorías (género, marca, color de cabello) · p. ej. diagrama de sectores
  - <b>Texto</b>: enfoque clásico = <b>frecuencia de aparición</b> de conceptos (palabras o grupos de palabras)
  - <b>Imágenes</b>: redes neuronales muy complejas (<i>deep learning</i>); Python como herramienta más extendida
  - El tipo de variable objetivo define el problema: <b>regresión</b> (variable continua, p. ej. edad) vs <b>clasificación</b> (asignar clase, p. ej. género)
- Aprendizaje supervisado
  - Caracteriza o describe un concepto a partir de instancias; surge en los <b>años ochenta</b> (redes neuronales y árboles de regresión)
  - Inferencias mediante una <b>función</b> que establece correspondencia entre entradas y salida
  - «Caja negra»: vector de entrada <span class='mono'>x</span> (variables independientes) → respuesta <span class='mono'>y</span>; el mecanismo generador se trata como desconocido
  - Objetivo: predecir respuestas futuras con nuevas entradas
  - Dos etapas
    - Generar el modelo a partir de las instancias de entrada (aprender)
    - Aplicar el modelo a un nuevo conjunto de datos para predecir
  - Ejemplo médico: atributos de entrada (síntomas) + atributo de salida o <b>clase</b> («Diagnóstico») → árbol de decisión
  - <b>Datos de entrenamiento</b>: los usados para crear el modelo
  - <b>Datos de prueba</b>: separados del entrenamiento, clase conocida pero no usada para generar el modelo → comprobar que el modelo <b>generaliza</b>
  - Evaluación fácil: aplicar el modelo a datos que no intervinieron en su construcción y evaluar diferencias
  - Dos fases: <b>entrenamiento</b> y <b>aplicación</b> a nuevos datos
  - Estándar actual: <b>validación cruzada</b>
- Aprendizaje no supervisado
  - Caracteriza un concepto <b>desconocido</b>: no hay clases definidas
  - Técnicas de <b>agrupamiento o <i>clustering</i></b>: agrupan instancias según un esquema de similitud
    - Primer paso en la construcción de un modelo; visualizaciones (p. ej. distintos valores de <span class='mono'>K</span>)
    - Ej.: investigación de mercado (segmentar consumidores, posicionar producto)
    - Generalización: generar grupos → analizar propiedades → <b>etiquetar</b> grupos (nuevos conceptos) → clasificar futuras instancias
  - Evaluación <b>no sencilla</b>: no se conoce el número de errores; se usa la separación del algoritmo con <b>métricas de similitud</b> entre miembros, no las etiquetas
