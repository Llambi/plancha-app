---
asignatura: iaic
tema: T1
num: "1"
titulo: "Introducción a la Inteligencia Artificial y a la Ingeniería del Conocimiento"
clave: "La <b>IA</b> es «la ciencia y la ingeniería de crear agentes inteligentes» (McCarthy); la <b>Ingeniería del Conocimiento</b> es el conjunto de metodologías para construir <b>sistemas expertos</b> conjugando al experto en IA y al experto en la materia."
orden: 1
---

- Breve historia de la IA
  - IA = área que engloba <b>cualquier expresión de inteligencia por parte de una máquina</b>
  - Término acuñado por <b>John McCarthy</b>: «la ciencia y la ingeniería de crear agentes inteligentes» (primera conferencia, <b>Dartmouth</b>)
  - Parte de la <b>máquina universal de Turing</b> (<span class='mono'>1936</span>): leyendo y escribiendo unos y ceros en una cinta infinita se puede recrear cualquier proceso deductivo definido formalmente
  - La IA existe desde <span class='mono'>1943</span>: modelo matemático de neurona de <b>McCulloch y Pitts</b>
  - Años 50–60: se <b>subestimó</b> la complejidad de crear agentes autónomos racionales; hasta los <b>90</b> no se aplica en un número significativo de tareas
- Hitos de la IA
  - <span class='mono'>1936</span> Turing: máquina universal · el <b>problema de la parada es indecidible</b>
  - <span class='mono'>1943</span> primera definición formal de <b>neurona artificial</b> (McCulloch y Pitts)
  - <span class='mono'>1950</span> <b>Test de Turing</b>: IA apta si un interlocutor humano no distingue si habla con persona o máquina · <b>Shannon</b> describe el ajedrez como problema de <b>búsqueda heurística</b> <span class='nocae' title='Dicho en clase (c01): «no tenéis que saber los años»; solo cultura general'>No cae</span>
  - <span class='mono'>1952</span> <b>Arthur Samuel</b>: primer programa competitivo con humanos a las <b>damas</b>
  - <span class='mono'>1957</span> <b>GPS</b> (General Problem Solver) de <b>Newell y Simon</b>: prueba teoremas y resuelve problemas de restricciones por inferencia lógica
  - <span class='mono'>1963</span> <b>redes semánticas</b> para conocimiento experto · 4 años después <b>Dendral</b> (reglas semánticas, compuestos orgánicos)
  - <span class='mono'>1968</span> algoritmo <b>A*</b>: sigue siendo el algoritmo óptimo de búsqueda más utilizado
  - <span class='mono'>1969</span> robot <b>Shakey</b>: locomoción, percepción y resolución autónoma de problemas
  - <span class='mono'>1986</span> <b>retropropagación</b> para redes de neuronas
  - <span class='mono'>1988</span> Judea Perl: <b>redes de creencia</b> (probabilidades, incertidumbre)
  - <span class='mono'>1997</span> <b>Deep Blue</b> (IBM) vence a Kasparov al ajedrez
  - <span class='mono'>2005</span> vehículos autónomos recorren 131 millas en el reto de <b>DARPA</b>
  - <span class='mono'>2007</span> <b>Schaeffer resuelve las damas</b> (programa imbatible, respuesta óptima)
  - <span class='mono'>2011</span> <b>Watson</b> (preguntas en lenguaje natural) gana en <i>Jeopardy!</i>
- La IA hoy: metas (áreas)
  - Concepción clásica (mismas tareas que humanos) = <b>IA general o IA fuerte</b>; hoy objetivos más precisos y acotados → subáreas
  - <b>Deducción lógica y resolución de problemas</b>: inferencia, razonamiento, incertidumbre
    - Prueba automática de teoremas · verificación de modelos · <b>lógica difusa</b> (deducción con incertidumbre)
  - <b>Representación del conocimiento</b>: objetos, categorías, propiedades, estados, eventos, tiempo, causalidad
    - Conocimiento necesario = <b>conocimiento experto</b>; su representación = <b>ontología</b>
  - <b>Planificación automática</b>: deliberar sobre metas y conseguirlas maximizando la utilidad (incertidumbre, restricciones temporales, eventos exógenos)
  - <b>Aprendizaje</b>: mejorar a partir de la experiencia; inferir conocimiento útil desde datos empíricos (patrones, categorías, predicción)
  - <b>Procesado de lenguaje natural</b>: texto o fonemas · interfaces hombre-máquina, minería de textos
  - <b>Percepción</b>: obtener información <i>sensando</i> el mundo (visión, reconocimiento del habla)
  - <b>Traslación y actuación</b>: navegar (localizarse, mapear) y manipular objetos ≈ robótica
  - <b>Entornos multi-agente</b>: cooperativos o adversariales, negociación y coordinación
    - <b>Inteligencia emergente</b>: comportamiento inteligente surgido de agentes no inteligentes o de inteligencia limitada
  - <b>Creatividad computacional</b>: imágenes, composición automática, narrativa
- Técnicas y enfoques comunes
  - <b>Búsqueda y optimización</b>: elegir entre alternativas (ahí radica la inteligencia); eficiente e intuitivo (planificación como grafo, teoremas como camino de axiomas a conclusión)
  - <b>Lógica</b>: modelar y representar conocimiento; p. ej. <b>satisfacibilidad booleana</b>
  - <b>Métodos estadísticos de aprendizaje</b>: patrones ligados a frecuencias
  - <b>Métodos probabilísticos con incertidumbre</b>: cuando falta información o no se puede sensar bien
  - <b>Algoritmos bioinspirados</b>: redes de neuronas (primer y más significativo caso), algoritmos genéticos, colonias de hormigas
- Aplicaciones: categorías de rendimiento frente a humanos
  - <b>Óptimo</b>: soluciones no superables (damas, Conecta-4)
  - <b>Súper-humano fuerte</b>: mejor que todos los humanos
  - <b>Súper-humano</b>: mejor que la mayoría (ajedrez, caminos en mapas)
  - <b>Sub-humano</b>: peor que los humanos (reconocer caras); útil si la tarea no es crítica (spam) o es masiva (digitalizar bibliotecas)
  - Ejemplos: minería de datos, visión artificial, diagnosis médica con sistemas expertos, rutas logísticas, jugadores automáticos, reconocimiento de voz, predicción de desastres, conducción autónoma
- Ingeniería del Conocimiento
  - Conflicto: el experto en IA no es experto en la materia, y el experto puede no expresar su conocimiento aprovechable
  - <b>IC</b> = conjunto de <b>metodologías</b> para construir un sistema experto conjugando ambos conocimientos
  - <b>Sistema experto</b>: emula la capacidad de decisión de un experto humano
    - <b>Motor de inferencia</b> (reglas condicionales) + <b>base de conocimiento</b>
    - Deseable que sea comprensible: salida + el porqué del razonamiento
  - <b>Adquisición de conocimiento</b>: recopilar información de expertos y formalizarla con reglas y ontologías; a menudo el paso <b>más crítico</b>
  - <b>Ontologías</b>: describen el mundo con objetos, tipos, propiedades y relaciones; lenguajes específicos; a menudo publicadas para la comunidad
