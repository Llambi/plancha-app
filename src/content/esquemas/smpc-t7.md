---
asignatura: smpc
tema: T7
num: "7"
bloque: "Bloque 2 · Percepción computacional"
titulo: "Visión Artificial"
clave: "El procesamiento digital de imágenes tiene dos áreas: <b>visión por computador</b> (la salida la usa el ordenador; clave el <b>análisis de imágenes</b>) y <b>visión humana</b> (restauración, mejora y compresión para personas)."
orden: 7
---

- Procesamiento y análisis digital de imágenes
  - <b>Procesamiento digital de imágenes</b> (imágenes por computadora): adquisición y procesamiento de la información visual por el ordenador
    - La vista es nuestro sentido primario; el sistema de visión humano es el sistema neurológico más sofisticado
    - Gran cantidad de datos por imagen → subáreas como <b>segmentación</b> y <b>compresión</b>
  - Dos áreas de aplicación según el receptor final
    - <b>Visión por computador</b>: imágenes de salida para uso de un ordenador <span class='examen' title='Dicho en clase (c14): el destinatario final es el ordenador; en procesamiento, una persona'>Cae en examen</span>
    - <b>Visión humana</b>: imágenes de salida para consumo humano
    - El <b>análisis de imágenes</b> es clave en ambas
  - Visión humana limitada a las longitudes de onda <b>visibles</b>; el ordenador trata casi todo el espectro EM (de rayos gamma a ondas de radio) y otras modalidades (ecografía, resonancia magnética)
  - Origen: procesamiento de imágenes ← <b>ingeniería eléctrica</b> (tratamiento de señales); visión artificial ← <b>informática</b>
  - Una aplicación de visión por computador es un sistema desplegado de análisis de imágenes
- Análisis de imágenes y visión artificial
  - Análisis de imágenes: investigar los datos de imagen para una aplicación específica
  - Herramientas: <b>segmentación, transformaciones, extracción de características y clasificación de patrones</b>
    - <b>Segmentación</b>: a menudo uno de los primeros pasos para encontrar objetos de nivel superior
    - <b>Extracción de características</b>: información de mayor nivel (color, forma); puede requerir transformaciones para la frecuencia espacial
    - <b>Clasificación de patrones</b>: identificar los objetos a partir de esa información
  - Desarrollo: base de datos de imágenes de muestra → análisis para desarrollar los algoritmos
  - Aplicaciones
    - Fabricación: <b>control de calidad</b> (p. ej. inspección automatizada de chips microdisplay: píxeles defectuosos)
    - Medicina: diagnóstico de tumores de piel, apoyo en cirugía cerebral, pruebas clínicas, recuento de células
    - Criminología y seguridad: huellas, ADN, retina, rostro, venas de la mano; ultravioleta para huellas latentes; infrarrojo para contar insectos
    - Tráfico (infracciones de velocidad), espacio y defensa (vehículos autónomos, blancos), satélites (mapas, tiempo)
- Procesamiento de imágenes y visión humana
  - Requiere entender el sistema visual humano · temas: <b>restauración, mejora y compresión</b>
  - <b>Restauración</b>: devolver su aspecto original a una imagen con degradación <b>conocida o estimada</b>
    - Se <b>modela la distorsión</b> y se aplica el proceso inverso
    - Usos: fotografía, publicación, exploración espacial (fluctuación mecánica, fallos ópticos del telescopio), eliminar ruido, distorsión geométrica
  - <b>Mejora</b>: mejorar visualmente aprovechando la <b>respuesta del sistema visual humano</b>
    - Ampliar el contraste (de las más simples), aumentar la nitidez; a menudo específica del problema
    - Restauración vs mejora: mismo objetivo, distinto enfoque (modelar y revertir la degradación vs usar el conocimiento del sistema visual)
  - <b>Compresión</b>: reducir los datos eliminando lo visualmente innecesario y aprovechando la <b>redundancia</b>
    - Imágenes: reducción de <b>10 a 50 veces</b>; vídeo: factor de <b>100 o incluso 200</b> (muy dependiente de la imagen)
  - Otras aplicaciones: diagnóstico por imagen (<span class='mono'>PET, CT, RM</span>), investigación biológica, entretenimiento, CAD, realidad virtual
