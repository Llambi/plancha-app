---
asignatura: iaic
tema: T3
num: "3"
titulo: "Satisfacibilidad booleana y de restricciones"
clave: "<b>SAT</b> busca una asignación de variables booleanas que satisfaga una fórmula en <b>CNF</b> (primer problema <b>NP-completo</b>); los <b>CSP</b> lo generalizan con dominios finitos y restricciones arbitrarias. Ambos se resuelven con <b>búsqueda en profundidad + heurísticas</b> (DPLL) o <b>búsqueda local estocástica</b>."
orden: 3
---

- Satisfacibilidad booleana (SAT)
  - Hallar una asignación de variables booleanas tal que la fórmula lógica <b>evalúe a cierto</b>
  - Origen: entrada de un circuito de puertas lógicas cuya salida sea 1
  - Interés para la IA
    - <b>Primer problema demostrado NP-completo</b>; reducir en tiempo polinomial un problema a SAT sirve para clasificarlo
    - Problema muy estructurado al que <b>se reducen muchos otros</b>: un solo resolutor resuelve muchos problemas
  - Fórmula en <b>lógica proposicional</b>: solo <code>∧</code>, <code>∨</code>, <code>¬</code> y paréntesis
  - <b>Literal</b>: variable afirmada (<b>positivo</b>, <code>x</code>) o negada (<b>negativo</b>, <code>¬x</code>) · <b>literal puro</b>: solo aparece afirmado o solo negado
  - <b>Forma Normal Conjuntiva (CNF)</b>: conjunción de disyunciones de literales <span class='examen' title='Dicho en clase (c04, c15): «se presenta una fórmula y os pregunta si está en FNC»'>Cae en examen</span>
    - Cada disyunción = <b>cláusula</b> · cláusula de un solo literal = <b>cláusula unitaria</b>
    - Toda fórmula proposicional pasa a CNF, pero puede crecer <b>exponencialmente</b>
    - <code>F = ∧_{i=1..n} ∨_{j=1..k_i} l_ij</code>
  - Asignación = <b>modelo <code>M</code></b>; objetivo: encontrar un M que satisfaga F → al menos un literal de cada cláusula coincide con la asignación <span class='examen' title='Dicho en clase (c04): determinar si una fórmula es satisfacible «también puede caer»'>Cae en examen</span>
  - Ejemplo de modelado: guardias de seguridad (cláusulas «la zona o una adyacente está vigilada»; límite de guardias = toda combinación de 3, 4 o 5 zonas tiene alguna sin vigilar)
- DPLL
  - <b>Davis y Putnam (1960)</b>: eliminar variables por resolución lógica → memoria exponencial en el peor caso
  - Dos años después, con <b>Logemann y Loveman</b>: <b>DPLL</b> = resolver SAT con una <b>búsqueda en profundidad</b>
  - Características de SAT que lo justifican
    - <b>La optimalidad es irrelevante</b>: basta una asignación válida
    - Asignar incrementalmente <b>simplifica F</b>: cláusula con el literal elegido → se elimina (satisfecha); con su negación → se elimina ese literal
    - <b>Profundidad acotada</b> por el número de variables
  - <b>Cláusula vacía</b> tras eliminar literales → la rama se <b>poda</b>
  - <b>Resolución unitaria</b>: si hay cláusulas unitarias, se eligen directamente sus literales
  - Heurísticas: decidir <b>qué variable</b> asignar y <b>qué valor</b> (lo que diferencia unos resolutores de otros)
    - Idea 1: el literal que <b>más simplifique</b> F → <b>DLIS</b> (<i>Dynamic Largest Individual Sum</i>): el que más cláusulas satisfaga
    - Idea 2: satisfacer <b>cláusulas difíciles</b> → <b>Jeroslow-Wang</b>: preferir literales de cláusulas pequeñas
    - Otras mejoras: aprender cláusulas de conflicto, retroceder varios pasos
    - Resolutores actuales: millones de cláusulas y cientos de miles de variables
