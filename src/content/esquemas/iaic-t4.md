---
asignatura: iaic
tema: T4
num: "4"
titulo: "Planificación automática"
clave: "La <b>planificación automática</b> busca un <b>plan</b> (secuencia de acciones) del estado inicial a las metas de forma <b>independiente de dominio</b>, modelando en <b>PDDL</b>; se resuelve como <b>búsqueda heurística</b> (relajaciones, PDBs) o <b>compilando a SAT</b> con el grafo de planificación."
orden: 4
---

- Planificación automática y PDDL
  - Objetivo: resolver problemas cuya solución es una <b>secuencia de acciones (plan)</b>; se equipara al <b>componente deliberativo de alto nivel</b> de los agentes autónomos
  - <b>Planificación de horarios (scheduling)</b> ≠ <b>planificación automática (planning)</b>
    - Scheduling: CSP, decide «cuándo» o «dónde» usar recursos → <b>NP-completo</b>
    - Planning: también decide <b>«qué»</b> hacer → <b>PSPACE-completo</b>
  - Ejemplos: logística con vehículos, válvulas de gaseoductos, grúas en un puerto, robots, puzles (Rubik), recetas
  - Entrada: descripción del mundo, estado inicial, condiciones de meta y conjunto de acciones
  - Características de los problemas
    - <b>Determinismo</b> · <b>conocimiento completo o incompleto</b> · <b>estados continuos o discretos</b> · <b>temporalidad</b> (duración no unitaria) · <b>paralelismo</b> · <b>función objetivo</b> (métrica) · <b>optimalidad</b>
  - <b>Planificación clásica</b>: conocimiento completo, <b>lógica proposicional</b>, acciones <b>sin duración y deterministas</b>, métrica = minimizar la longitud del plan
    - Tupla <code>P = &lt;S, A, I, G&gt;</code>: proposiciones <code>S</code>, acciones <code>A</code>, estado inicial <code>I ⊆ S</code>, metas <code>G ⊆ S</code>
    - Estado <code>s</code> es meta si <code>G ⊆ s</code>
    - Acción: precondiciones <code>pre(a)</code>, efectos positivos <code>add(a)</code>, efectos negativos <code>del(a)</code>
    - Aplicable en <code>s</code> si <code>pre(a) ⊆ s</code>; el estado resultante <code>s'</code> = <code>s</code> eliminando <code>del(a)</code> y añadiendo <code>add(a)</code> <span class='examen' title='Dicho en clase (c06, c15): leer un problema y decir qué acciones son aplicables y el estado resultante'>Cae en examen</span>
  - Origen: <b>General Problem Solver</b> (años 60); la planificación es su sucesora espiritual por ser <b>independiente de dominio</b> (el usuario solo modela)
    - Fines: comparar planificadores con humanos (IA general) y resolver problemas sin construir un resolutor propio
    - Inconvenientes: <b>escalan pobremente</b> y rara vez son tan eficientes como un resolutor específico
  - Lenguajes: <b>STRIPS</b> (planificador de <b>Shakey</b>) → <b>PDDL</b> (<i>Planning Domain Definition Language</i>)
    - Fichero de <b>dominio</b>: tipos, atributos (predicados) y <b>acciones</b>
    - Fichero de <b>problema</b>: objetos, estado inicial, metas y métrica
    - Sintaxis tipo <b>LISP</b>: <code>:types</code>, <code>:predicates</code> (atributos y relaciones), <code>:action</code> con <code>:parameters</code>, <code>:precondition</code>, <code>:effect</code> (negativos con <code>not</code>), <code>:objects</code>, <code>:init</code>, <code>:goal</code>
    - Mismo dominio para muchos problemas
    - Ejemplos: <b>mundo de los bloques</b> (plan óptimo de 6 acciones) y <b>logística</b> con <b>jerarquía de tipos</b> (como la herencia en POO)
