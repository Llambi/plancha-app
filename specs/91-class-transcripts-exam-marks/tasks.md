# Tasks — Analizar las transcripciones de clase y marcar lo que cae en el examen

- **Issue**: #91
- **Plan**: ./plan.md

## Tareas

- [x] **T0 — Análisis de las transcripciones** (notas por asignatura, un commit por
      bloque de clases): `notas/{te,aamd,ig,iaic,smpc}.md`.
- [ ] **T1 — Estilo de la marca en el esquema**
  - Test (rojo): unit de contenido (toda marca lleva `title` con `(cNN)`).
  - Implementación: estilos `.examen` / `.ins` en `EsquemaTree.astro`.
  - Commit: `feat(esquemas): style exam marks (refs #91)`
- [ ] **T2 — Interruptor «Solo lo que cae en examen»**
  - Test (rojo): unit de `hasExamMarks`; e2e del interruptor en `/esquemas/smpc`.
  - Implementación: botón `aria-pressed` + CSS `:has()` en `esquemas/[asignatura].astro`.
  - Commit: `feat(esquemas): add exam-only filter (refs #91)`
- [ ] **T3 — Resumen del formato del examen por asignatura**
  - Implementación: campo `examen` en `asignaturas.ts` y `<details>` en la página.
  - Commit: `feat(esquemas): show exam format summary (refs #91)`
- [ ] **T4–T8 — Marcas y añadidos «(contado en clase)», una asignatura por commit**
      (SMPC, IAIC, TE, AAMD, IG), con la skill `add-esquema`.
  - Commit: `docs(esquemas): mark exam content for <SIGLA> (refs #91)`
- [ ] **T9 — Soluciones aprobadas por Hugo** (solo las aprobadas, con su cita).
  - Commit: `docs(test): add approved solutions from class (refs #91)`
- [ ] **T10 — Nombres en `fuente` de los desarrollos de IAIC** (solo con OK).

## Verificación final (Gate B)

- [ ] `astro check` sin errores
- [ ] `npm test` en verde
- [ ] `npm run build` + `npm run test:e2e` en verde
- [ ] Cada criterio de aceptación de `spec.md` comprobado
- [ ] grep de nombres vacío en `src/` y `specs/91-*`
