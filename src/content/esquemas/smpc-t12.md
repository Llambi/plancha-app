---
asignatura: smpc
tema: T12
num: "12"
bloque: "Bloque 2 · Percepción computacional"
titulo: "Procesamiento de lenguaje natural"
clave: "El <b>reconocimiento automático del habla</b> transcribe por ordenador el lenguaje hablado en texto en tiempo real; la <b>lingüística computacional</b> (teórica y aplicada) modela computacionalmente la facultad humana del lenguaje."
orden: 12
---

- Reconocimiento automático del habla
  - Definición: <b>transcripción automática, dirigida por ordenador, del lenguaje hablado en texto legible en tiempo real</b>
    - Identificar las palabras pronunciadas en un micrófono o teléfono y convertirlas en texto
    - Más de cincuenta años de investigación
  - Objetivo final: reconocer en tiempo real, con un <b>100 % de precisión</b>, todas las palabras inteligibles de cualquier persona, sin importar vocabulario, ruido, características de los altavoces o acento
  - Estado
    - Entrenado para un hablante individual: vocabularios mucho más grandes con precisión que puede superar el <b>90 %</b>
    - Sistemas comerciales: corto entrenamiento, habla continua, amplio vocabulario; <b>98 %–99 %</b> en condiciones óptimas <span class='examen' title='Dicho en clase (c14, c15, c16): solo en condiciones óptimas, no con ruido ni acentos'>Cae en examen</span>
    - Condiciones óptimas: habla ajustada a los datos de entrenamiento, adaptación adecuada del hablante, ambiente sin ruido
    - Hablantes con fuerte acento → tasas de reconocimiento mucho más bajas
  - Historia
    - Primeros intentos en la década de <b>1950</b>; financiación de <b>NSF</b> y <b>DARPA</b>; gran parte de la investigación inicial en los años 80
    - Diseñado inicialmente para <b>personas discapacitadas</b> (esclerosis múltiple, parálisis cerebral, artritis)
    - Años 90: grandes oportunidades de mercado; primeros sistemas dependientes del hablante, vocabulario pequeño o sintaxis rígida; a finales de la década, software comercial más fácil y eficaz
  - Aplicaciones: dictado de documentos, transcripción médica (sobre todo terminología estandarizada: radiología, patología), transcripción en tiempo real en juicios, subtítulos en streaming
  - Proceso de un sistema de reconocimiento
    - Objetivo: convertir con precisión y eficiencia la señal de voz en texto, independientemente del hablante, el entorno o el dispositivo (micrófono)
    - El hablante pronuncia una oración → forma de onda de voz (con sonidos extraños y pausas) → decodificación a la mejor estimación de la frase
    - Pasos: señal de voz → <b>secuencia de vectores</b> medidos a lo largo de la señal → <b>decodificador sintáctico</b> genera una secuencia válida de representaciones
  - Investigación centrada en tres características: <b>vocabularios grandes, habla continua e independencia del hablante</b>
- Lingüística computacional
  - Disciplina entre la <b>lingüística y la informática</b>: aspectos computacionales de la facultad humana del lenguaje
    - <b>Transcribir ≠ comprender</b>: el reconocimiento del habla convierte la voz en texto; entender la intención es tarea de la lingüística computacional <i>(contado en clase)</i> <span class='examen' title='Dicho en clase (c13, c15): qué distingue transcribir de comprender'>Cae en examen</span>
    - Pertenece a las <b>ciencias cognitivas</b> y se solapa con la <b>IA</b>; objetivo: modelos computacionales de la cognición humana
  - <b>Teórica</b>
    - Teorías formales sobre el conocimiento lingüístico para generar y comprender el lenguaje
    - Modelos formales implementados como programas → base para evaluar y desarrollar teorías
    - Influencia de la psicología cognitiva (<b>psicolingüística</b>) → subdisciplina <b>psicolingüística computacional</b>
  - <b>Aplicada</b>
    - Resultados prácticos de modelar el uso del lenguaje: <b>ingeniería lingüística</b> o <b>tecnología del lenguaje (humano)</b>
    - Objetivo: software con conocimiento del lenguaje humano; mejorar la interacción hombre-máquina (el principal obstáculo es un problema de comunicación)
    - <b>Interfaces de lenguaje natural</b>: consultas a bases de datos, recuperación de información en textos, sistemas expertos, control de robots
      - El lenguaje hablado debe combinarse con otros medios (señalar con ratón o dedo): comunicación <b>multimodal</b>
    - <b>Traducción automática</b>: objetivo original; aún lejos de traducir cualquier texto, pero ayuda a traductores humanos y a buscar información
    - Internet y web: estructurar, indexar y navegar la información multimedia mediante el lenguaje; gestión de contenidos; herramientas <b>multilingües</b>
- Ampliación (diapositivas)
  - <b>Tasa de error por palabra</b>: <span class='mono'>WER = (S + D + I) / N</span> (sustituciones, borrados, inserciones; N = palabras de la referencia); precisión ≈ 1 − WER
  - Las cuatro independencias: del <b>hablante</b> (acento), del <b>tamaño del vocabulario</b>, de la <b>fluidez</b> (habla continua) y del <b>dispositivo de sonido</b>
  - Etapas: procesamiento de la señal (análisis espectral, filtrado del ruido) → clasificación de fonemas (formantes; redes neuronales, HMM) → modelado de lenguaje (léxico, bigramas, prosodia) <span class='examen ins' title='Insinuado en clase (c13): señal → fonemas → modelo de lenguaje'>Insinuado</span>
  - <b>Bigramas</b>: probabilidad de la siguiente palabra según la anterior; deciden entre homófonos («vaca»/«baca»); suavizado de Laplace para recuentos nulos <span class='examen ins' title='Insinuado en clase (c13, c14): los homófonos los decide el modelo de lenguaje'>Insinuado</span>
  - Reconocer el habla (qué se dice) ≠ reconocer al locutor (quién lo dice)
  - Niveles del análisis lingüístico: fonología, morfología, sintaxis, semántica y <b>pragmática</b> (intención en contexto)
