# TE — notas de las transcripciones

Clases numeradas por orden del id del fichero (c01 = 599590 …). Sin fecha en los .vtt.
Leyenda: **[DICHO]** el profesor dice que cae / es examen · **[INSINUADO]** énfasis («importantísimo», «fijaos»…) · **[FALTA]** contado en clase y no está en el esquema · **[CONTRA]** posible contradicción con el temario · **[PEND]** pista para una pregunta sin solución.

## c01 (599590) — Presentación + T1 Tecnologías móviles (dispositivos)

- [DICHO] Examen: 2 h, sin recursos externos; **test 4 puntos** («no es un test de alto nivel») + **caso práctico 6 puntos** («el que más me interesa»). [0:36]
- [DICHO] Clase 17 = sesión de recomendaciones para el examen: se resuelven ejercicios de modelos de examen. [0:24]
- [INSINUADO] Parte de las preguntas de los test de cada tema se hacen en clase. [0:24, 1:28]
- [CONTRA] T1: «hay una cosa que está puesta en el tema y que está pendiente de actualizar que yo no estoy de acuerdo» (no la concreta aquí). [0:48]
- [CONTRA] T4: «hay una pequeña errata en el temario» sobre consumidor/cliente/usuario. [0:08]
- Pregunta en clase: «¿Qué componente tiene más impacto?» → SoC y RAM. [1:12]
- [FALTA] Resistencia IP (Ingress Protection): 1.er dígito polvo, 2.º líquidos. [1:04]
- [FALTA] Tipos de SIM: mini → micro → nano → eSIM; memoria 32 KB (mini) / 128 KB (micro, nano) / 512 KB (eSIM). Gorilla Glass Armor 2 (2025). [1:04]
- [FALTA] Pantallas: LCD (retroiluminada) → OLED (sin retroiluminación, quemado) → AMOLED (transistores) → Super AMOLED (táctil integrado) → Retina Display (Apple). [1:04–1:08]
- [FALTA] Android domina por nº de dispositivos (pinchos de TV, IoT); en EE. UU. domina iOS, en Europa Android. Versiones Android con nombres de postres. [1:12–1:16]
- [FALTA] SoC ≠ socket; los SoC actuales llevan módulos de IA. Apple Bionic, Qualcomm Snapdragon, Google Tensor, Samsung Exynos. Apple: menos RAM pero eficiente. Ningún móvil actual admite SD. [1:16–1:20]
- [FALTA] Cámara: zoom óptico vs digital, modo nocturno, panorámico; geotagging (las redes borran los metadatos por privacidad); HDR ideal para paisajes. Supresión del jack 3,5 mm empuja a Bluetooth. Sensores de salud → privacidad de los datos. [1:20–1:28]
- [FALTA] Contexto: Apolo 11 con 4 KB de RAM; iPhone 2007 a 500 $; línea roja de 200 g (DynaTAC 780 g). [0:52–1:00]

## c02 (603694) — T1 Tecnologías móviles (comunicaciones)

