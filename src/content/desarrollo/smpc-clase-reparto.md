---
asignatura: "smpc"
id: "smpc-clase-reparto"
titulo: "Bloque 1, JADE: agente gestor de flota de una empresa de reparto (contado en clase)"
kind: "desarrollo"
enunciado: "<p>Una empresa de reparto tiene un agente gestor de flota que, al arrancar, se registra en el DF y después escucha durante todo el día las solicitudes de envío. Su desarrollador usa <code>receive()</code> dentro de un <code>CyclicBehaviour</code> sin comprobar si el mensaje es <code>null</code> y sin llamar a <code>block()</code>.</p><p>1. ¿Qué comportamiento corresponde a cada tarea y en qué se diferencian?</p><p>2. ¿Qué dos fallos provoca ese uso de <code>receive()</code>?</p><p>3. ¿Cómo filtrarías las solicitudes y responderías al emisor?</p>"
fuente: "Caso contado en clase (c15); el enunciado lo resume PlanchaAPP, no es texto de examen"
notaClase: "<p><b>Pistas contadas en clase</b> (no es una respuesta modelo):</p><ul><li>Registrarse en el DF una sola vez: <b>OneShotBehaviour</b>; escuchar todo el día: <b>CyclicBehaviour</b> (nunca termina).</li><li>Fallos: <b>NullPointerException</b> al procesar un mensaje <code>null</code> y <b>espera activa</b> que consume CPU sin necesidad (falta <code>block()</code>).</li><li>Filtrar con <b>MessageTemplate</b> y responder con <code>createReply()</code>.</li></ul><p>(c15)</p>"
orden: 101
---
