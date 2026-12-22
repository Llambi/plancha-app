---
asignatura: te
tema: T6
num: "6"
titulo: "Internet de las cosas (IoT) Parte I"
clave: "En IoT, <b>objetos</b> físicos con parte electrónica se comunican de forma <b>autónoma</b> mediante <b>servicios</b>; su inteligencia va de <b>manejo de información</b> a <b>notificación</b> y <b>toma de decisiones</b>, y para sensores remotos con batería se usan redes <b>LPWAN</b> (LTE-M, NB-IoT, Sigfox, LoRa)."
orden: 6
---

- Fundamentos IoT
  - <i>Internet of things</i> / Internet de las cosas u objetos: concepto surgido en <b>1999</b> (Auto-ID Center, <b>MIT</b>)
  - Definición: sistema que usa <b>objetos físicos</b> (normalmente con parte digital/electrónica) que se comunican con otros sistemas u objetos de forma <b>autónoma (sin personas)</b>
    - Comunicación por Internet u otros protocolos: <code>RFID</code>, Bluetooth, radiofrecuencia…
  - Objetos muy variados (sensor, electrodoméstico, vehículo…), de muy simples a muy complejos
    - Simple: alimento con chip RFID con su info de fabricación
    - Complejo: camión con sensores, GPS y sistema embebido con Internet (procesamiento, memoria y comunicación)
  - Cada objeto = <b>parte física</b> + <b>servicios</b> (comandos, acciones, habilidades: su catálogo de funcionalidad)
    - Simples: solo identidad o info básica · complejos: datos del entorno (sensores), análisis, control remoto
    - Ej.: cerradura con servicios <b>abrir/cerrar</b>; otra con <b>reconocer</b> (huella) que avisa a la luz o envía alarma
  - Comunicación automática <b>objeto a objeto</b> (acción-reacción: cerradura abierta → luces encendidas)
  - Aplicaciones: monitorización (tiempo real o no), control remoto, avisos y alertas, automatización de procesos
  - Niveles de <b>inteligencia</b> del objeto (según posibilidades técnicas y uso en el sistema) <span class='examen ins' title='Insinuado en clase (c13): el nivel más alto es la toma de decisiones'>Insinuado</span>
    - <b>Manejo de información</b>: gestiona su propia información (pregrabada o de sensores); la devuelve cuando es <b>«preguntado»</b>
    - <b>Notificación</b>: <b>toma la iniciativa</b> para informar de situaciones/cambios (temperatura alta…), pero no controla su actividad
    - <b>Toma de decisiones</b>: mayor nivel; <b>autoadministración</b>, lógica de negocio, controla total o parcialmente su funcionalidad
      - Inteligencia en un solo objeto o <b>distribuida</b> en la red
      - O <b>centralizada</b>: un sistema central analiza datos y decide lo que aplican los objetos
- Dispositivos IoT
  - Comerciales (familias para el hogar, p. ej. <b>SmartThings</b>)
    - Seguridad: humo/incendios, monóxido de carbono, intrusión en ventanas, inundación, apertura de puertas
    - Confort: termostatos digitales, temperatura/humedad, iluminación con cambio cromático
  - Propios: placas de propósito general <b>Arduino, Raspberry Pi, Intel Edison, Beaglebone</b>
    - Filosofía <b><code>DIY</code></b> (<i>Do It Yourself</i>) → industria de sensores y complementos
  - <b>Backend</b> para recoger y procesar datos o comunicar con terceros (apps)
    - Plataformas con analíticas, informes, notificaciones
    - <b>Propietarias</b> (cloud de SmartThings, Samsung: solo dispositivos de la marca) vs <b>abiertas</b> (<b><code>ThingSpeak</code></b>: distintos fabricantes o propios) <span class='examen' title='Dicho en clase (c09): ThingSpeak es la plataforma abierta para DIY; SmartThings es propietaria'>Cae en examen</span>
    - Ofrecen una <b>API</b> → desarrollo sencillo (ej.: detector remoto de fugas de gas con Arduino + módulo WiFi + ThingSpeak)
- Comunicaciones IoT
  - Exteriores/interiores → comunicaciones <b>WWAN</b> (redes móviles 2.5G, 3G, 4G)
  - Sensores remotos con <b>baterías</b> → <b><code>LPWAN</code></b> (<i>Low Power WAN</i>) <span class='examen' title='Dicho en clase (c13, c15): qué es LPWAN; 4G no es LPWAN y NB-IoT, LoRa y Sigfox sí'>Cae en examen</span>
    - <b>Consumo muy reducido</b> y <b>mucha mayor cobertura</b> que las móviles de alto ancho de banda
    - A cambio, <b>ancho de banda muy reducido</b> (Kbps o pocos Mbps)
  - Dos grupos LPWAN
    - <b>Estándar</b>: <b><code>LTE-M</code></b> y <b><code>NB-IoT</code></b> (variantes de LTE)
    - <b>Propietarias</b>: <b><code>Sigfox</code></b> y <b><code>LoRa</code></b>
  - Características técnicas (fig. GSMA)
    - 5G: celular + mmWave, múltiples Gb/s, &lt;100 m, consumo alto, baja latencia
    - 802.15.4 y ZigBee: 2,4 GHz, 250 kb/s, 100 m, bajo consumo
    - Bluetooth: 2,4 GHz, 1/2,1/3 Mb/s, 100 m, bajo consumo
    - LoRa: &lt;1 GHz, &lt;50 kb/s, 2–5 km, bajo consumo, propietaria
    - LTE-M: celular, 1–10 Mb/s, varios km, consumo medio; funciona en redes LTE existentes
    - NB-IoT: celular, 0,1–1 Mb/s, varios km, consumo medio; baja tasa pero gran fiabilidad de enlace
    - Sigfox: &lt;1 GHz, pocos b/s, varios km, bajo consumo, propietaria
    - Wi-Fi (11n/ac/ax): 2,4/5 GHz, 300 Mb/s–7 Gb/s, 100 m · Wi-Fi (11af/11ah): &lt;1 GHz, 0,1–10 Mb/s, varios km
  - Casos de uso (LTE-M <b>más rápido</b> que NB-IoT)
    - <b>LTE-M</b>: terminales industriales, wearables, máquinas expendedoras, rastreadores de activos, monitores de salud, sistemas de seguridad
    - <b>NB-IoT</b>: parquímetros, sensores, contadores (<i>utility meters</i>), smart city, seguridad, iluminación/HVAC, agricultura
