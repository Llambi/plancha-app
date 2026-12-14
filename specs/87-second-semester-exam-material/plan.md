# Plan técnico — Material de exámenes y diapositivas del 2º semestre 2026

- **Issue**: #87
- **Spec**: ./spec.md
- **Rama**: 87-second-semester-exam-material

## Enfoque

Todo el contenido se vuelca con **scripts de extracción de un solo uso** (fuera
del repo, en el scratchpad) que leen la fuente (docx XML, JSON, texto de PDF,
arrays JS de las diapositivas) y escriben YAML/Markdown; un segundo script
**re-lee** el resultado y lo compara con la fuente carácter a carácter (doble
lectura). Lo gráfico (figuras del recopilatorio, diapositivas de ejercicios de
repaso) se extrae como imagen. Código: tres cambios pequeños, con test primero.

## Cambios de código (mínimos)

1. **Desarrollo: figura, fuente y apariciones** — `src/content/config.ts`
   (`desarrollo`): campos opcionales `figura` (ruta relativa bajo `public/`),
   `fuente` (etiqueta verbatim del examen, p. ej. «Examen 2025 · Ordinaria ·
   Modelo A») y `apariciones`. `DesarrolloQuestion.astro` los pinta (figura con
   `url()` de `src/data/site.ts`), y el enunciado pasa de `<p>` a `<div>` para
   admitir tablas (matrices de confusión) sin romper el DOM.
2. **Panel «Material del examen»** (AAMD) — `src/data/material-practica.ts`
   (asignatura → recursos `{titulo, descripcion, href}`) y su render en
   `src/pages/practica/[asignatura].astro` antes de las preguntas: descarga de
   `manufacturing_risk_assessment.csv` y `predicciones_modelos_c.csv` (copiados a
   `public/material/aamd/`) + tabla en línea de las 19 predicciones (fichero
   pequeño). Las preguntas no se tocan. Reutilizable por otras asignaturas.
3. Nada más: el test ya admite todo lo necesario (`tema`, `oficial`,
   `apariciones`, `explicacion`).

## Contenido por asignatura

- **TE** → `test/te.yaml`: JSON (187, con `explicacion`), Kahoot (20, solución
  por ✓), examen 30/06/2026 (las 18 marcadas «--»). Desarrollo/práctico: los 2
  casos del profesor (respuesta modelo verbatim) y, si Hugo lo confirma, el caso
  Disney.
- **IAIC** → `desarrollo/iaic-*.md`: recopilatorio 2020–2025 (un fichero por
  enunciado único, `fuente` = examen más reciente, `apariciones` = nº de modelos
  con enunciado **idéntico** según las notas «↻»; los «equivalentes»/«cubiertos
  por» quedan aparte), figura extraída con `pdfimages`. Ejercicios de repaso como
  `kind: practico`: enunciado verbatim + diapositiva(s) de solución como imagen.
- **SMPC** → `test/smpc.yaml` con los quizzes de las diapositivas (301 únicas,
  `tema` del propio dato, `oficial: true` solo en las 12 «Banco oficial UNIR»).
  Exámenes de junio y B: solo si Hugo da las soluciones (ver dudas).
- **AAMD** → según la duda D1; el panel de material se hace en cualquier caso.
- **IG** → nada (no hay material nuevo).

## Esquemas que se tocarían (solo SMPC, con diapositivas de Tema 1–12)

Prioridad: **smpc-t8, t9, t10, t11, t12** (hoy 2–4 KB frente a diapositivas de
2.500–9.600 palabras) y **smpc-t7**. En T1–T6 solo se añadiría lo que falte tras
comparar punto por punto. Actividades 1–3, LAB y Repasos no se usan para esquemas.
Cada adición: síntesis fiel, sin contradecir ni reescribir lo existente.

## Estrategia de test (TDD)