- Búsqueda Local Estocástica (SLS)
  - Desde un <b>modelo inicial no válido</b> (normalmente aleatorio), cambiar asignaciones hasta hallar solución
  - Diferencias con la búsqueda global: no guarda caminos ni construye árbol; busca en el <b>espacio de soluciones</b> (puede usar tablas de transposición contra ciclos)
  - <b>Vecindario</b>: asignaciones alcanzables con un único cambio
  - Aleatoriedad: probabilidad de <b>escapar de regiones poco prometedoras</b>; permite <b>reiniciar</b> si no progresa
  - <b>GSAT</b>: cambia una variable al azar o la que minimice las cláusulas insatisfechas, alternando con una probabilidad (parámetro)
  - <b>WalkSAT</b>: elige al azar una <b>cláusula insatisfecha</b> y cambia una de sus variables (la que minimice cláusulas insatisfechas, o al azar según probabilidad)
- Problemas de satisfacción de restricciones (CSP) <span class='nocae' title='Dicho en clase (c04): modelar un problema como CSP o SAT no cae'>No cae</span>
  - Generalización de SAT: variables con <b>número finito de valores</b> y restricciones no limitadas a disyunciones
  - Tupla <code>&lt;X, D, C&gt;</code>: variables <code>X</code> · dominios <code>D_i = {v1,…,vm}</code> · restricciones <code>C</code> (cada <code>C_j</code> es una relación sobre <code>S_j ⊆ X</code>)
  - Asignación <b>consistente</b> (no viola restricciones) · <b>completa</b> (todas las variables asignadas) · <b>solución = consistente y completa</b>
  - Ejemplo <b>N-Damas</b>: dos variables por dama (fila, columna) con dominio 1..8; las de fila son redundantes pero facilitan las restricciones
  - Representación de restricciones: enumerar valores legales o forma matemática; el modelo elegido impacta mucho (depende de la experiencia más que de leyes)
  - Restricciones <b>globales</b>: <b>AllDiff</b> (valores todos distintos); separable en restricciones entre pares
  - Ejemplos: <b>coloreado de grafos</b> (teorema de 4 colores; mapas con 3), <b>planificación de horarios</b>, <b>distribución de tareas</b>, <b>sudoku</b>
- Consistencia
  - Asignación no consistente ⇒ descarta solución → se usa para <b>simplificar</b> (preprocesado y durante la búsqueda)
  - <b>Arco consistencia</b>: x e y son arco consistentes respecto a r sii para todo valor de <code>D_x</code> existe uno válido en <code>D_y</code> y viceversa <span class='nocae' title='Dicho en clase (c04): «no incluyo preguntas de arco ni de camino consistencia»'>No cae</span>
    - Ej.: <code>x &gt; y</code>, <code>D_x={1,2,3,4}</code>, <code>D_y={2,3,4,5,6}</code> → <code>D_x={3,4}</code>, <code>D_y={2,3}</code>
    - Dominio vacío ⇒ <b>podar</b> la rama
    - <b>Propagación de restricciones</b>: iterar sobre las restricciones con variables cambiadas hasta que ningún dominio cambie
    - La <b>resolución unitaria</b> de SAT equivale a arco consistencia en cláusulas de dos variables
  - <b>Camino consistencia</b>: reduce el dominio de dos variables respetando sus restricciones con una <b>tercera</b> variable
    - Necesaria p. ej. en coloreado de 3 nodos adyacentes con 2 colores (arco consistencia no poda)
    - Poder de poda <b>estrictamente mayor</b> que arco consistencia, pero <b>más coste computacional</b>
- Algoritmos y heurísticas para CSP
  - Como en SAT: profundidad acotada por nº de variables, <b>sin optimalidad</b>, búsqueda global o local
  - Global: <b>búsqueda en profundidad</b> eligiendo variable (o orden estático) y valor
  - Heurísticas (simplificar y satisfacer las restricciones más duras)
    - <b>Variable más restrictiva</b>: la implicada en más restricciones
    - <b>Valores restantes mínimos</b>: la de dominio actual más pequeño
    - <b>Valor menos restrictivo</b>: el valor que menos reduce los dominios de otras variables
  - Local: asignación <b>completa pero no consistente</b> al azar y cambiar valores según restricciones no satisfechas
