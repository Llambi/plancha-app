# Tasks — Analizar las transcripciones de clase y marcar lo que cae en el examen

- **Issue**: #91
- **Plan**: ./plan.md

## Tareas

- [x] **T0 — Análisis de las transcripciones** (notas por asignatura, un commit por
      bloque de clases): `notas/{te,aamd,ig,iaic,smpc}.md`.
- [x] **T1 — Estilo de la marca en el esquema** (`.examen`, `.ins`, `.nocae`).
- [x] **T2 — Interruptor «Solo lo que cae en examen»**.
- [x] **T3 — Resumen del formato del examen por asignatura**.
- [x] **T4–T8 — Marcas y añadidos «(contado en clase)», una asignatura por commit**
      (SMPC, IAIC, TE, AAMD, IG).
- [x] **T9 — Soluciones aprobadas** (SMPC junio y B sin la 7 de B; TE 30/06: 02, 04
      y 12), con su cita. La 16 de TE no se inserta: le falta el enunciado.
- [x] **T10 — Nombres en `fuente` de los desarrollos de IAIC** → «la profesora».
- [x] **T11 — Pistas de clase en desarrollos sin respuesta modelo** (`notaClase`):
      SMPC junio, SMPC B e IAIC Modelo C Q2.
- [x] **T12 — Casos contados en clase como desarrollos** (4 de SMPC, baloncesto de TE).
- [x] **T13 — Tests resueltos en clase que faltaban**: el test del T12 de SMPC ya está
      en el banco y coincide; IAIC no tiene banco de test.
- [ ] **T14 — Marcas «cae» en el banco de test**: preparado en `marcas-banco-test.md`.

## Verificación final (Gate B)

- [ ] `astro check` sin errores
- [ ] `npm test` en verde
- [ ] `npm run build` + `npm run test:e2e` en verde
- [ ] Cada criterio de aceptación de `spec.md` comprobado
- [ ] grep de nombres vacío en `src/` y `specs/91-*`
