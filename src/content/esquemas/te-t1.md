---
asignatura: te
tema: T1
num: "1"
titulo: "Tecnologías móviles"
clave: "El rendimiento percibido de un móvil depende sobre todo del <b>SoC</b> (todo un sistema en un chip) y de la <b>memoria RAM</b>; sus comunicaciones se dividen en <b>WWAN</b> (redes de operador 2G–5G) y <b>WPAN/WLAN</b> (Bluetooth, WiFi, NFC)."
orden: 1
---

- Enfoque del tema
  - Práctico, con datos reales: comparativa <b>Samsung Galaxy Note 9</b> vs <b>iPhone XS Max</b> (fuente: <span class='mono'>GSMArena</span>)
  - Las categorías de la tabla de características sirven de hilo conductor
- Dispositivos móviles (tecnología no relacionada con comunicaciones)
  - Cuerpo (<i>Body</i>)
    - Dimensiones, robustez, tipo de SIM (normalmente el más reducido: <b>nano-SIM</b>)
    - <b>Peso</b> = factor diferencial: materiales ligeros y resistentes (<b>aluminio</b>)
      - Ambos superan por poco los <span class='mono'>200 g</span>, hasta hace poco una "línea roja" para los fabricantes
    - Protección de la pantalla (elemento más frágil): <b>Gorilla Glass</b> evita ralladuras
    - Monederos digitales: <b>Samsung Pay</b> y <b>Apple Pay</b> (pago por contacto, normalmente VISA y MasterCard)
  - Pantalla (<i>Display</i>)
    - Criterio de compra decisivo para muchos usuarios; tendencia a pantallas grandes (6,4" Note 9 · 6,5" XS Max, en diagonal)
    - Tecnología de mayor calidad: <b>Súper-AMOLED</b> (la del iPhone la fabrica Samsung)
    - Tendencia a maximizar el % de superficie que es pantalla (83,4 % Note 9 · 84,4 % XS Max)
    - <b>Resolución</b> (nº de píxeles): en gama alta <b>supera la capacidad del ojo humano</b> para distinguir elementos
    - Densidad en <span class='mono'>ppi</span> (puntos por pulgada): 516 ppi Note 9 · 458 ppi XS Max
  - Plataforma
    - <b>Sistema operativo</b> (Android / iOS): conviene la versión más reciente (sobre todo en Android) → más actualizaciones y vida útil
    - <b>Chipset</b>: conjunto de chips que controlan el flujo de datos entre procesador, memoria, almacenamiento y dispositivos de E/S
      - En móviles incluye la CPU y mucho más (placa base + CPU + gráfica… en un solo chip) = <b><code>SoC</code> (System-on-a-Chip)</b>
      - Junto al procesador, es lo que más impacta en la velocidad del dispositivo
    - Procesador: nº de <b>núcleos</b> (<i>cores</i>) → más apps/servicios simultáneos y más agilidad
    - Ejemplos: Samsung → <b>Exynos</b> (propio) o <b>Qualcomm</b> (Snapdragon) · Apple → <b>A12 Bionic</b>
      - A12 Bionic: primer chip con tecnología de <span class='mono'>7 nm</span>, 6900 millones de transistores, motor neuronal de 8 núcleos
  - Memoria
    - Junto con el procesador, lo que más impacta en el <b>rendimiento</b> y la fluidez
    - RAM en Android <b>no inferior a 3 GB</b> (Note 9: 6/8 GB · XS Max: 4 GB)
    - Almacenamiento: crítico si no admite ampliación con tarjeta SD → borrar contenidos o servicio Cloud (p. ej. iCloud)
  - Cámara
    - Para muchos usuarios, quizá la 2.ª actividad más importante con el móvil
    - <b>Primaria</b> (trasera, tendencia a 2–3 cámaras para zoom/nitidez) y <b>secundaria</b> (frontal, <i>selfies</i>); resolución en megapíxeles
    - Opcionales: vídeo de alta calidad + foto simultánea, muchos fps (cámara lenta/súper-lenta), <b><i>Geotagging</i></b> (lugar vía GPS), reconocimiento de caras, <b><code>HDR</code> (High Dynamic Range)</b> <span class='examen ins' title='Insinuado en clase (c13): geotagging y HDR salen en los repasos con preguntas reales'>Insinuado</span>
    - Ya hay móviles con 5 cámaras (LG V40: 2 frontales + 3 traseras)
  - Sonido
    - Clave: si hay <b>conector de 3,5 mm</b>; si no, auriculares inalámbricos (normalmente Bluetooth)
    - Gama alta: <b>cancelación de ruido activa</b>
  - Otras características (<i>Features</i>), "cajón de sastre" diferenciador (sobre todo en Android)
    - Sensores: identificación facial o de iris, temperatura, presión barométrica, ritmo cardiaco, saturación de oxígeno (<span class='mono'>SpO2</span>)…
    - Carga rápida y <b>carga inalámbrica</b> (base especial conectada a la red)
    - <b><code>ANT+</code></b>: comunicación con aparatos de <b>fitness</b> (gimnasios)
    - Editores de documentos, fotos, vídeos
- Comunicaciones móviles
  - <b>WWAN/WAN</b> (área extensa, operadores móviles) vs <b>WPAN</b> (área personal) y <b>WLAN</b> (red local)
  - <i>Network</i> (red de operador): llamadas de voz y acceso a Internet
    - Coexisten <b>2G, 3G, 4G</b> y próximamente <b>5G</b>
    - Se diferencian en <b>velocidad</b> de datos y <b>latencia</b>; ambas mejoran con cada generación
    - 3G con <code>HSPA</code>: hasta <span class='mono'>42 Mbps</span> bajada y casi 6 Mbps subida
    - 4G (técnicamente <b><code>LTE</code></b>): supera el <b>Gigabit</b> de bajada; subida 200 Mbps (Samsung) / 150 Mbps (Apple)
    - Comparativa <b>4G → 5G</b> (fig. Qorvo)
      - Latencia: <span class='mono'>10 ms</span> → <span class='mono'>&lt;1 ms</span>
      - Tráfico de datos: 7,2 Exabytes/mes → 50 Exabytes/mes (2021)
      - Velocidad pico: <span class='mono'>1 Gb/s</span> → <span class='mono'>20 Gb/s</span>
      - Espectro disponible: 3 GHz → 30 GHz
      - Densidad de conexiones: 100 mil → <b>1 millón</b> conexiones/km²
    - Velocidades reales dependen de la infraestructura del operador y del estado de la red
  - Comunicaciones (<i>Comms</i>): inalámbricas o por contacto
    - <b>WiFi</b>: versiones más modernas y veloces <b>WiFi N</b> y <b>WiFi AC</b>
    - <b>Bluetooth</b> al menos versión 5, muy bajo consumo (<b><code>BLE</code>, Bluetooth Low Energy</b>) → interacción con <b>balizas (Beacons)</b>
    - <b><code>NFC</code></b>: acceder a información de marketing o <b>pagar por contacto</b> tocando una etiqueta o dispositivo
