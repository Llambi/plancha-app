# Plan técnico — AAMD: guía «Las 40 ideas» y esquemas completados

- **Issue**: #89
- **Spec**: ./spec.md
- **Rama**: 89-aamd-study-guide

## Enfoque

La guía entra como **un esquema más de AAMD** (`aamd-guia.md`, `orden: 0`,
`tema: "Guia"`), que la página `esquemas/aamd` pinta la primera, antes de T1.
Los «Dónde» son enlaces **relativos** a anclas de la misma página (`#T3`), que ya
existen (`EsquemaTree` usa `tema` como `id`), así que no hay que hardcodear la
base `/plancha-app` ni tocar componentes.

Por qué no la colección `guia` (como SOA): una asignatura con guía **pierde su
página de práctica** (`practica/[asignatura]` y el home la excluyen, y el buscador
manda su test a `#soa-quiz`). AAMD perdería su test, sus desarrollos y el panel
«Material del examen». Generalizarlo sería un cambio mayor, fuera del alcance.

## Ficheros y áreas afectadas

- `src/content/esquemas/aamd-guia.md` — nuevo: guía verbatim en listas anidadas
  (bloques «Cómo usar esta guía» y los 4 bloques de temas; cada idea un nodo con
  su texto completo; «Dónde» con enlaces `#TN`). `clave` = frase verbatim
  «Estas 40 ideas resumen lo que tienes que dominar para el examen.».
- `src/content/esquemas/aamd-t3..t10.md` — nodos nuevos para cada hueco de la spec,
  etiquetados `<i>(guía del profesor)</i>` o `<i>(contado en clase)</i>`; el texto
  del temario no se borra. En T5, junto a la ROC, se añade la nota de la guía
  (1 − especificidad) sin quitar la frase del temario.
- `tests/unit/esquemas-coverage.test.ts` — admitir el esquema-guía de AAMD fuera
  de la secuencia T1–T11.
- Colecciones: `esquemas`. Schema Zod: **sin cambios**.
- Opcional (si lo apruebas): en `EsquemaTree`, la etiqueta del minimapa y el
  número del encabezado dicen «Tema 0»; se puede mostrar «Guía» cuando `num` no es
  numérico (`num: "★"` → «Guía · Las 40 ideas…»). Cambio de 1–2 líneas.

## Reutilización

`EsquemaTree`, `Minimap`, anclas `#<tema>` y el buscador (indexa esquemas por tema:
la guía queda buscable sin código nuevo).

## Estrategia de test (TDD)

- **Unit (Vitest)**: nuevo `tests/unit/aamd-guia.test.ts`: el fichero tiene las 40
  ideas numeradas 1–40 en orden, cada idea tiene un «Dónde», todos los enlaces
  apuntan a `#T1..#T10` existentes, y contiene literalmente frases control
  (p. ej. los «Ojo» y «Contado en clase»). Ajuste de `esquemas-coverage`.
- **E2E (Playwright)**: `esquemas/aamd` muestra la guía antes de T1; pulsar el
  «Dónde» de la idea 13 lleva a `#T3` visible. La práctica de AAMD sigue con 13
  preguntas y el panel de material (los e2e existentes ya lo cubren).
- **Contenido**: `astro check` + `build`; doble lectura de la guía contra el PDF
  (pdftotext + revisión de negritas/cursivas en el render del PDF).

## Riesgos / decisiones

- **Verbatim**: solo se unen líneas y guiones de corte; viñetas de «Cómo usar» →
  nodos de lista. Se mantienen tipografías (`. . .`, `≈`, `λ`, `R2` tal como viene).
- **No contradecir el temario**: donde guía y temario difieren (ROC) se añade la
  nota sin borrar; origen siempre etiquetado.

## Dudas para Hugo

1. ¿Te vale la guía como **primera sección del esquema de AAMD** (recomendado) o la
   quieres como guía paginada aparte, aceptando generalizar la colección `guia`
   para que AAMD no pierda su práctica (más código)?
2. ¿Aplico el retoque opcional de «Tema 0» → «Guía» en el encabezado/minimapa?
3. ROC: ¿dejo la frase del temario («contra la especificidad») + nota de la guía
   («1 − especificidad»), como propongo?
4. Tema 11: la guía no lo cubre. Lo dejo tal cual; ¿quieres que además ponga un
   aviso visible en su esquema («no aparece en la guía del profesor»)?
