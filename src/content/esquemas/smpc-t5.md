---
asignatura: smpc
tema: T5
num: "5"
bloque: "Bloque 1 · Sistemas multiagente"
titulo: "Programación avanzada con JADE"
clave: "Las tareas de un agente son <b>comportamientos</b> (<code>Behaviour</code>: <code>action()</code> + <code>done()</code>) con <b>planificación cooperativa</b> en un único hilo; tipos básicos <b>one-shot, cíclicos y genéricos</b>, más <code>WakerBehaviour</code> y <code>TickerBehaviour</code>."
orden: 5
---

- Caso de estudio: comercio de libros de segunda mano
  - Funciones avanzadas de JADE: ontologías y codecs de lenguaje, comportamientos complejos a partir de simples, conversaciones con protocolos FIPA
  - Dos tipos de agentes: <b>compradores</b> (comprar a precio aceptable) y <b>vendedores</b> (vender al precio más alto); aparecen y desaparecen dinámicamente
  - Entrega y pago quedan fuera del alcance
- Creación avanzada de agentes
  - Construcción con <b>ANT</b> (Apache): directorios <span class='mono'>src</span> (paquete <span class='mono'>LibrosCom</span> con subpaquetes comprador/vendedor), directorio de clases, <span class='mono'>lib</span>, <span class='mono'>dist</span> + <span class='mono'>build.xml</span>
  - <code>AgenteComprador</code>: en <code>setup()</code> lee los vendedores conocidos de <code>getArguments()</code> (como AID con <code>AID.ISLOCALNAME</code>) y muestra la GUI; en <code>takeDown()</code> la elimina
    - Primera etapa: vendedores conocidos a priori (limitación que se elimina con las páginas amarillas)
  - Interfaz <code>GuiComprador</code>: <code>setAgent()</code>, <code>show()</code>, <code>hide()</code>, <code>notifyUser()</code>; el botón «Comprar» invoca <code>compra()</code> del agente
- Tareas de los agentes: comportamientos
  - Comportamiento = tarea; objeto de una clase que extiende <code>jade.core.behaviours.Behaviour</code>
  - Se añade con <code>addBehaviour()</code> (en <code>setup()</code> o desde otros comportamientos)
  - Dos métodos abstractos
    - <code>action()</code>: operaciones a realizar cuando se ejecuta
    - <code>done()</code>: booleano; indica si ha terminado y debe eliminarse del conjunto de comportamientos <span class='examen' title='Dicho en clase (c15, c16): diferencia entre action() y done()'>Cae en examen</span>
  - Planificación y ejecución
    - Varios comportamientos concurrentes, pero planificación <b>cooperativa</b> (no como hilos Java): <code>action()</code> se ejecuta <b>hasta que retorna</b>
    - El programador decide cuándo se pasa de un comportamiento a otro
    - Ventajas
      - <b>Un solo hilo Java por agente</b> (importante en entornos limitados como móviles)
      - Mejor rendimiento: cambiar de comportamiento es más rápido que cambiar de hilo
      - Sin problemas de <b>sincronización</b> entre comportamientos
      - Sin información de pila al cambiar → «instantánea» del estado: <b>persistencia</b> y <b>movilidad</b>
    - Un <code>action()</code> con bucle infinito (<code>while(true)</code>) impide que se ejecute ningún otro
    - Si se crean hilos Java nuevos, estas ventajas dejan de ser válidas
    - Sin comportamientos disponibles, el hilo del agente <b>duerme</b> (no consume CPU)
  - Tipos primarios
    - <b>One-shot</b> (<code>OneShotBehaviour</code>): <code>action()</code> una sola vez; <code>done()</code> devuelve <code>true</code> <span class='examen' title='Dicho en clase (c14, c16): OneShot, una vez; Cyclic, siempre'>Cae en examen</span>
    - <b>Cíclicos</b> (<code>CyclicBehaviour</code>): nunca se completan; <code>done()</code> devuelve <code>false</code>; se repite hasta que termina el agente
    - <b>Genéricos</b> (<code>Behaviour</code>): disparador de estado (p. ej. variable <code>step</code>); terminan cuando se cumple una condición
    - Se pueden <b>componer</b> comportamientos para tareas complejas
  - Otros métodos
    - <code>onStart()</code> (una vez antes del primer <code>action()</code>) y <code>onEnd()</code> (una vez tras <code>done()</code> = true); implementación vacía por defecto
    - <code>removeBehaviour()</code> (clase Agent) interrumpe un comportamiento → <b>no se invoca <code>onEnd()</code></b> <span class='examen' title='Dicho en clase (c05): removeBehaviour no llama a onEnd'>Cae en examen</span>
    - Variable <code>myAgent</code>: apunta al agente que ejecuta el comportamiento
    - Para ejecutar un Behaviour por segunda vez hay que llamar antes a <code>reset()</code>
  - Operaciones de planificación temporal (<span class='mono'>jade.core.behaviours</span>)
    - <code>WakerBehaviour</code>: ejecuta el método abstracto <code>onWake()</code> tras un tiempo de espera (constructor) y concluye
    - <code>TickerBehaviour</code>: ejecuta <code>onTick()</code> repetidamente cada periodo; nunca termina salvo que se elimine o se llame a <code>stop()</code> <span class='examen' title='Dicho en clase (c14, c16): Ticker para tareas periódicas'>Cae en examen</span>
- Comportamientos del comprador
  - <code>compra()</code> añade un <code>TickerBehaviour</code> <code>GestorCompras</code> (tick cada minuto) que, en cada tick, lanza un <code>Negociador</code> con los vendedores
    - Termina si el libro se compra o vence el plazo
    - Estrategia: precio aceptable que <b>crece linealmente</b> hasta el máximo al acercarse el plazo
    - El <code>Negociador</code> recibe un puntero al <code>GestorCompras</code> para detenerlo si la compra tiene éxito
  - Comportamientos como <b>clases internas</b> del agente (buena práctica: acceso directo a sus recursos)
  - Puede haber varios <code>GestorCompras</code> y <code>Negociador</code> en paralelo
- Comportamientos del vendedor
  - Datos: título, precio inicial, precio mínimo y fecha límite · estrategia de precio <b>linealmente decreciente</b>
  - <code>GestorPrecios</code> (<code>TickerBehaviour</code>) por libro: baja el precio y retira el libro del catálogo al expirar el plazo
  - Catálogo = tabla título → <code>GestorPrecios</code>
  - Dos <code>CyclicBehaviour</code>: <code>PedirOfertas</code> (solicitudes de oferta) y <code>OrdenarCompras</code> (pedidos de compra)
  - El libro se añade al catálogo en <code>onStart()</code> del <code>GestorPrecios</code>, no en <code>ponerALaVenta()</code> (lo ejecuta el hilo de la GUI): acceder a los recursos del agente solo desde su hilo evita problemas de sincronización