- [INSINUADO] La participación en el foro 4P cuenta para las matrículas de honor. [0:00]
- Pregunta de la clase: cómo elegir comunicación según necesidades → WiFi (rápida, estable, datos intensivos, alcance limitado), Bluetooth (cercana, bajo consumo, corto alcance), 5G (ultrarrápida, depende de cobertura). [0:52]
- [FALTA] Origen de «WiFi»: estrategia de marketing (Wi-Fi Alliance), no «Wireless Fidelity»; IEEE 802.11. Renombrado en 2018 a WiFi 4 (n), 5 (ac), 6/6E, 7. WiFi 6: 2,4/5/6 GHz y uso simultáneo de bandas; 802.11a no retrocompatible. [0:02–0:08]
- [FALTA] Bluetooth: rey vikingo Harald Blåtand (runas H y B). Clases por potencia/alcance: clase 1 (máx. potencia/alcance, industrial), clase 2 (~10 m, la más común en consumo), clase 3 (pequeños). [0:05–0:12]
- [INSINUADO] Versiones Bluetooth: 1.0 (1999, 1 Mbps, 10 m) · 2.0 EDR (2004, 3 Mbps) · 3.0 (2009, 24 Mbps, mucho consumo) · **4.0 (2010, latencia 3 ms, 60 m) = nace BLE** · 5.0 (2016, 50 Mbps, cálculo de posición, ~240 m) · ya hay 6.0. «No hace falta que lo sepáis de memoria… sobre todo las tasas y qué introducía cada una». [0:19–0:23]
- [FALTA] BLE: misma banda 2,4 GHz con otra modulación, conexión 1-a-muchos (mesh) hasta 100 m, consumo mucho menor. Competidores: ZigBee y LoRa. [0:12–0:19]
- [FALTA] NFC: 10–15 cm, ~424–800 kbps; nace 2004, primer móvil Nokia 6131 (2006). Riesgo _eavesdropping_ (sin emparejamiento). iOS abrió NFC a desarrolladores con iOS 17 (iPhone ≥ 6 lo tiene). **Tres modos**: activo/peer-to-peer (ambos generan campo y necesitan energía) · pasivo (lector genera el campo y alimenta al tag; lectura/escritura, p. ej. tarjeta de transporte) · bidireccional/emulación de tarjeta (pago con móvil). «Esto es importantísimo» sobre el modo activo. [0:23–0:27]
- [FALTA] Generaciones: 1G analógica · 2G GSM (primera digital, 900/1800 MHz, SIM, celdas, SMS; **no autentica la red**) · 2.5G GPRS / 2.75G EDGE · 3G UMTS (2 Mbps → HSPA 42 Mbps, autenticación de red, MMS/Internet) · 4G LTE (100 Mbps–1 Gbps, primera convergente con IP → QoS, VoIP, más consumo) · 5G · 6G (sin estándar, ~2030, latencia 0,1 ms, hasta 200 Gbps, orientado a IA/cloud). Apagón 2G/3G: Vodafone 2024, Movistar «este año», Orange 2027 → motivo: liberar/mejorar infraestructura para 5G/6G. [0:31–0:40]
- [INSINUADO] 5G: lo que destaca el profesor = **alta capacidad (1 millón de dispositivos/km²)** y **network slicing** (dividir una red física en redes virtuales por necesidad; ej. fábrica: visitantes/seguridad/sensores/máquinas). Modos **Non-Standalone** (sobre infraestructura 4G, troncal limitada) vs **Standalone** (núcleo 5G propio: 20 Gbps, 1 ms). IoT ~75 000 millones de dispositivos; clave en vehículo autónomo. [0:44–0:48]
- [FALTA] Casos 5G de Telefónica: análisis de contenedores, supervisión de vías férreas, astilleros, realidad aumentada. [0:48]
- [INSINUADO] Pregunta trampa de clase: «LTE Advanced 3,78G», «WiFi H», «Fast WiFi» son inventados; 2.5G/2.75G sí son extensiones. [0:52]

## c03 (607862) — T2 Servicios móviles

