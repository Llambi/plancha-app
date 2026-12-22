# Plan técnico — Analizar las transcripciones de clase y marcar lo que cae en el examen

- **Issue**: #91
- **Spec**: ./spec.md
- **Rama**: 91-class-transcripts-exam-marks

## Enfoque

Código mínimo. Las marcas de los esquemas no cambian el schema. La marca es HTML inline dentro del Markdown del
esquema, como ya se hace con `<span class='mono'>`:
`<span class='examen' title='Dicho en clase (c11)'>Cae en examen</span>` y
`<span class='examen ins' title='Insinuado en clase (c14)'>Insinuado</span>`, al final del
punto. `EsquemaTree` le da estilo de etiqueta. La página `esquemas/[asignatura]` añade
un interruptor (un `<button aria-pressed>` con unas líneas de JS) que pone una clase en
el contenedor; con CSS `:has()` se ocultan los `li` sin marca en ningún descendiente.
El resumen de formato del examen va en un bloque `<details>` por asignatura, leído de
un campo nuevo opcional en `src/data/asignaturas.ts` (texto corto).

## Ficheros y áreas afectadas

- `src/components/EsquemaTree.astro`: estilos `:global(.examen)` y `.ins`.
- `src/pages/esquemas/[asignatura].astro`: interruptor y resumen de formato; el
  interruptor solo se pinta si algún esquema contiene `class='examen'`.
- `src/data/asignaturas.ts`: campo opcional `examen` (formato en una o dos frases).
- `src/content/esquemas/{aamd,ig,iaic,smpc,te}-t*.md`: marcas y líneas
  «(contado en clase)» (con la skill `add-esquema`).
- Tras OK: `src/content/test/*.yaml`, `src/content/desarrollo/*.md`.
- Schema Zod: solo un campo opcional nuevo en `desarrollo`, `notaClase` (HTML), para
  las pistas contadas en clase de las preguntas sin respuesta modelo. Se pinta en
  `DesarrolloQuestion` como un desplegable «Contado en clase», aparte de la respuesta
  modelo. Las marcas «cae» del banco de test quedan preparadas en
  `marcas-banco-test.md` (necesitarían otro campo).

## Reutilización

`EsquemaTree` y su árbol de listas; `meta()` de `src/data/asignaturas.ts`; el patrón de
HTML inline de los esquemas; los tokens de color del tema (`--site-accent`).

## Estrategia de test (TDD)

- **Unit (Vitest)**: helper `hasExamMarks(body)`, que decide si se pinta el interruptor;
  test de contenido: toda marca `class='examen'` lleva `title` con `(cNN)` y ningún
  esquema contiene nombres de la lista prohibida.
- **E2E (Playwright)**: en `/esquemas/smpc` el interruptor oculta los puntos sin marca
  y los vuelve a mostrar; `aria-pressed` cambia; en una asignatura sin marcas no hay
  interruptor.
- **Contenido**: `astro check` + `astro build`.

## Riesgos / decisiones

- `:has()` tiene soporte en todos los navegadores actuales; sin él, el interruptor no
  oculta nada (degrada bien).
- Marcar demasiado diluye la señal: solo se marcan «dicho» (y los test resueltos en
  clase como «insinuado»), no todo el énfasis.
- Repo público: sin nombres; citas solo si se aprueban.
