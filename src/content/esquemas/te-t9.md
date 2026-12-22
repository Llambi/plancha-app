---
asignatura: te
tema: T9
num: "9"
titulo: "Conducción autónoma"
clave: "Los <b>ADAS</b> aumentan la seguridad y allanan el camino al vehículo totalmente autónomo, clasificado por la <b>SAE J3016</b> en <b>6 niveles (0–5)</b>; las comunicaciones <b>V2X</b> (802.11p/DSRC o C-V2X) y una localización GNSS de alta precisión son clave."
orden: 9
---

- Sistemas Avanzados de Asistencia al Conductor (<code>ADAS</code>, <i>Advanced Driver Assistance Systems</i>)
  - Objetivo: <b>incrementar la seguridad</b>; evolución en sensorización, inteligencia y control → vehículos totalmente autónomos
  - Ejemplos
    - <b>Ultrasonidos y cámaras</b>: amplían la percepción; frenado automático en marcha atrás
    - <b>Radar + cámaras frontales</b>: acelerar, cambiar marcha y frenar para mantener el centro del carril y circular en caravana en congestión
    - <b>Cámaras + procesamiento visual</b> (y <code>LIDAR</code>): leer señales en tiempo real, detectar obstáculos (peatones, ciclistas, vehículos)
  - Clasificación básica según asistencia activa
    - <b>Información al conductor</b>: cámaras traseras, visión 360º, ángulo muerto, salida de carril → el conductor <b>siempre</b> tiene el control
    - <b>Parcialmente autónomos</b>: control de crucero activo, mantenimiento de carril → toman el control en situaciones claras, el conductor puede <b>anularlo</b> siempre
    - <b>Altamente autónomos</b>: aparcamiento automático, monitorización del conductor con toma de control → <b>control completo</b> en determinados momentos
    - <b>Totalmente autónomo</b>: funciona por su cuenta, con o sin conductor
  - Tabla de ADAS disponibles (adaptado de SAE)
    - <b>Sistemas de información y aviso</b>: cámaras laterales/traseras, tráfico lateral y cruces, ultrasonidos, señales de tráfico, líneas de carril, visión nocturna, ángulos muertos, comunicación V2V/V2I, baja visibilidad, imagen 360º, estado del conductor (cansancio, distracciones)
    - <b>Automatización de funciones específicas</b>: centro del carril, crucero activo, frenado anticolisiones, iluminación inteligente en curvas, aparcamiento automático
  - Cinco épocas de los ADAS
    - <b>1950–2000</b>: seguridad/confort (control de crucero, cinturones, frenos antibloqueo)
    - <b>2000–2010</b>: seguridad avanzada (control de estabilidad, ángulo muerto, aviso de colisión frontal, aviso de salida de carril)
    - <b>2010–2016</b>: asistencia avanzada al conductor (vídeo trasero, frenado automático de emergencia, también para peatones, alerta de tráfico cruzado trasero, centrado en carril)
    - <b>2016–2025</b>: seguridad parcialmente automatizada (mantenimiento de carril, crucero adaptativo, atascos, autoaparcamiento)
    - <b>2025+</b>: totalmente automatizada (piloto automático en autopista)
- Retos para el vehículo totalmente autónomo
  - Fabricación masiva a unos <b>10–15 años</b>, aunque la tecnología ya existe
  - Electrónica de pruebas: ocupa mucho espacio y es mucho más cara que el coche (<b>hasta dos órdenes de magnitud</b>) → debe ser más pequeña, ligera y económica
  - Despliegue habitual: <b>lujo/alta gama → gama media → todos</b>
  - Cuestiones legales y sociales: seguros, culpabilidad en accidentes, confianza, <b>ética</b> de decisiones en accidentes
  - <b>Seguridad informática y de comunicaciones</b>: protegerse de <i>hacking</i>; certificaciones para la <b>transitividad de la confianza</b> entre terceros fabricantes
- Niveles de autonomía: <b>SAE</b> (Sociedad de Ingenieros de Automoción), clasificación de <b>2018</b>, estándar <b><code>SAE J3016</code></b> <span class='examen' title='Dicho en clase (c12): «6 niveles, de 0 a 5», pregunta del test repetida'>Cae en examen</span>
  - <b>0 · Solo el conductor</b>: ningún sistema automatizado, solo sistemas de alerta
  - <b>1 · Asistente de conducción</b>: control de crucero o mantenimiento del coche en el carril
  - <b>2 · Semi-autonomía</b>: puede levantar las manos del volante, pero debe permanecer alerta
    - Tesla Autopilot = nivel 2; Mercedes Drive Pilot = nivel 3 <i>(contado en clase)</i>
  - <b>3 · Autonomía controlada</b>: circula de forma autónoma en entornos controlados (autopistas/autovías)
  - <b>4 · Alto nivel de autonomía</b>: sin supervisión en áreas donde el coche tenga toda la información
  - <b>5 · Autonomía total</b>: conducción autónoma completa
  - Niveles 0–2: mayor atención humana · 3–5: menor atención humana
- Comunicaciones <b><code>V2X</code></b> (<i>Vehicle to Everything</i>)
  - Otros tipos: <b>V2C</b> (vehículo a cloud) y <b>V2D</b> (vehículo a dispositivo: Android Auto, CarPlay) <i>(contado en clase)</i>
  - Esenciales para más seguridad y la conducción totalmente autónoma
  - Tipos
    - <b><code>V2V</code></b> (vehículo a vehículo): detección mutua, ángulos muertos, intersecciones
    - <b><code>V2I</code></b> (vehículo a infraestructura): semáforos (tiempo para rojo, peatones cruzando en rojo)
    - <b><code>V2P</code></b> (vehículo a peatón): cruces o pasos de cebra peligrosos sin semáforo <span class='examen' title='Dicho en clase (c12, c15): V2P, V2V y V2I en los repasos con preguntas reales'>Cae en examen</span>
    - <b><code>I2P</code></b> (infraestructura a peatón): avisos de ambulancias o vehículos erráticos
  - Tecnologías
    - <b><code>802.11p</code></b>: derivado de WiFi, categoría <b><code>DSRC</code></b> (<i>Dedicated Short-Range Communications</i>); producción en <b>2017</b> en EE. UU. y Japón, gran escala en la UE desde <b>2019</b>
    - <b><code>C-V2X</code></b> (Cellular V2X): del <b>3GPP</b>; <b>incompatible con DSRC</b>
    - Mismos casos de uso e idénticas capas de red, seguridad y aplicación
  - Comparación 802.11p/DSRC vs C-V2X
    - Propósito común: comunicaciones en tiempo real para seguridad en carretera
    - Sin tarjeta SIM: ambas posibles
    - Comunicaciones de red: limitado (solo Puntos de Acceso) vs posible
    - Frecuencia: cada 100 ms (o 50 ms) vs cada 100 ms (o 20 ms) en Rel-14/15, pocos ms en Rel-16
    - Alcance a 280 km/h relativos: ~225 m vs &gt;450 m en modo directo (mucho más con infraestructura celular)
    - Pérdida de paquetes: posible en alta densidad vs garantiza que no la hay
    - Evolución: hacia 802.11bd (compatible con 802.11p) vs C-V2X Rel-16 basado en <b>5G NR</b>
  - Clave: <b>localización de alta precisión y exactitud</b> con GNSS (Galileo, GPS, Glonass, BeiDou)
    - Ubicación con exactitud <b>&lt;1 m</b> · tiempos (sincronización) · velocidad exacta · orientación precisa (con mapas precisos)
