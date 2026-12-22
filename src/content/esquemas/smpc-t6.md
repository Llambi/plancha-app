---
asignatura: smpc
tema: T6
num: "6"
bloque: "Bloque 1 · Sistemas multiagente"
titulo: "Programación avanzada con JADE II"
clave: "Los agentes JADE se comunican por <b>paso de mensajes asíncrono</b> (<code>ACLMessage</code>, <code>send()</code>, <code>receive()</code> + <code>block()</code>, <code>MessageTemplate</code>) y se descubren mediante el <b>DF</b> (páginas amarillas) con <code>DFService</code>."
orden: 6
---

- Sociabilidad: los agentes descubren dinámicamente a otros agentes y se comunican con ellos (búsqueda de servicios ≈ páginas amarillas)
- Comunicación entre agentes
  - Característica más fundamental de JADE; según especificaciones FIPA
  - Paradigma de <b>paso de mensajes asíncrono</b>: cada agente tiene un <b>buzón</b> (cola de mensajes) donde el runtime coloca los mensajes
    - El receptor es notificado; cuándo (o si) procesa el mensaje lo decide el programador
  - Campos del mensaje (formato FIPA-ACL)
    - Remitente · lista de receptores
    - <b>Acto comunicativo / performativa</b>: <code>REQUEST</code> (que el receptor haga una acción), <code>INFORM</code> (que tenga en cuenta un hecho), <code>PROPOSE</code> o <code>CFP</code> (entrar en negociación)
    - Contenido · <b>lenguaje de contenido</b> (sintaxis) · <b>ontología</b> (vocabulario, mismo significado en emisor y receptor)
    - Control de conversaciones y tiempos: <code>conversation-id</code>, <code>reply-with</code>, <code>in-reply-to</code>, <code>reply-by</code>
  - Clase <code>jade.lang.acl.ACLMessage</code>: métodos get/set; performativas FIPA como <b>constantes</b> de la clase
  - Envío: rellenar un <code>ACLMessage</code> y llamar a <code>send()</code> de <code>Agent</code> (p. ej. <code>addReceiver()</code>, <code>setLanguage()</code>, <code>setOntology()</code>, <code>setContent()</code>)
  - Performativas del caso de libros
    - <code>CFP</code>: comprador pide oferta (contenido = título)
    - <code>PROPOSE</code>: oferta del vendedor (contenido = precio)
    - <code>ACCEPT_PROPOSAL</code>: aceptación = orden de compra
    - <code>REFUSE</code>: el libro no está en el catálogo
  - Recepción: <code>receive()</code> devuelve el primer mensaje de la cola (y lo retira) o <code>null</code> si está vacía; <b>retorna de inmediato</b> <span class='examen' title='Dicho en clase (c14, c16): receive() no bloquea y devuelve null si el buzón está vacío'>Cae en examen</span>
  - Bloqueo de un comportamiento que espera mensajes
    - Comportamientos cíclicos (<code>PedirOfertas</code>, <code>OrdenarCompras</code>) que comprueban la cola en cada <code>action()</code> → bucle continuo intensivo en CPU
    - <code>block()</code> de <code>Behaviour</code>: <b>no es una llamada bloqueante</b>; marca el comportamiento como bloqueado para que no se planifique
    - Al llegar un mensaje nuevo, <b>todos</b> los comportamientos bloqueados vuelven a estar disponibles
    - Patrón recomendado: <code>msg = myAgent.receive(); if (msg != null) {…} else { block(); }</code> <span class='examen' title='Dicho en clase (c06, c16): receive() + block(); «trampa de examen» con blockingReceive'>Cae en examen</span>
      - Errores típicos: no comprobar <code>null</code> → <b>NullPointerException</b>; no llamar a <code>block()</code> → <b>espera activa</b> que dispara la CPU <i>(contado en clase)</i>
  - <code>createReply()</code>: crea la respuesta fijando receptores y campos de control de conversación <span class='examen ins' title='Insinuado en clase (c15, c16): responder al emisor conservando los parámetros'>Insinuado</span>
  - Selección de mensajes: plantillas <code>jade.lang.acl.MessageTemplate</code> en <code>receive(mt)</code> <span class='examen' title='Dicho en clase (c06, c14, c16): filtrar con MessageTemplate y MatchPerformative'>Cae en examen</span>
    - Devuelve el primer mensaje que encaja e ignora los demás · métodos factoría (p. ej. <code>MatchPerformative()</code>, <code>MatchConversationId()</code>, <code>MatchInReplyTo()</code>, <code>and()</code>)
  - Conversaciones complejas: secuencia de mensajes entre dos o más agentes con relaciones temporales y causales bien definidas
    - <code>Negociador</code> (comportamiento genérico por pasos): envía <code>CFP</code> a todos → recoge <code>PROPOSE</code>/rechazos y elige el mejor precio → <code>ACCEPT_PROPOSAL</code> al mejor → espera <code>INFORM</code> de confirmación y detiene el <code>GestorCompras</code>
    - Buena práctica: fijar campos de control (<code>setConversationId()</code>, <code>setReplyWith()</code>) para plantillas inequívocas
    - Sigue un protocolo <b>Contract Net</b>; JADE da soporte en <span class='mono'>jade.proto</span> (<code>jade.proto.ContractNetInitiator</code>)
  - Recepción bloqueante: <code>blockingReceive()</code> (opcionalmente con <code>MessageTemplate</code>)
    - <b>Bloquea el hilo del agente</b> → impide ejecutar los demás comportamientos
    - Buena práctica: <code>blockingReceive()</code> en <code>setup()</code> y <code>takeDown()</code>; <code>receive()</code> + <code>block()</code> dentro de los comportamientos
- Descubrimiento de agentes (páginas amarillas)
  - Elimina el supuesto de vendedores fijos pasados como argumentos
  - Cualquier agente puede registrar (publicar) y buscar (descubrir) servicios en cualquier momento
  - <b>DF (Directory Facilitator)</b>: toda plataforma FIPA alberga un DF por defecto (nombre local <span class='mono'>df</span>); puede haber más y federarse en un catálogo distribuido
  - Interacción con el DF: mensajes ACL con lenguaje (p. ej. SL) y ontología (gestión de agentes FIPA), simplificada con la clase <code>jade.domain.DFService</code>
  - Publicación
    - Descripción: AID propio + lista de servicios + (opcional) lenguajes y ontologías
    - Cada servicio: tipo, nombre, lenguajes, ontologías y propiedades clave-valor
    - Clases <code>DFAgentDescription</code>, <code>ServiceDescription</code>, <code>Property</code>
    - <code>DFService.register(this, dfd)</code> (p. ej. servicio de tipo «libros» en <code>setup()</code>) · captura <code>FIPAException</code>
    - Buena práctica: <code>DFService.deregister(this)</code> en <code>takeDown()</code>
  - Búsqueda
    - Se da una <b>plantilla</b>; coincide si todos los campos especificados están presentes con los mismos valores
    - <code>DFService.search(agente, plantilla)</code> devuelve <code>DFAgentDescription[]</code>
    - Ejemplo: <code>TickerBehaviour</code> que actualiza cada minuto la lista de vendedores
  - <b>Suscripción</b> del DF: notificación al registrarse o darse de baja servicios; requiere iniciar un protocolo <b>FIPA-Subscribe</b> (más adecuado para el ejemplo)