- Pregunta de la clase: cómo construir una app que cumpla los principios de buena UX → elegir tipo (nativa/híbrida/PWA) + recomendaciones de UX móvil. [0:00, 1:00]
- [INSINUADO] El profesor recomienda **híbridas** salvo gran empresa (un solo desarrollo, sin dominar dos plataformas); las PWA «buenísimo aliado». [0:00, 0:20, 1:00]
- [FALTA] Variantes de Android (amplía el esquema): **AOSP** (kernel + bibliotecas esenciales, sin apps de Google ni a veces tienda) · **Stock** (Pixel/Nexus, actualizaciones rápidas) · **Android One** (2014, Google supervisa que el fabricante no añada «morralla», soporte ~18 meses) · **Go** (2017, < 1 GB RAM). GrapheneOS (basado en AOSP, seguridad). Cuota mundial Android ~67–70 %, iOS ~30 %. [0:04–0:08]
- [INSINUADO] Factores clave de desarrollo: primero **presupuesto y tiempo** («dos preguntas fundamentales»), luego hardware/público destino y funcionalidades. [0:12]
- [FALTA] Nativas: Kotlin (Android) / Swift (iOS, requiere Mac); backend y BD comunes, solo cambia la API; publicar en tiendas cada vez más exigente (testing). [0:12]
- [FALTA] **PWA (Progressive Web Apps)**: 2015, ingenieros de Google; **Service Workers** (segundo plano), instalables, funcionan **sin conexión**, mejor acceso a hardware que la Mobile Web. «El paso más importante después de las Mobile Web». [0:16–0:20]
- [FALTA] Arquitectura híbrida: web app dentro de **carcasa nativa con WebView** + plugins para acceder al SO. Desarrollo/prueba/despliegue: web = uno para todo; híbrida = desarrollo común, prueba y despliegue por plataforma; nativa = todo por separado. [0:20–0:24]
- [FALTA] Tabla de clase (Web · Híbrida · Nativa): coste bajo/medio/alto · tiempo corto/medio/largo · mantenimiento sencillo/medio/complejo · UX buena/muy buena/excelente · offline compleja/intermedia (PWA)/fácil · acceso al dispositivo nulo-parcial/alto/completo · velocidad rápida/rápida/muy rápida · tienda no/sí/sí · portabilidad completa/media/compleja · seguridad limitada/buena/alta · ejemplos Wikipedia/Instagram/WhatsApp · tecnología HTML-CSS/frameworks híbridos/Kotlin-Dart-Swift. [0:24–0:28]
- [FALTA] Recomendaciones UX que no están en el esquema: evitar apps de un solo uso (~25 %), buscar uso corto e intensivo · «moviliza, no miniaturices» · zonas del pulgar (verde natural / naranja estiramiento / rojo difícil) · **Feedback** (atraer atención solo cuando haga falta, pocas alertas, no invasivas, validación en línea) · **Ayuda y asistencia** (tutoriales, asistentes IA filtrados, múltiples canales) · **Componente social** (contenidos de marca, comunidad, recomendación) · **Marketing** (SEO, QR, NFC, anuncios en otras apps). [0:32–1:00]
- Ejercicio en clase: priorizar funcionalidades para aerolínea (compra, info en tiempo real, buscador), cosméticos, universidad (secretaría, calendario), banco (seguridad, claridad). [0:32–0:36]
- Actividad 1: recorrido GNSS dibujando una figura temática «informática», ni en el comedor ni 20 km. [1:00]

## c04 (612535) — T3 LBS (I): clasificación y localización basada en red/terminal + Actividad 1

- Pregunta de la clase: ¿cómo localizarnos con un dispositivo móvil? → según orientación (personas/dispositivos) y tecnología (red/terminal). [0:00, 0:56]
- [FALTA] Origen de los LBS: 2001, TeliaSonera y EMT (Estonia). **LBS ≠ GPS** (el GPS es solo un medio): «hay gente que lo confunde». [0:02–0:04]
- [INSINUADO] Orientados a personas: «ojo, la persona controla el servicio… esto lo he puesto importante» + duración limitada de la cesión. Orientados a dispositivos: la persona no controla (AirTag, GPS de coche, aparatos en hospitales, mascotas, inventario). [0:04–0:08]
- [FALTA] Reactivos = modelo cliente-servidor (petición → respuesta). Proactivos/push = activación automática, monitorización continua. [0:08–0:12]
- [FALTA] Localización basada en red: **downlink** (el móvil usa las señales de las estaciones base) vs **uplink** (varias estaciones miden la señal del móvil y triangulan; emergencias/policía). Necesita visibilidad directa; rebotes. [0:24]
- [FALTA] Métodos de medida: **RSSI** (fuerza de la señal) · **AoA** (ángulo de llegada; antenas inteligentes; mín. 2 estaciones; precisión cae con la distancia → se combina con otros) · **ToA** (tiempo absoluto; 3 estaciones; exige **sincronizar relojes**, hardware de alta precisión y corrección de errores) · **TDoA** (diferencia de tiempos; 3 estaciones; **no necesita sincronización**; hipérbolas). [0:24–0:32]
- [DICHO] «Recordaos que esto son preguntas del test» (las de clasificación LBS y tecnologías). [0:32]
- [INSINUADO] Pregunta del test sobre localización basada en red: respuesta B «con una matización: cualquier dispositivo móvil que tenga conexión a una red móvil, importantísimo» (una tablet sin SIM no). [0:36]
- [FALTA] Basada en terminal: usa todos los sensores (GNSS, WiFi, acelerómetro…), A-GPS; más privacidad (cálculo en el propio dispositivo). [0:28–0:32]
- Actividad 1: rúbrica, **40 % análisis y discusión** de diferencias planificado vs real; máx. 15 páginas, editable + ZIP aparte. [0:40–0:56]

