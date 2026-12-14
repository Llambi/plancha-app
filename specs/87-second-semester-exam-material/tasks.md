# Tasks — Material de exámenes y diapositivas del 2º semestre 2026

- **Issue**: #87
- **Plan**: ./plan.md

## Tareas

- [ ] **T1 — Desarrollo con figura, fuente y apariciones**
  - Test (rojo): `tests/unit/desarrollo-schema.test.ts` (campos opcionales) + e2e figura visible.
  - Implementación: `config.ts` + `DesarrolloQuestion.astro` (`<div>` enunciado, figura vía `url()`).
  - Commit: `feat(desarrollo): support figure, source and appearances (refs #87)`
- [ ] **T2 — Panel de material del examen**
  - Test (rojo): `tests/unit/material-practica.test.ts` + `tests/e2e/material-practica.spec.ts`.
  - Implementación: `src/data/material-practica.ts`, `public/material/aamd/*.csv`, render en `practica/[asignatura].astro`.
  - Commit: `feat(practica): add exam material panel for AAMD (refs #87)`
- [ ] **T3 — Test de integridad de bancos 2º semestre**
  - Test: `tests/unit/second-semester-banks.test.ts` (ids únicos, `correct` en rango, sin «--»).
  - Commit: `test(content): add integrity checks for new banks (refs #87)`
- [ ] **T4 — TE: banco de test + casos prácticos** · `feat(content): add TE test bank and practical cases (refs #87)`
- [ ] **T5 — IAIC: recopilatorio 2020–2025 + figuras** · `feat(content): add IAIC past exams (refs #87)`
- [ ] **T6 — IAIC: ejercicios de repaso 2026** · `feat(content): add IAIC review exercises (refs #87)`
- [ ] **T7 — SMPC: banco de test de diapositivas** (según D8) · `feat(content): add SMPC slide quiz bank (refs #87)`
- [ ] **T8 — AAMD / SMPC exámenes** (según D1/D2) · `feat(content): add AAMD and SMPC 2026 exams (refs #87)`
- [ ] **T9 — Esquemas SMPC T7–T12 (+T1–T6 si falta algo)** · `docs(esquemas): complete SMPC outlines from slides (refs #87)`

## Verificación final (Gate B)

- [ ] `npm run check` y `npm run lint` sin errores
- [ ] `npm test` en verde
- [ ] `npm run build` + `npm run test:e2e` en verde
- [ ] Script de doble lectura: 0 diferencias con las fuentes
- [ ] Cada criterio de aceptación de `spec.md` comprobado