- Sistemas de captura de imágenes
  - Componentes: <b>hardware</b> (subsistema de adquisición, ordenador, dispositivos de visualización) y <b>software</b> (manipular, analizar, controlar adquisición y almacenamiento)
  - Cámaras <b>digitales</b> (formato similar al del ordenador) y <b>analógicas</b> (señal de vídeo continua; siguen en uso por base instalada, normas establecidas, bajo coste)
  - Cámara analógica necesita un <b>capturador de fotogramas</b> (digitalizador) <span class='examen' title='Dicho en clase (c16): la cámara analógica da señal continua; el digitalizador la muestrea'>Cae en examen</span>
  - Tamaño de una imagen sin comprimir: 640 × 480 píxeles × 8 bits ≈ <b>300 KB</b> <i>(contado en clase)</i>
  - Estándares analógicos
    - Monocromo: <span class='mono'>RS170A, RS-330, RS-343A</span> (Norteamérica y Japón; RS-343A alta resolución 675-1023 líneas) · <span class='mono'>CCIR</span> (Europa)
    - Color: <b>NTSC</b> (Norteamérica, Japón, parte de Sudamérica; 525 líneas, 30 cuadros/60 campos por s) · <b>PAL</b> (norte de Europa) y <b>SECAM</b> (Francia, Rusia): 625 líneas, 25 cuadros/50 campos por s · entrelazado 2:1
  - <b>Digitalización</b>: muestreo de la señal analógica continua a velocidad fija
    - Cuadro = pantalla completa; dividido en <b>campos</b> de líneas alternas → <b>vídeo entrelazado</b> (2 campos por cuadro); <b>no entrelazado</b> = un campo por cuadro (monitores)
    - Impulso de sincronización <b>horizontal</b> (nueva línea) y <b>vertical</b> (nuevo campo/cuadro)
    - Brillo en un punto depende de las propiedades del objeto y de la iluminación
  - Televisión digital (TDT): <b>SDTV</b> (similar a NTSC/SECAM/PAL, proporción <span class='mono'>4:3</span>) y <b>HDTV</b> (<span class='mono'>16:9</span>; <span class='mono'>720p</span> = 1280×720 progresivo, <span class='mono'>1080i</span> = 1920×1080 entrelazado)
    - Proporción = anchura/altura; película 35 mm 3:2; cámaras digitales 3:2 o 4:3
  - Interfaces de cámara digital
    - <b>Gigabit Ethernet</b> (IEEE 802.3): público, punto a punto o LAN, ~1 Gbps, ~100 m (sin límite con conmutadores o fibra), soporte inalámbrico, dispositivos ilimitados
    - <b>FireWire</b> (IEEE 1394): público, peer-to-peer, ~3.2 Gbps, 63 dispositivos
    - <b>USB 3.0</b>: público, maestro-esclavo, ~5 Gbps, 127 dispositivos
    - <b>Camera Link</b>: comercial, punto a punto, ~2.0–7.0 Gbps, ~10 m, 1 dispositivo
  - Imagen digital = matriz bidimensional de <b>píxeles</b>: <span class='mono'>I(r, c)</span> = brillo en fila r, columna c
    - Algunas normas de resolución (640×480) ponen primero columnas: <span class='mono'>I(x, y)</span>
  - Niveles de procesamiento (de abajo arriba: más nivel de representación, menos datos)
    - Datos en bruto → <b>píxel</b> · preprocesamiento → subimagen/entorno · detección de bordes → líneas y bordes · segmentación → segmentos · transformaciones → espectro · extracción de características → características/objetos
- Formación de la imagen y percepción
  - La imagen se forma cuando la energía interactúa con un <b>sensor</b> que responde de forma medible, en puntos de una rejilla 2D
  - Sensores para espectro EM, energía acústica, haces de electrones, láser…
  - Espectro EM: visible, IR, UV, rayos X, microondas, radio, gamma
    - Campos eléctrico y magnético perpendiculares entre sí y a la propagación, sinusoidales
    - Viajan a la velocidad de la luz (~<span class='mono'>3×10⁸ m/s</span>); se clasifican por frecuencia o longitud de onda