## c05 (617433) — T3 LBS (II): GNSS, precisión/exactitud, beacons

- Pregunta de la clase: ¿qué opciones tengo para localizar un dispositivo? → exteriores GNSS (4 globales + regionales); interiores beacons (iBeacon / Eddystone). [0:00, 0:44]
- [FALTA] Tres segmentos GNSS: **usuario** (receptores), **espacial** (satélites), **control** (estaciones; sincronización de relojes). [0:04]
- [INSINUADO] «Es importante saber quién controla qué»: **GPS** (NAVSTAR, Departamento de Defensa EE. UU., 24 slots con varios satélites → 32, ~19–20 000 km, ~5 m civil) · **Galileo** (UE/ESA, **gestión y uso civil — importantísimo**, más preciso que GPS, operativo 2016, 28 satélites, ~23 000 km, el que orbita más alto de los globales) · **GLONASS** (URSS 1982, Ministerio de Defensa ruso, 24 satélites, órbita más baja) · **BeiDou** (China, 3 fases, 35 satélites, 2–5 m, uso comercial y militar). Pregunta de clase: Galileo = gestión civil; GPS y GLONASS = militar. [0:04–0:20]
- [FALTA] Segmento de control de Galileo: centros en Madrid (GSMC seguridad, GSC interfaz con usuarios) y Maspalomas; MEOSAR (búsqueda y rescate), estaciones de sincronización. Web para comprobar si un móvil/coche es compatible con Galileo (mono o doble frecuencia). [0:08–0:12]
- [FALTA] Regionales: **IRNSS/NavIC** (India, 7 satélites: 3 geoestacionarios + 4 geosíncronos, ~36 000 km, cubre ~1 500–3 000 km alrededor de India) · **QZSS** (Japón, civil, JAXA, 5 satélites → 7, ~32 000 km, desde 2010). Diferencias globales vs regionales: nº de satélites (25–30 vs pocos), cobertura (global vs zona) y **altura** (los regionales orbitan más alto). [0:24–0:28, 0:44]
- [FALTA] A-GPS/A-GNSS: satélites + red móvil (+ WiFi/IP) → menor TTFF, más precisión, **menor consumo («importantísimo»)**. [0:28]
- [INSINUADO] Exactitud = una sola medida frente al valor real (relacionada con el sesgo); precisión = repetibilidad, varias medidas frente a la media (dispersión). «Acordaos: precisión varias medidas, exactitud una sola medida». Conversión: 1° ≈ 111 km. [0:28–0:32]
- [INSINUADO] Pregunta de clase: «expresa la proximidad entre ubicación real y obtenida» → exactitud. [0:32]
- [FALTA] Beacons: UUID único + **major** (agrupa por empresa/organización) + **minor** (p. ej. por sala). Flujo tienda: beacon → móvil detecta ID → cloud → notificación push. Ejemplos: MLB, PayPal Beacon, comercio inteligente Las Palmas, MoMA, hospitales. **AirTag** = variante de iBeacon con capas de seguridad y **ID rotatorio**. Pros: consumo mínimo, independencia de la red de datos, cobertura interior. Contras: Bluetooth siempre activo, poca adopción y pocas apps. Hoy la mayoría de beacons comerciales son Eddystone. [0:36–0:44]
- [DICHO] Sobre las preguntas del juego de repaso: «esto son preguntas que incluso podrían ser el examen de la parte teórica». [1:01]
- [INSINUADO] Hacer el breakout (Genially) y el «50×15» cuenta para nota/matrícula. [0:48]

## c06 (622292) — T4 UX (I): UX, cliente/consumidor/usuario, DCU

