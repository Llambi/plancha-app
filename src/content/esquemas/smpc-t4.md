---
asignatura: smpc
tema: T4
num: "4"
bloque: "Bloque 1 · Sistemas multiagente"
titulo: "Programación básica con JADE"
clave: "Un agente JADE es una clase que extiende <code>jade.core.Agent</code> e inicializa en <code>setup()</code>; se identifica por su <b>AID</b> y se depura con herramientas como <b>RMA, DummyAgent, Sniffer, Introspector y Log Manager</b>."
orden: 4
---

- La consola de gestión y herramientas
  - Aplicaciones MAS complejas: distribuidas, multihilo y dinámicas → JADE ofrece un <b>servicio de notificación de eventos (ENS)</b> y herramientas gráficas, empaquetadas en <span class='mono'>jadeTools.jar</span>
  - Ejemplo <code>HelloWorldAgent</code>: comportamiento cíclico que imprime cada mensaje recibido y responde «Hola»
    - Lanzar en un contenedor: <code>java jade.Boot -container -host tatooine Pepe:HelloWorldAgent</code> (nombre local : clase, separados por dos puntos)
  - <b>RMA</b> (Agente de Monitoreo Remoto): consola gráfica de gestión
    - Clase <code>jade.tools.rma.rma</code>; normalmente con la opción <code>-gui</code>; menú <b>Tools</b> para lanzar otras herramientas
    - Puede haber varios RMAs si tienen nombres distintos · al iniciarse se <b>suscribe al AMS</b> <span class='examen' title='Dicho en clase (c05): el RMA lanzado con -gui se suscribe al AMS'>Cae en examen</span>
    - Panel izquierdo: árbol de contenedores con agentes como hojas (<code>jade.gui.AgentTree</code>); nodos: plataforma, contenedor y agente
    - Menú sobre <b>agente</b>: suspender, reanudar, matar, clonar, salvar, congelar, migrar, enviar mensaje ad hoc
    - Menú sobre <b>contenedor</b>: crear/cargar agente, instalar/eliminar MTP, guardar/cargar contenedor, terminarlo
    - Menú sobre <b>plataforma</b>: ver el perfil (estructura <b>AP</b>) y gestionar MTPs
    - Raíz «Plataformas de Agentes» (plural): controla también plataformas remotas FIPA con control limitado; necesita el <b>AID del AMS</b> remoto (nombre + dirección)
  - <b>DummyAgent</b> (<code>jade.tools.DummyAgent.DummyAgent</code>): envía estímulos (mensajes ACL personalizados) y recibe respuestas para probar otro agente
    - Mensajes guardables/cargables desde archivo · componentes <code>jade.gui.AclGui</code> y <code>jade.gui.AIDGui</code>
  - <b>Sniffer</b> (<code>jade.tools.sniffer.Sniffer</code>): depura/documenta <b>conversaciones entre agentes</b> <span class='examen ins' title='Insinuado en clase (c05): ver en tiempo real los mensajes sin detener el sistema'>Insinuado</span>
    - Se suscribe al AMS · cada flecha = un mensaje, cada color = una conversación
    - Guardar mensaje como texto o serializar una conversación en binario
    - Fichero <span class='mono'>sniffer.inf</span>: agentes a observar + filtro opcional de performativas; comodines <code>*</code> y <code>?</code>
  - <b>Introspector</b>: depura <b>un solo agente</b>: ciclo de vida, colas de mensajes y cola de comportamientos; ejecución paso a paso
    - Un paso = una ejecución del método <code>action()</code> de un <code>Behaviour</code> (no paso a paso del código Java)
  - <b>Log Manager</b>: cambia en tiempo de ejecución los niveles de registro de cada componente (también remotos)
    - Basado en <code>java.util.logging</code>; cada clase tiene su <code>Logger</code> con su nivel y manipuladores
    - Configuración <b>estática</b> (fichero <span class='mono'>logging.properties</span> con <code>-Djava.util.logging.config.file</code>) o <b>dinámica</b> (Log Manager)
- Creación básica de agentes
  - Extender <code>jade.core.Agent</code> e implementar <code>setup()</code>
  - La clase representa un <b>tipo de agente</b>; el agente lo instancia siempre el <b>run-time de JADE</b> y su referencia no se expone
  - No interactúan por llamadas a métodos sino por <b>mensajes asíncronos</b>
  - <code>setup()</code>: inicializaciones (GUI, conexión a BD, registro en páginas amarillas, comportamientos iniciales); el trabajo real va en <b>comportamientos</b>
  - <b>Buena práctica: no definir constructor</b>; en la construcción el agente aún no está enlazado con el run-time
  - Identificadores (AID)
    - Clase <code>jade.core.AID</code>; <code>getAID()</code> obtiene el del agente
    - Contiene <b>nombre único global (GUID)</b> <span class='mono'>&lt;nombre-local&gt;@&lt;nombre-plataforma&gt;</span> (p. ej. <span class='mono'>Pedro@plataforma-1</span>) + direcciones
    - Direcciones solo usadas para comunicarse con agentes de otra plataforma FIPA
    - Métodos: <code>getLocalName()</code>, <code>getName()</code> (GUID), <code>getAllAddresses()</code>
    - Nombre local único en la plataforma (si existe, el run-time impide la creación)
    - <code>new AID(localName, AID.ISLOCALNAME)</code> · <code>new AID(guid, AID.ISGUID)</code>
  - Inicialización / lanzamiento
    - Compilar con las bibliotecas JADE en el classpath · <code>java jade.Boot Pedro:AgenteHolaMundo</code>
    - Sin nombre de plataforma, JADE usa host y puerto del contenedor principal (p. ej. <span class='mono'>Tatooine:1099/JADE</span>); el GUID <b>no es una dirección</b>
    - Opción <code>-name</code> para nombrar la plataforma · <code>-gui</code> para la interfaz gráfica
    - Otras formas: GUI de administración, solicitud al AMS por código o interfaz en proceso
  - Terminación: llamar a <code>doDelete()</code>; antes de terminar se invoca <code>takeDown()</code> (limpieza)
  - Argumentos: <code>getArguments()</code> devuelve <code>Object[]</code>
    - En línea de comandos, entre paréntesis y separados por espacios (solo cadenas): <code>Pedro:AgenteHolaMundo(arg1 arg2 arg3)</code>
    - Desde código se pueden pasar objetos genéricos de tipo <code>Object</code>
