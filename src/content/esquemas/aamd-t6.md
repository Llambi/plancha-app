---
asignatura: aamd
tema: T6
num: "6"
titulo: "Reglas de clasificación"
clave: "Una regla <span class='mono'>Si antecedente Entonces consecuente</span> se evalúa por su <b>confianza</b> y su <b>soporte</b>; los algoritmos de <b>recubrimiento secuencial</b> (como <b>PRISM</b>) aprenden una regla, eliminan los ejemplos cubiertos y repiten hasta cubrir toda la clase."
orden: 6
---

- Reglas de clasificación
  - Objetivo: representar el conocimiento de los datos mediante un conjunto de reglas
  - Forma: <span class='mono'>Si &lt;antecedente&gt; Entonces &lt;consecuente&gt;</span>
    - <b>Antecedente</b> (parte «si», lado izquierdo): condiciones o comprobaciones de valores de atributos
    - <b>Consecuente</b> (lado derecho): valor de la clase predicho si se cumplen todas las condiciones
    - Puede combinar varios antecedentes con «y» y operadores (p. ej. <span class='mono'>edad &lt; 21 y ahorros &lt; 2000</span> → riesgo de crédito alto)
    - Puede incluir <span class='mono'>Sino</span> para otro consecuente
  - <b>Ventaja</b> frente a los árboles: se puede <b>añadir una regla sin afectar al resto</b> (en un árbol habría que rehacerlo)
    - Si el orden de ejecución importa, incorporar nuevas reglas con cuidado (Witten y Frank, 2005)
  - De un árbol a reglas <i>(guía del profesor)</i> <span class='examen' title='Dicho en clase (c08): «esto puede ser una pregunta de examen»: reglas que se derivan de un árbol'>Cae en examen</span>
    - Cada camino de la raíz a una hoja es una regla: condiciones del camino = antecedente · clase de la hoja = consecuente
    - Ojo: respeta el sentido de cada rama (≤ o &gt;) en todo el camino; cambiar una sola desigualdad lleva a otra hoja
  - Se pueden <b>reducir</b>: escribir la regla de la clase «sí» y «en cualquier otro caso, no» <i>(contado en clase)</i>
- Medidas de evaluación de reglas
  - <b>Confianza</b>: probabilidad de que, dado un conjunto de eventos (A), suceda un elemento (B) → probabilidad condicional
  - <b>Soporte</b>: nº de ejemplos que cumplen antecedente y consecuente / nº total de ejemplos
  - Confianza = ejemplos que cumplen antecedente y consecuente / ejemplos que cumplen el antecedente → como divide por un número ≤ total, <b>nunca es menor que el soporte</b> <i>(guía del profesor)</i>
  - Ejemplo «jugar»: Regla 4 <span class='mono'>temperatura=alta ∧ viento=falso → jugar=sí</span>: confianza <b>0,66</b> · soporte <b>0,14</b>
  - Habitualmente se fijan <b>valores mínimos de confianza y soporte</b> para considerar relevantes las reglas aprendidas
- Representación gráfica
  - Plasmar las reglas, generalmente en un <b>árbol</b>: sintetiza reglas complejas en un diagrama
  - Factor determinante para el éxito de un modelo
  - Útil para «vender» o exponer resultados a una audiencia poco especializada
- Algoritmos de recubrimiento secuencial
  - Características
    - Aprenden una regla que cubre algunos ejemplos de una clase C
    - <b>Eliminan los ejemplos cubiertos</b>
    - Repiten hasta cubrir todos los ejemplos de la clase
    - No construyen un árbol ni generan todas las reglas a la vez <i>(guía del profesor)</i>
  - Seleccionan iterativamente una única regla de <b>buena precisión</b>, sin necesidad de que cubra todos los positivos
  - AprenderUnaRegla(Clase, Ejemplos, Atributos)
    - Empieza con antecedente vacío y consecuente = Clase
    - Mientras la regla cubra algún ejemplo negativo y queden atributos: generar restricciones <span class='mono'>A=v</span> con los atributos no usados → elegir <code>mejorRestriccion</code> → añadirla al antecedente → quitar ese atributo
  - <b>Cobertura</b>: nº de ejemplos que cumplen el antecedente / nº total de ejemplos
  - «Secuencial»: cada iteración genera una regla que cubre la partición de ejemplos de la clase que quedó sin cubrir
- Algoritmo <b>PRISM</b> (Cendrowska, 1987)
  - Uno de los algoritmos <b>más simples</b> de recubrimiento secuencial
  - <code>mejorRestriccion</code> basada en la <b>confianza</b> (también llamada <b>precisión</b>): ejemplos que satisfacen antecedente y consecuente / ejemplos que satisfacen solo el antecedente