- Pregunta de la clase: ¿cómo usar la UX en el diseño de apps en nuestro beneficio? → distinguir cliente/consumidor/usuario, DCU con sus 4 fases. [0:00, 0:56]
- [CONTRA] Errata de título en el temario: el apartado «Tecnologías para la localización móvil» del T4 debería ser «Diseño centrado en el usuario» (copiado del tema anterior); el contenido es correcto. [0:02, 0:32]
- [CONTRA] **Cliente/consumidor/usuario: el temario está mal** («estos conceptos son distintos a los que explica el tema»). Versión del profesor: **cliente** = quien adquiere/paga (persona o empresa; no tiene por qué consumirlo); **consumidor** = quien consume o usa el producto (puede ser o no el cliente; ej. restaurante cliente / comensal consumidor; pañales: padres clientes, bebé consumidor); **usuario** = quien usa plataformas o sistemas informáticos sin «gastarlos». [0:16–0:24]
- [DICHO, NO CAE] «Intento que no salga este punto en los exámenes cuando los diseño porque está en el tema mal». [0:20]
- [FALTA] Estrategias de marketing: **push** (unidireccional: llamadas comerciales, megafonía, anuncio en YouTube) vs **pull** (bidireccional, el usuario busca: buscador, blog de recetas de la marca, keynote de Apple, influencers, encuestas de satisfacción). Relaciones duraderas con el cliente → más ventas (ejemplo IBM). [0:08–0:16]
- [FALTA] Accesibilidad, usabilidad y ayuda: aceptar a todos los usuarios (discapacidad, neurodivergencia, mayores). Referente: **Donald Norman** (libro de 1986, interacción persona-ordenador). [0:16]
- [INSINUADO] Rueda UX: **utilidad → usabilidad → deseabilidad** (en ese orden; apps bonitas que no sirven para nada). Ejemplo Dacia vs Mercedes: ambos útiles y usables, la diferencia es la deseabilidad (Apple juega a eso). «Acordaos del Dacia y del Mercedes». [0:20–0:28]
- [FALTA] UX ≠ UI (cuenco vs cuchara). UI ↔ diseño visual (colores, logotipos, layouts, tipografías); UX ↔ diseño de la interacción, prototipos, **arquitectura de la información**, escenarios y user research. [0:28–0:32]
- [DICHO] Preguntas del test hechas en clase: factor más relevante del éxito = **satisfacción percibida por el usuario**; 1.ª etapa del DCU = **definición del contexto de uso**; UX = «filosofía que trata de posibilitar productos útiles, usables y deseables» (ojo con la opción que mezcla UX con «DCU/UCD»). «Algunas de estas preguntas salen en los tests». [0:32, 0:52–0:56]
- [CONTRA] La norma **ISO 13407** pasó a llamarse **ISO 9241-210** («diseño centrado en el operador humano para sistemas interactivos»). [0:40]
- [FALTA] Ejercicio: quién/por qué/cómo para Instagram, LinkedIn, Facebook, X. Datos 2026: >80 % de interacciones gestionadas por clientes en autoservicio, 87 % exige portales de autoservicio. [0:36–0:40]
- [FALTA] Ejemplo de DCU: teléfono modelo 500 de Bell Labs (estudio con muchas personas → distancia boca-oído). Principios clave del DCU: comprensión explícita de usuarios/tareas/entornos · usuarios (y cliente) involucrados · proceso iterativo · dirigido a toda la UX, no solo a la UI · **equipo multidisciplinar** (user researcher, designer, information architect, business analyst…). [0:48–0:52]

## c07 (629444) — T4 UX (II): metodología, CJM, blueprint, prototipado, Gestalt + corrección Act. 1

