# Tasks — AAMD: guía «Las 40 ideas» y esquemas completados

- **Issue**: #89
- **Plan**: ./plan.md

## Tareas

- [x] **T1 — Guía verbatim como esquema de AAMD**
  - Test (rojo): `tests/unit/aamd-guia.test.ts` (40 ideas en orden, «Dónde» por
    idea, enlaces a `#T1..#T10`, frases control) + ajuste de `esquemas-coverage`.
  - Implementación: `src/content/esquemas/aamd-guia.md`; doble lectura contra el PDF.
  - Commit: `feat(content): add AAMD teacher study guide as first esquema (refs #89)`

- [x] **T2 — Encabezado «Guía» en EsquemaTree** (solo si se aprueba)
  - Test (rojo): `tests/unit/minimap.test.ts` / e2e de etiqueta.
  - Commit: `feat(esquemas): label non-numbered esquemas as guide (refs #89)`

- [x] **T3 — Completar esquemas T3 (ideas 4, 6, 8, 9, 11, 13)**
  - Commit: `docs(content): complete AAMD T3 outline with study guide points (refs #89)`

- [x] **T4 — Completar esquemas T4–T5 (ideas 17, 18, 20, 23, 24, 25)**
  - Commit: `docs(content): complete AAMD T4-T5 outlines with study guide points (refs #89)`

- [x] **T5 — Completar esquemas T6–T10 (ideas 26, 27, 32–35, 39)**
  - Commit: `docs(content): complete AAMD T6-T10 outlines with study guide points (refs #89)`

- [x] **T6 — E2E de la guía**
  - Test: `tests/e2e/aamd-guia.spec.ts` (guía antes de T1; «Dónde» → `#T3`).
  - Commit: `test(e2e): cover AAMD study guide links (refs #89)`

## Verificación final (Gate B)

- [x] `npm run check` y `npm run lint` sin errores
- [x] `npm test` en verde
- [x] `npm run build` + `npm run test:e2e` en verde
- [x] Cada criterio de aceptación de `spec.md` comprobado
