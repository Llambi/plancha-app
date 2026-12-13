# Plan técnico — Asignaturas del 2º semestre 2026 y portada agrupada por semestre

- **Issue**: #85
- **Spec**: ./spec.md
- **Rama**: 85-second-semester-2026-subjects

## Enfoque

Tres bloques independientes: (1) datos — alta de las 5 asignaturas con un campo
nuevo `periodo` en el registro; (2) UX de la portada — agrupar las tarjetas
existentes por periodo con una función pura testeable, sin rehacer las tarjetas
(se conservan insignias, «último estudio» y el filtro `?tipo=`); (3) contenido —
53 esquemas con `add-esquema`, una asignatura por commit.

### Diseño de la portada propuesto

```
┌ Hero: «Material de estudio» · 2º semestre 2026 · 5 asignaturas · N documentos ┐
│ [Todos] [Práctica] [Esquemas] [Guías]           Repaso de fallos →            │
├ ● 2º semestre 2026 ─────────────────────────── 5 asignaturas ─────────────────┤
│  [AAMD Esquemas] [IAIC Esquemas] [IG Esquemas] [SMPC Esquemas] [TE Esquemas]  │
│   (cuando lleguen los tests, sus tarjetas de Práctica aparecerán aquí solas)  │
├ ▸ 1er semestre 2026 ─────────────────────────── 5 asignaturas · 9 documentos ─┤
│   (plegada por defecto; <details> nativo, estado en localStorage)             │
│   DAR · SOA · SI · CL · MongoDB — misma rejilla de siempre                    │
└ Copia de seguridad ───────────────────────────────────────────────────────────┘
```

- **Secciones = `<details>` nativo** (accesible por teclado y lector sin JS
  extra). La del semestre actual siempre abierta (sin plegar: `<section>` con
  `<h2>`); cada semestre pasado, su propio `<details>` con `<summary>` que contiene
  el `<h2>` (hoy solo «1er semestre 2026»; los futuros semestres pasados se
  añaden solos al cambiar `PERIODO_ACTUAL`).
- **Estado recordado** en `localStorage('plancha:home:open:<periodo>')`, por periodo.
- **Filtro**: el script actual ya marca `hidden` por tarjeta; se amplía para
  ocultar una sección sin coincidencias y abrir la(s) sección(es) pasada(s) si son las únicas con
  resultados (criterio 5). El mensaje «No hay documentos de este tipo» se
  mantiene para el caso global.
- **Dentro de cada sección** se mantiene la ordenación actual (asignatura, tipo),
  de modo que la práctica y los esquemas de una misma asignatura quedan juntos.
- El hero pasa a destacar el semestre actual (nombre del periodo + conteos).
- Responsive: la rejilla ya es `auto-fill`; solo se añade estilo de cabecera de
  sección (punto de color, contador alineado a la derecha, chevron rotatorio en
  `summary`), respetando `prefers-reduced-motion` y los tokens `--site-*` de tema
  claro/oscuro.

## Ficheros y áreas afectadas

- `src/data/asignaturas.ts` — `AsignaturaMeta.periodo: string` (vocabulario de
  dominio en español); 5 entradas nuevas con `periodo: '2026-2'`; las antiguas con
  `periodo: '2026-1'` (confirmado por Hugo). Nuevo `PERIODOS` (id, label, orden) y
  `PERIODO_ACTUAL = '2026-2'`. `meta()` fallback → periodo pasado más reciente.
- `src/lib/home-groups.ts` (nuevo) — `groupCardsByPeriodo(cards, periodos)` pura:
  devuelve secciones ordenadas (actual primero), sin secciones vacías.
- `src/pages/index.astro` — renderiza secciones; script de filtro ampliado para
  secciones + persistencia del `<details>`; CSS de cabeceras.
- `src/content/config.ts` — enum `asignatura` + `aamd, ig, iaic, smpc, te`.
- `src/content/esquemas/{aamd-t1..t11, ig-t1..t10, iaic-t1..t10, smpc-t1..t12, te-t1..t10}.md`.
- Colecciones afectadas: solo `esquemas`. Sin cambios de forma en el schema Zod
  más allá del enum.

## Reutilización

- Tarjetas `.doc-card`, insignia de progreso y «último estudio» de
  `index.astro` tal cual (los e2e existentes los localizan por `a.doc-card[href…]`).
- `applyFilter` / `syncUrl` existentes; solo se añade el paso de secciones.
- `contrastRatio` de `src/lib/color-contrast.ts` para el test de acentos.
- `EsquemaTree` y `esquemas/[asignatura]` sin cambios; el buscador indexa los
  esquemas nuevos solo.

## Estrategia de test (TDD)

- **Unit (Vitest)**:
  - `asignaturas.test.ts`: las 5 nuevas existen, todo acento ≥ 4.5:1, todo
    `periodo` está en `PERIODOS`.
  - `home-groups.test.ts`: orden (actual primero), omite periodos vacíos,
    conserva el orden de tarjetas dentro de la sección, periodo desconocido →
    al final, en una sección «Otros».
  - `esquemas-coverage.test.ts`: vía `getCollection('esquemas')`, nº de temas por
    asignatura (11/10/10/12/10), `orden` 1..N sin huecos, y ningún `test`/
    `desarrollo` para las nuevas (criterio 8).
- **E2E (Playwright)** `home-semestres.spec.ts`: sección actual primero y
  abierta; «1er semestre 2026» plegada por defecto; pliega/despliega persiste tras recarga;
  `?tipo=practica` oculta la sección actual (aún sin práctica) y abre «1er semestre 2026»;
  móvil 375 px sin scroll horizontal. Los e2e existentes de portada se ajustan
  solo si necesitan desplegar «1er semestre 2026» antes de mirar tarjetas antiguas
  (helper `openPeriodo(page, '2026-1')`), sin cambiar lo que afirman.
- **a11y**: `a11y.spec.ts` (axe) ya cubre la home; se ejecuta con las secciones
  nuevas.
- **Contenido**: `astro check` + `astro build`; revisión visual de un esquema por
  asignatura en el preview.

## Contenido: método para los 53 esquemas

- Fuente: `md/<SIGLA>_Txx_*.md` (contiene «Ideas clave» del temario). Si una
  sección sale rota (OCR de figuras, tablas desordenadas) se contrasta con el PDF.
  La carpeta de iCloud solo se lee.
- Por tema: `titulo` = título oficial del tema; `clave` = idea fuerza en 1–2
  frases; árbol de 2–4 niveles siguiendo los apartados `X.Y` del temario.
  Estilo igual que `si-t1.md`. Nada que no esté en la fuente.
- Generación en paralelo por asignatura (un subagente por asignatura con estas
  reglas), y **revisión propia** de cada fichero contra la fuente antes del commit.

## Riesgos / decisiones

- **Periodo de las antiguas**: confirmado `2026-1`. Cambiar de semestre en el
  futuro = nuevas entradas + `PERIODO_ACTUAL`; el resto pasa a plegable solo.
- **E2E que buscan tarjetas antiguas** con la sección plegada: las tarjetas en un
  `<details>` cerrado no son visibles → se ajustan esos tests con el helper (o
  se abre automáticamente cuando hay `?tipo=` o hash). Riesgo bajo, acotado a
  `tests/e2e/home-*.spec.ts`.
- **Volumen de contenido** (53 ficheros): un commit por asignatura para revisar
  por partes.
- **Siglas/colores**: propuestos en la spec; cambiarlos es trivial.