- Pregunta de la clase: ¿cómo diseñar una app que guste al usuario? → centrarse en el usuario (emociones, Maslow) + 4 fases con sus técnicas. [0:00, 0:56]
- [FALTA] Psicología del color en marcas (excitación/rojo Coca-Cola, bebidas energéticas…); experiencia antes/durante/después (packaging como ejemplo del «antes»). [0:02–0:04]
- [INSINUADO] Investigación: «el mejor método es la observación… enfocarse en las dificultades, esto es importantísimo». Encuestas: lo más útil son los **campos abiertos** (un número de 1 a 5 puede engañar); focus group ≈ 10 personas. Card sorting: **abierto o cerrado; lo recomendable es cerrado** (el cliente no sabe lo que quiere). Aproximación etnográfica = cualitativa, para proyectos desde cero. Personas y escenarios = ponerse en la piel del usuario. [0:08–0:28]
- [DICHO] Pregunta del test: técnicas de investigación → «todas las anteriores» (encuestas, entrevistas, card sorting). [0:28]
- [INSINUADO] Análisis: **touch points** (cada uno tiene **emoción** — positiva/neutral/negativa — y **medio** — correo, presencial, web). CJM viene del marketing; ejemplos vuelo (embarque y control de seguridad en negativo), Starbucks, viaje a Nueva York a la fábrica de Lego (before/during/after). [0:28–0:40]
- [FALTA] **Blueprint vs CJM**: símil del teatro — el CJM es el _front stage_ (lo que ve el público/usuario); el blueprint añade el _backstage_ (organización). Líneas de **interacción** y de **visibilidad** (por debajo, lo que el usuario no ve). Viene de la industria y la arquitectura; identifica cuellos de botella, fallos y riesgos. [0:40–0:44]
- [FALTA] Evaluación: involucrar a usuarios **y trabajadores** (el cliente/jefe no es quien usa la app). Test de usuarios ~15 personas representativas, protocolo _think aloud_ → información cualitativa/subjetiva. [0:44–0:48]
- [FALTA] _Lorem ipsum_ viene de Cicerón (_De finibus bonorum et malorum_). [0:48]
- [FALTA] **Leyes de la Gestalt** (Alemania, s. XX), aplicadas a UI: proximidad (agrupar botones/menús) · continuidad (guiar la mirada en menús/formularios) · similitud · región común (teclados, formularios) · cierre (logotipos minimalistas) · figura-fondo (jerarquía visual, contraste). [0:52–0:56]
- [DICHO] Pregunta del test: en la fase de análisis **no** se usan ni blueprint (implementación) ni prototipado (evaluación) → «ninguna». «Lo más difícil de memorizar: el **CJM** está en la 2.ª fase (análisis) y el **blueprint** en la 3.ª (implementación); lo demás se deduce». [0:56]
- [FALTA] En iOS no se puede elegir constelación GNSS (un chip combina todas las señales). [1:00]
- Act. 1: errores habituales — no justificar la elección, análisis sin mediciones, faltas de ortografía (cuentan), formato. Act. 2 (grupal): las valoraciones entre compañeros en las hojas de control cuentan. [1:08+]

## c08 (636834) — T5 Realidad extendida