- **Unit (Vitest)**: schema `desarrollo` acepta/rechaza `figura`/`apariciones`;
  `material-practica` (rutas bajo `material/`, solo asignaturas válidas);
  integridad de bancos nuevos (ids únicos, `correct` en rango, sin «--» residual).
- **E2E (Playwright)**: `/practica/aamd` muestra el panel con enlaces que
  responden 200; un desarrollo de iaic con figura muestra la imagen cargada.
- **Contenido**: `astro check` + `build` (Zod) + script de doble lectura.

## Riesgos / decisiones

- Las diapositivas «Repaso T1–T3/T1–T10» guardan la correcta como **primera**
  opción (la web baraja al mostrar). Se mantiene ese orden (como en `si.yaml`).
- Explicaciones de Tema 3/4 traen HTML (`<b>`, `<ul>`); el test se pinta escapado.
- Volumen de imágenes: ~20 figuras + ~25 diapositivas, optimizadas con sharp.

## Dudas para Hugo (bloquean parte del trabajo)

- **D1 · AAMD sin soluciones** (13 test + 6 desarrollo). ¿(a) me las das,
  (b) las calculo con Python/sklearn sobre el CSV y te las presento para que las
  confirmes, o (c) solo los 6 de desarrollo sin respuesta modelo? Observaciones
  (no se corrigen): desarrollo P5 habla de «Mild y Severe», clases que no existen
  en los CSV (Critical/Moderate/Negligible); numeración rota tras la 5; «(entre 1 y
  20)» solo en algunas preguntas de poda.
- **D2 · SMPC exámenes sin solución** (junio 10 test + B 10 test + 2 desarrollo).
  ¿Me das las soluciones, te propongo unas desde el temario para confirmar, o se
  quedan fuera?
- **D3 · TE examen 30/06/2026**: ¿«--» es tu marca de la correcta (la quito del
  texto de la opción)? Sin marca: «Customer Journey Map» y «Edge Computing»; una
  pregunta no tiene enunciado (opciones sobre LPWAN). «SmartThings» está marcada
  como plataforma abierta DIY (¿no sería ThingSpeak?). El caso Disney trae una
  respuesta en 1ª persona: ¿es tuya y la quieres como respuesta modelo?
- **D4 · TE duplicados Kahoot/JSON**: 17 preguntas del Kahoot están en el JSON
  (`2026_REP_074…090`) **reformuladas** (puntos añadidos, opciones acortadas). Propongo
  usar el Kahoot (original del profesor) y no meter esas copias del JSON. Las
  `2024_D_16` y `2024_C_09` (exámenes 2024) se quedan aparte.
  Kahoot con marcas raras (se mantienen): Q4 «La realidad aumentada visualiza: El
  mundo real», Q8 «Android One … gama media».
- **D5 · TE JSON**: autor de las explicaciones desconocido. ¿Las incluyo como
  `explicacion` (verbatim)? Dos preguntas «¿Cuál de los siguientes GNSS no existe?»
  con opciones distintas: entran como dos preguntas.
- **D6 · IAIC**: Modelo A 2026 (se declara no oficial, fuera de temario: redes
  bayesianas, RL, regresión logística; sin solución) → propongo **excluir**.
  Modelo C 2026 docx: respuestas de alumno (algunas erróneas) → no como respuesta
  modelo; sus enunciados que coincidan con el recopilatorio suman aparición; la
  ontología de zumos (nueva) iría sin respuesta modelo o fuera.
- **D7 · IAIC recopilatorio**: sus soluciones son de la guía, no oficiales. ¿Las
  uso como respuesta modelo indicando la fuente?
- **D8 · SMPC quizzes de diapositivas** (301): ¿los incorporo al banco de test?
  Sus explicaciones de Tema 3/4 con HTML: ¿las incluyo (se verán las etiquetas) o
  las omito?
- **D9**: el Kahoot lleva espacios de ancho cero invisibles (U+200B); se conservan.
