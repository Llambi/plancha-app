---
asignatura: aamd
tema: T11
num: "11"
titulo: "Minería de textos y procesamiento de lenguaje natural (NLP)"
clave: "La <b>minería de textos</b> analiza textos escritos (frecuencia y relación de palabras) y el <b>NLP</b> hace que las máquinas realicen tareas a partir del lenguaje humano; ambos requieren crear un <b>corpus</b> (eliminación de ruido, tokenización, normalización) antes del análisis descriptivo o del <b>análisis de sentimientos</b>."
orden: 11
---

- Dos áreas relacionadas (disciplinas académicas diferentes)
  - Objetivo común: modelos computacionales que descubran conocimiento del lenguaje natural (texto o voz)
  - <b>Minería de textos</b>: análisis de textos escritos; importancia de la <b>frecuencia de aparición</b> de palabras y la relación entre conceptos <span class='nocae' title='Dicho en clase (c13): PLN y minería de textos: «eso no va a caer en el examen»'>No cae</span>
    - Surge de la necesidad de analizar la información acumulada en texto (documentos, webs…)
  - <b>NLP</b> (procesamiento de lenguaje natural): que las máquinas realicen tareas que tomen como <i>input</i> el <b>lenguaje humano</b>
    - Ej.: asignar al usuario a un departamento de un <i>call center</i> según su respuesta
- Conceptos básicos
  - Antes: textos analizados por expertos; hoy, ingentes volúmenes → análisis más sofisticados
  - Los textos no son bases de datos estructuradas; fuentes muy diversas (libros, artículos, webs, cuestionarios abiertos)
  - Dificultades (<b>Tan, 1999</b>)
    - <b>Heterogeneidad</b>: muchísimos conceptos y matices; los grupos de palabras alteran el significado
    - <b>Falta de estructura</b>: estructura muy compleja y diversa
    - <b>Multilingüismo</b>: mezcla de idiomas o conceptos de otra lengua
    - <b>Diferencias en función del contexto</b>: entorno, público, registro, ámbito
  - <b>KDT</b> (<i>knowledge discovery in texts</i>) vs KDD (Paralic, 2001)
    - Dominio de la aplicación → el usuario define qué conceptos le interesan
    - Seleccionar datos objetivo → textos obtenidos con herramientas de recuperación de información o manualmente
    - Limpieza/preprocesamiento/transformación → representación intermedia (se eliminan <i>stop words</i> y palabras frecuentes poco relevantes)
    - Modelos e hipótesis → identificación de conceptos en la colección
    - Algoritmos de minería de datos → tareas de minería de datos
    - Interpretación y visualización → interpretación de resultados por un humano
  - <b>Corpus</b>: el conjunto de datos (textos) analizados
  - Representaciones del corpus (Calvo, 2017)
    - <b>Caracteres</b>: letras, números, especiales y espacios; espacio de características poco optimizado pero el <b>más completo</b>
    - <b>Palabras</b>: nivel básico de riqueza semántica; puede llegar a cientos de miles de palabras únicas → se filtran características representativas
    - <b>Conceptos</b>: tienen en cuenta <b>sinonimia y polisemia</b>; posiblemente las mejores representaciones, pero implementación muy compleja y dependiente del dominio
- Creación del corpus
  - Ciclo: <b>eliminación de ruido</b> (<i>noise removal</i>) ↔ <b>tokenización y segmentación</b> ↔ <b>normalización</b>
  - Librerías de Python
    - <b>NLTK</b>: de las más usadas; tokenización, derivación, etiquetado de parte del habla…
    - <b>BeautifulSoup</b>: extraer datos de HTML y XML
    - <b>Inflect</b>: plurales, singulares, ordinales, artículos indefinidos y <b>convertir números en palabras</b>
    - <b>Contractions</b>: expandir contracciones
  - <b>Eliminación de ruido</b>: quitar información sin significado conceptual (encabezados, marcadores, caracteres especiales, unificar formatos) → texto homogéneo
  - <b>Tokenización</b>: obtener cadenas más pequeñas a partir del corpus; también <b>segmentación del texto</b> o <b>análisis léxico</b> (<code>word_tokenize</code>)
  - <b>Normalización</b>: transformaciones para poner el texto en las mismas condiciones (números en palabras, eliminar puntuación…) → datos lo más homogéneos posible
- Análisis descriptivo (ejemplo con <i>tweets</i>, Analytics Vidhya)
  - Visualización del <i>data set</i> sin necesidad de modelo predictivo
  - <b>Cantidad de palabras</b>: resumen de los datos en crudo
  - <b>Número de caracteres</b>: riqueza del texto
  - <b>Longitud media</b> de las palabras: indicador de <b>tecnificación o especialización</b> del texto
  - Número de <b>palabras sin significado</b> (<i>stop words</i>; funciones disponibles por idioma)
  - Número de <b>caracteres especiales</b> y de <b>números</b>
  - <b>Frecuencia de aparición</b> de los conceptos y comparación de cada elemento con el global del corpus
- Análisis de sentimientos
  - Aplicación muy conocida del NLP: identificar el sentimiento, valoración u opinión de un texto
  - Elementos: <b>polaridad</b> (positiva/negativa, o neutra) · <b>sujeto</b> (quien valora) · <b>contexto</b> (entorno de la valoración)
  - Suele abordarse como un <b>problema de clasificación</b> (positivas vs negativas)
  - Ventajas: <b>escalabilidad</b> · <b>análisis en tiempo real</b> · <b>consistencia de criterio</b> (acotando el contexto, conclusiones muy fiables)
  - Métodos habituales: <b>SVM</b>, <b>naive Bayes</b>, regresión lineal o <i>deep learning</i>