- Pregunta de la clase: ¿cómo seleccionar la tecnología de XR que más conviene? → saber que XR es un paraguas (hiperónimo) y elegir según se necesite mundo real o virtual. [0:00, 0:43]
- [INSINUADO] «El famoso _continuum_ de Paul Milgram… es importantísimo»; «hay una imagen que resume prácticamente todo el tema»: Real → AR → MR → AV → VR. Autores: **Paul Milgram y Fumio Kishino, 1994**. [0:00, 0:31]
- [FALTA] Niveles de AR por complejidad: códigos QR → marcadores/patrones → AR geolocalizada (GNSS) → cascos HMD (ya MR). Ejemplos: Pokémon Go (2016, 80 M jugadores/mes), IKEA Place / Amazon, Unilever (industria 4.0: manual de una máquina). [0:04–0:11]
- [FALTA] VR: ejemplos Doom VFR, Bob Esponja en hospitales franceses, autoescuela virtual; guantes hápticos. **Sega VR (1993)** nunca se vendió (mareos). [0:11–0:15]
- [INSINUADO] MR: los objetos tienen **profundidad/tridimensionalidad** y se ven desde distintos ángulos; **con un móvil no se puede, hacen falta dispositivos especiales** (la AR sí funciona con móvil). Confusión habitual AR/MR. [0:15–0:19]
- [DICHO] Pregunta del test: VR = **totalmente inmersiva** (requiere gafas). «Lo importante es que tengáis claro las pequeñas diferencias». [0:19]
- [FALTA] Dispositivos: **HoloLens** (2016, ~3000 $, Windows Mixed Reality, ~0,5 kg) · HoloLens 2 (2019, Snapdragon; descatalogadas sept. 2024, soporte hasta 2028) · **Apple Vision Pro** (2023, ~3500 $, visionOS; v2 oct. 2025 con M5, arquitectura ARM, seguimiento ocular) · **Meta Quest** (2019, ~550 €; Quest 3S 2024, ~300 €, Snapdragon). Competencia de HoloLens hoy: Vision Pro, Meta Quest, Valve. [0:19–0:27]
- [INSINUADO] AV vs AR = **conceptos contrarios** (AV: mundo virtual con elementos reales, p. ej. verse las propias manos; más cerca de la VR). Algunos autores no incluyen la AV. [0:27–0:31, 0:35]
- [CONTRA] El esquema (temario) dice que XR engloba «VR, AR y AV»; en clase el profesor incluye explícitamente también la **MR** («engloba VR, AR, AV y acordaos también la realidad mixta»). [0:31, 0:43]
- [FALTA] 6DoF = rotación (**pitch, roll, yaw**) + traslación en 3 ejes. Tracking **externo** (cámaras fijas, zona delimitada: PS VR, Kinect de Xbox) vs **interno** (sensores en las gafas, **más caro**; educación, sanidad, industria). [0:31–0:35]
- [FALTA] Otros dispositivos: proyección espacial, pantallas transparentes; **Google Glass** (2012, ~1500 $, retiradas 2015 por **rechazo social**; hoy Ray-Ban Meta con problemas de privacidad); lentillas Mojo Vision (microLED, abandonadas), XPANCEO. [0:39–0:43]
- [FALTA] Aplicaciones: educación (biología, química), Audi VR Experience, diseño/fabricación y gemelos digitales (manuales para operarios nuevos). [0:43]
- Crucigrama de repaso T1–T5 («conceptos bastante importantes»): Galileo, LBS, cliente/usuario, BeiDou, NFC, Retina, Mobile Web, precisión, beacon, Eddystone, utilidad/usabilidad/deseabilidad, pull, slicing, confiabilidad (permisos), RSSI, IRNSS. [0:47–0:55]

## c09 (644441) — T6 IoT (I): fundamentos, niveles de inteligencia, dispositivos, LPWAN + Actividad 2

- Pregunta de la clase: ¿qué dispositivo IoT requiere una funcionalidad? → concepto + componentes + nivel de inteligencia → comercial o DIY → plataforma de datos detrás (ThingSpeak o backend propio). [0:00, 0:56]
- [FALTA] Seguridad/privacidad: todo lo conectado es hackeable (ataque a frigoríficos de supermercados en Francia; TV Samsung escuchando); cambiar el firmware para uso local; «cuando el producto es gratis, el producto eres tú». [0:02–0:06]
- [FALTA] Historia: máquina de Coca-Cola conectada en Carnegie Mellon (primer IoT) · 1990 tostadora conectada por TCP/IP · **1999 Kevin Ashton (MIT) acuña «Internet of Things»**. [0:04]
- [FALTA] Coincidencia de definiciones: objetos físicos + conexión/intercambio de datos + a través de una red (normalmente Internet). Interacción mediante servicios/funciones/interfaces = APIs REST. [0:08–0:12]
- [INSINUADO] Ejercicio parte física vs lógica: física = hardware (cámara, bombilla, sensor, cableado); lógica = **servicios/funciones (los verbos)** y las llamadas. Las **personas no** son parte del IoT (objetos digitales). [0:16–0:20]
- [INSINUADO] Niveles de inteligencia explicados con ejemplos: **manejo de información** (responde cuando se le pregunta: «¿qué taza eres?» → «taza 123, 40 °C»); **notificación** (avisa según sus datos o límites: despertador, «temperatura alta»); **toma de decisiones** (se autoadministra y actúa sobre otros objetos: termómetro que ajusta ventiladores; Alexa con rutinas). Pregunta del test resuelta en clase. [0:20–0:28]
- [FALTA] Sensores recomendados en casa: humo, CO (monóxido «importantísimo» en invierno), inundación; confort: termostatos, bombillas, enchufes inteligentes. [0:28]
- [INSINUADO] Placas: Arduino (orientación **eléctrica**) vs Raspberry Pi / BeagleBone (son **ordenadores**); «que nadie se piense que Arduino es un ordenador». [0:40]
- [PEND] TE 30/06 «SmartThings/DIY»: en clase, **ThingSpeak** (MathWorks) = plataforma abierta/gratuita para DIY y **SmartThings (Samsung) = propietaria** [0:32]; coincide con el esquema → apoya que la opción correcta sea ThingSpeak, no SmartThings. En el test de clase hay una pregunta con plataformas inventadas cuya respuesta es «ninguna» (las reales eran SmartThings y ThingSpeak). [0:40]
- [FALTA] LPWAN: estándar **LTE-M y NB-IoT**, propietarias **Sigfox y LoRa**; transmiten muy pocos bits; bajo consumo; LTE-M para cobertura interior/firmware, NB-IoT para parkings y sensores; elegir según velocidad necesaria. [0:36–0:40]
- Actividad 2 (grupal): ThingSpeak, reactor de Tony Stark; canal público, 15 s entre inserciones; rúbrica 20 % canal; hoja de control obligatoria (descuenta por valoraciones negativas). [0:40–0:56]

