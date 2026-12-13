# Tasks — Asignaturas del 2º semestre 2026 y portada agrupada por semestre

- **Issue**: #85
- **Plan**: ./plan.md

> Cada tarea es **atómica** y produce **un commit** (Conventional Commits, con
> `(refs #85)`). Orden TDD: primero el test que falla, luego la implementación
> mínima, luego refactor. Marca `[x]` al completar.

## Tareas

- [x] **T1 — Registrar las 5 asignaturas con su periodo**
  - Test (rojo): `tests/unit/asignaturas.test.ts` — existen `aamd, ig, iaic, smpc, te`; todo acento ≥ 4.5:1; todo `periodo` ∈ `PERIODOS`.
  - Implementación: `periodo` + `PERIODOS` + `PERIODO_ACTUAL` en `src/data/asignaturas.ts`; enum Zod en `src/content/config.ts`.
  - Commit: `feat(asignaturas): register 2nd-semester 2026 subjects with periodo (refs #85)`

- [x] **T2 — Agrupar tarjetas por periodo (lógica pura)**
  - Test (rojo): `tests/unit/home-groups.test.ts` — actual primero, omite vacíos, conserva orden, desconocido → sección «Otros» al final.
  - Implementación: `src/lib/home-groups.ts`.
  - Commit: `feat(home): add pure grouping of home cards by periodo (refs #85)`

- [x] **T3 — Portada por secciones (actual + semestres pasados plegables)**
  - Test (rojo): `tests/e2e/home-semestres.spec.ts` — orden de secciones, «1er semestre 2026» plegada por defecto, estado persistido, filtro oculta/abre secciones, 375 px sin desborde.
  - Implementación: `src/pages/index.astro` (marcado, script, estilos, hero); ajuste mínimo de `tests/e2e/home-*.spec.ts` existentes con helper `openPeriodo`.
  - Commit: `feat(home): group home by semester with collapsible past section (refs #85)`

- [x] **T4 — Test de cobertura de esquemas**
  - Test (rojo): `tests/unit/esquemas-coverage.test.ts` — 11/10/10/12/10 temas, `orden` 1..N, sin test/desarrollo para las nuevas.
  - Commit: `test(esquemas): assert topic coverage for 2026-2 subjects (refs #85)`
  - (Queda en rojo hasta T9; se commitea junto a T5 si se prefiere no dejar main rojo — la rama no se publica hasta Gate B.)

- [x] **T5 — Esquemas AAMD (11)** · `feat(esquemas): add AAMD study outlines T1-T11 (refs #85)`
- [x] **T6 — Esquemas IG (10)** · `feat(esquemas): add IG study outlines T1-T10 (refs #85)`
- [x] **T7 — Esquemas IAIC (10)** · `feat(esquemas): add IAIC study outlines T1-T10 (refs #85)`
- [x] **T8 — Esquemas SMPC (12)** · `feat(esquemas): add SMPC study outlines T1-T12 (refs #85)`
- [x] **T9 — Esquemas TE (10)** · `feat(esquemas): add TE study outlines T1-T10 (refs #85)`
  - Cada una: skill `add-esquema`, fuente `md/` (PDF si está roto), revisión contra la fuente, `npm run build`.

- [x] **T10 — Documentación**
  - `CLAUDE.md` + skill `add-asignatura`: mencionar el campo `periodo` y cómo cambiar el semestre actual.
  - Commit: `docs: document periodo field and current-semester switch (refs #85)`

## Verificación final (Gate B)

- [x] `astro check` sin errores
- [x] `npm test` en verde
- [x] `npm run build` + `npm run test:e2e` en verde (incl. axe)
- [x] Capturas de la portada (escritorio y móvil, claro/oscuro) y de un esquema por asignatura
- [x] Cada criterio de aceptación de `spec.md` comprobado