- Planificación como búsqueda heurística
  - Raíz = estado inicial <code>I</code>; sucesores = aplicar las acciones aplicables
  - <b>Avariciosa</b> si no son óptimos, <b>A*</b> si lo son; requieren <b>heurísticas independientes de dominio</b> (relajar el problema)
  - <b>Ignorar efectos negativos</b>: las proposiciones nunca se borran (el camión está en todos los sitios, el dinero no se gasta)
    - Resoluble en <b>tiempo polinomial</b>; más pesado que heurísticas de dominio, pero la información compensa
    - <code>hmax</code>: coste de la meta <b>más cara</b> → <b>admisible</b>
    - <code>hadd(max)</code>: <b>suma</b> de costes de todas las metas → <b>no admisible</b>, buena estimación
    - <code>hFF</code> (<b>plan relajado</b>): retrocede desde las metas por las acciones que añadieron cada proposición por primera vez; no cuenta acciones repetidas → <b>no admisible</b>
  - <b>Bases de datos de patrones (PDBs)</b>: abstracción eliminando proposiciones de <code>S</code> y de las precondiciones
    - Se explora todo el espacio de la abstracción y se consulta la distancia del estado abstracto
    - <b>Admisibles y muy rápidas</b> de evaluar · problemas: <b>preprocesado muy pesado</b> y elegir qué eliminar es crítico y complejo
- Planificación con SAT
  - No se compila directamente (no se conoce el nº de acciones) → asumir un <b>plan paralelo de n pasos (horizonte n)</b>, compilar y comprobar
  - <b>Grafo de planificación</b>: grafo <b>acíclico dirigido</b> con niveles alternos de <b>proposiciones</b> y <b>acciones</b>
    - Nivel 0 = estado inicial; acciones del nivel k aplicables con las proposiciones del k-1; proposiciones del nivel k = las anteriores + las añadidas
    - Acción <b>«no-op»</b>: traslada una proposición al siguiente nivel
  - <b>Exclusividad mutua (mutex)</b> entre acciones del mismo nivel si <span class='examen' title='Dicho en clase (c07, c20): Graphplan y mutex: «detéctame 2 de cada tipo»'>Cae en examen</span>
    - Una borra una <b>precondición</b> de la otra, o
    - Una borra un <b>efecto</b> de la otra, o
    - Una precondición de una es mutex con una precondición de la otra
    - Proposiciones mutex si las añaden acciones mutex (hasta que las añadan dos acciones paralelizables)
    - Acción aplicable solo si ningún par de sus precondiciones es mutex
  - Al justificar un mutex se usa la <b>definición formal</b> (qué efecto niega qué precondición), no el sentido común; no olvidar las <b>acciones de persistencia</b> <i>(contado en clase)</i>
  - Solución válida: sin acciones mutex en un nivel y todas las metas/precondiciones añadidas o ciertas en el nivel 0 (normalmente es más eficiente pasar a SAT)
  - Compilación a SAT: una variable por proposición y acción en cada nivel <span class='nocae' title='Dicho en clase (c07): no hay que codificar un grafo en SAT'>No cae</span>
    - Proposiciones de <code>I</code> ciertas en nivel 0 <code>(p0)</code>; de <code>G</code> ciertas en nivel n <code>(pn)</code>
    - Mutex: <code>¬(p∧q)</code> → <code>(¬p∨¬q)</code> (De Morgan)
    - Acción ⇒ precondiciones ciertas en k-1 <code>(¬a_k ∨ p_{k-1})</code>, efectos positivos ciertos y negativos falsos en k
  - Horizonte: empezar por el <b>n mínimo</b> (metas aparecen sin ser mutex por primera vez) e incrementar en 1 → plan <b>óptimo en número de pasos paralelos</b>
    - Sobreestimar n ⇒ fórmulas demasiado grandes
    - Probar que no hay solución es mucho más duro que encontrarla → los planificadores modernos lanzan <b>varios horizontes en paralelo</b>