## c10 (652550) — T7 Computación en la nube, edge/fog, smart cities, gemelos digitales, proyectos IoT

- [DICHO] La parte de **proyectos IoT** (metodologías) se va a quitar del temario; se ve en otra asignatura, «de pasada». → candidata a NO CAE.
- [FALTA] Evolución: mainframe → cliente-servidor (años 80) → cloud (~2005) → fog (~2014, Cisco) → edge (~2020).
- [INSINUADO] **Edge** = procesamiento en el propio dispositivo o en un gateway muy cercano (la bibliografía varía sobre si en el dispositivo). **Fog** = capa intermedia (routers, switches, mini-CPD) con memoria, procesamiento y decisión; resume datos hacia la nube («caché de segundo nivel»). Ejemplo vehículo: ordenador del coche = edge, carretera inteligente = fog, nube = agrega.
- [FALTA] Capa **mist** (NIST): procesamiento en sensores/microcontroladores. Orden: Cloud → Fog → Edge → Mist.
- [DICHO] Pregunta del test sobre fog resuelta en clase: respuesta C, pero también acepta D («ninguna») porque los servidores no tienen por qué estar en red local.
- [FALTA] Latencia: 5G ~1 ms, 6G ~0,1 ms → habilitan edge.
- [PEND] TE 30/06 pregunta con opción «Edge Computing» (sin marca): la definición de clase (procesar en/junto al dispositivo para reducir latencia) apoya que la respuesta sea **Edge Computing** si el enunciado habla de procesar cerca del origen de los datos. Requiere ver enunciado completo.
- [FALTA] Smart city = tecnología + eficiencia/sostenibilidad (ODS) + comunicación/feedback ciudadano; crowdsourcing. España entre los países con más smart cities. Ejemplos: smart parking, parques, pilotos Smartwaste 2018 (La Rioja/Cantabria), mapa colaborativo de inundaciones (India, 2015). Debate de privacidad (Black Mirror «Nosedive»).
- [INSINUADO] **Gemelo digital vs simulación**: el gemelo integra varios procesos, es dinámico y se alimenta con **datos reales** del modelo físico («simulación de simulaciones»). Usos: aeronáutica, central nuclear, robots, pacientes cardíacos. (Coincide con la pregunta TE 30/06 marcada «Disponer de un modelo real…».)
- [FALTA] Metodologías: cascada, espiral, incremental; Métrica 3 obsoleta; RUP, XP. **Scrum** (sprints 2–4 semanas) vs **Kanban** (límites WIP, flujo continuo, evita burnout). Ágil fija tiempo y coste; el alcance es variable.
- Práctica Tinkercad: sensor de aparcamiento con Arduino + HC-SR04 (trig 7 / echo 6, `pulseIn`, distancia = tiempo/58, <50 cm = ocupada) y módulo WiFi a ThingSpeak.
