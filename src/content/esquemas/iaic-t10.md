---
asignatura: iaic
tema: T10
num: "10"
titulo: "Sistemas expertos y DSS"
clave: "Un <b>sistema experto</b> imita a un experto humano con una <b>base de conocimiento</b> (reglas if-then) y un <b>motor de inferencia</b> (encadenamiento <b>hacia delante</b> o <b>hacia atrás</b>) capaz de explicar sus conclusiones; un <b>DSS</b> solo <b>ayuda</b> a decidir (decide el humano) sobre datos grandes y cambiantes."
orden: 10
---

- Sistemas expertos (SE)
  - Imitan el comportamiento de un <b>experto humano en un dominio</b> ante entradas y eventos
  - Poseen una gran cantidad de conocimiento del dominio, procedente de uno o varios expertos, normalmente como <b>reglas if-then</b>
  - Historia
    - Primeros SE en los <b>70</b>; gran expansión en los <b>80</b>
    - Padre: <b>Edward Albert Feigenbaum</b> (programación heurística, <b>Stanford</b>)
    - <b>Dendral</b> (desde 1965): considerado el <b>primer sistema experto</b>; identificar moléculas orgánicas desconocidas con espectrómetro de masas; automatizaba la toma de decisiones
      - Programas <b>Heuristic Dendral</b> y <b>Meta Dendral</b>; escrito en <b>LISP</b>
    - <b>Mycin</b> (Stanford, principios de los 70, <b>Edward Shortliffe</b>): identificar bacterias de infecciones graves (bacteriemia, meningitis) y recomendar antibióticos con dosis según el peso
  - Elementos básicos (sistemas basados en el conocimiento)
    - <b>Base de conocimiento</b>: hechos o declaraciones del dominio (clases, subclases, instancias, relaciones; las <b>ontologías</b> son un buen modelo) o reglas; aquí entra el experto
    - <b>Motor de inferencia</b>: evalúa la base de conocimiento y aplica reglas/axiomas para alcanzar un resultado, que <b>retroalimenta</b> la base con nuevos hechos
      - Suele poder <b>explicar por qué</b> llega a una solución (frente a la <b>caja negra</b> de redes neuronales o algoritmos genéticos)
  - <b>Encadenamiento hacia adelante</b>
    - Aplicación repetida del <b>modus ponens</b> (si P implica Q y P es verdadero, Q es verdadero)
    - Parte de los <b>datos</b> y aplica reglas cuyo <b>antecedente (if)</b> es cierto hasta alcanzar el objetivo
    - Ej.: Fritz croa y come moscas → es una rana → es verde
  - <b>Encadenamiento hacia atrás</b>
    - Parte de los <b>objetivos (hipótesis)</b>; en programación lógica, <b>resolución SLD</b>
    - Busca reglas cuyo <b>consecuente (then)</b> coincida con el objetivo; los antecedentes desconocidos se añaden como objetivos
    - Ej.: ¿quién es una rana? → ? croa y ? come moscas → Fritz
  - Técnicas recientes
    - <b>Mantenimiento de la verdad</b>: mantener la consistencia y revocar hechos derivados si cambian sus bases (Sócrates mortal)
    - <b>Razonamiento hipotético</b>: dividir la base en varias vistas o <b>mundos</b> para explorar opciones en paralelo
    - <b>Lógica difusa</b>: asociar probabilidades/incertidumbre a las reglas (no binarias) <span class='nocae' title='Dicho en clase (c15): «no hay nada concreto del tema 10» en el examen'>No cae</span>
  - Ventajas
    - <b>No olvidan</b> ni tienen sesgos emocionales o de costumbre (p. ej. diagnóstico médico)
    - Separación <b>base de conocimiento / motor de inferencia</b>: modificar reglas sin afectar al resto
    - Reglas fáciles de especificar y entender → revisables por expertos más que por técnicos
    - Fáciles de <b>mantener</b> (sin código convencional)
    - Capacidad de <b>explicar</b> cómo se llega a una conclusión
  - Limitaciones
    - Problema más común: la <b>adquisición del conocimiento</b>
    - Eficiencia (alta demanda computacional) en los primeros SE, hoy mayormente resuelta
  - Aplicaciones: <b>Hayes-Roth</b> clasificó los SE en <b>10 categorías</b> según el problema
- Sistemas de soporte a la decisión (DSS)
  - Sistema informático que <b>ayuda</b> a tomar decisiones; la decisión final la toma siempre un <b>humano</b>
  - Útiles con <b>grandes cantidades de datos</b> que <b>cambian</b> (en un SE la base de conocimiento apenas varía)
  - Muy ligados a organizaciones y gestión de procesos; la definición se ha ampliado a sistemas que «pueden» ayudar
  - Historia
    - Dos áreas: estudios de toma de decisiones en <b>Carnegie Mellon</b> (finales de los 50 y principios de los 60) y trabajos tecnológicos de los 60
    - Área independiente a mediados de los 70; auge en los 80
    - <b>EIS</b> (Executive Information System), <b>GDSS</b> (Group DSS) y <b>ODSS</b> (Organizational DSS) evolucionan hacia el DSS
    - Multidisciplinar: IA, ingeniería del conocimiento, interacción hombre-máquina, ingeniería del software, bases de datos
  - Elementos básicos (3)
    - <b>Base de datos / base de conocimiento</b>: no tiene por qué venir solo de un experto; múltiples fuentes estructuradas y no estructuradas
    - <b>Modelo o sistema gestor de modelos</b>: representa los hechos o situaciones relevantes del dominio
    - <b>Interfaz de usuario</b>
  - Ventajas: <b>aceleran</b> la toma de decisiones (análisis automático), adaptables y flexibles, el humano mantiene el control
  - Inconvenientes: <b>coste monetario</b> elevado y <b>excesiva confianza</b> en los resultados (también en los SE)
  - Aplicaciones: <b>CDSS</b> (Clinical DSS: diagnóstico, EHR, farmacia, dosis), negocios y gestión (<b>cuadros de mando</b>), finanzas, agricultura
