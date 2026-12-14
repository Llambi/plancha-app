# Spec — Material de exámenes y diapositivas del 2º semestre 2026

- **Issue**: #87 · https://github.com/Llambi/plancha-app/issues/87
- **Estado**: borrador (pendiente de GATE A)
- **Autor**: Claude (para Hugo)
- **Fecha**: 2026-12-14

## Problema / necesidad

Las asignaturas del 2º semestre (aamd, ig, iaic, smpc, te) solo tienen esquemas.
Hugo ha añadido una carpeta `examenes/` por asignatura (exámenes de otros años y
ejercicios de repaso en pdf, docx, json, csv) y, en SMPC, `diapositivas/` de los
profesores. Hay que convertir ese material en práctica y usar las diapositivas
para completar esquemas.

## Inventario (fuente: `…/2026/2-Semestre/<Asignatura>/`)

| Asig. | Fichero                                             | Formato          | Contenido                                                                                                                         | ¿Solución?                                                                                                    |
| ----- | --------------------------------------------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| AAMD  | `examenes/Enunciado_2026_ModeloC.docx`              | docx             | 13 test + 6 desarrollo sobre el dataset                                                                                           | **No**                                                                                                        |
| AAMD  | `examenes/manufacturing_risk_assessment.csv`        | csv              | dataset 281 filas × ~200 variables (`risk_level` + sensores)                                                                      | —                                                                                                             |
| AAMD  | `examenes/predicciones_modelos_c.csv`               | csv              | 19 obs.: predicción de 3 modelos + clase real                                                                                     | —                                                                                                             |
| IG    | —                                                   | —                | sin carpeta de exámenes ni diapositivas                                                                                           | —                                                                                                             |
| IAIC  | `examenes/Recopilatorio_Examenes_IA_2020-2025.pdf`  | pdf 49 p.        | 20 modelos 2020–2025, enunciados con figura (20 figuras) y notas «↻» de repetición                                                | Sí, «resueltas a partir de la guía de estudio» (no oficial)                                                   |
| IAIC  | `examenes/Ejerciciosrepaso2026.pdf`                 | pdf 39 diap.     | ~12 ejercicios de repaso (prof.ª Elena Verdú): heurísticas, búsquedas, minimax, k-medias, RDF/OWL, Graphplan, matriz de confusión | Sí, en diapositivas sucesivas (mayormente gráfica)                                                            |
| IAIC  | `examenes/InteligenciaArtificial-2026-Modelo-A.pdf` | pdf 2 p.         | 5 problemas teóricos avanzados; se declara «material comunitario … no oficial»                                                    | **No**                                                                                                        |
| IAIC  | `examenes/examen ia 2026 MODELO C.docx`             | docx             | 6 preguntas + respuestas de alumno                                                                                                | Respuestas de alumno (no modelo)                                                                              |
| SMPC  | `examenes/examen_SMPC_junio_2026.pdf`               | pdf 3 p.         | 10 test + 1 desarrollo (3 apartados)                                                                                              | **No**                                                                                                        |
| SMPC  | `examenes/examen B 2026.docx`                       | docx             | 10 test + 1 desarrollo                                                                                                            | **No**                                                                                                        |
| SMPC  | `diapositivas/*.html` (19)                          | html interactivo | Temas 1–12, Repasos T1–T3/T1–T10/T1–T12, Actividades 1–3, LAB                                                                     | Incluyen **345 preguntas de quiz (301 únicas) con solución y explicación** (12 marcadas «Banco oficial UNIR») |
| TE    | `examenes/Tecnologias_emergentes_2026.json`         | json             | 187 test (ids 2023–2026 + 90 «REP»), con explicación                                                                              | Sí (`correct_answer`)                                                                                         |
| TE    | `examenes/Repaso Test Examen.pdf`                   | pdf (Kahoot)     | 20 test                                                                                                                           | Sí (✓ en el PDF)                                                                                              |
| TE    | `examenes/Examen_30062026.docx`                     | docx             | 20 test + caso práctico con respuesta en 1ª persona                                                                               | Parcial: 18 marcadas con «--»                                                                                 |
| TE    | `examenes/Repaso Caso Práctico.pdf` / `… 2.pdf`     | pdf              | 2 casos prácticos del profesor                                                                                                    | Sí (solución del profesor)                                                                                    |
| TE    | `examenes/Examen.pdf`                               | pdf              | estructura e instrucciones del examen                                                                                             | sin preguntas                                                                                                 |

## Resultado esperado

Prácticas de test y desarrollo para iaic, smpc y te (y aamd si se resuelven sus
soluciones), material del examen de AAMD accesible desde su práctica, y esquemas
SMPC T7–T12 completados con las diapositivas.

## Criterios de aceptación

1. **Dado** cualquier pregunta añadida, **cuando** se compara con su fuente por
   script, **entonces** enunciado, opciones (en su orden) y respuesta coinciden
   carácter a carácter (salvo los marcadores de solución acordados, p. ej. «--»).
2. **Dada** una pregunta sin solución en el material, **entonces** no entra en
   ningún banco de test y figura en la lista de dudas.
3. **Dado** un enunciado repetido idéntico en varias fuentes, **entonces** aparece
   una sola vez, con `apariciones` si procede.
4. **Dada** la práctica de AAMD, **cuando** se abre, **entonces** se puede
   consultar/descargar el dataset y las predicciones junto a las preguntas.
5. **Dado** un ejercicio con figura, **cuando** se muestra, **entonces** la figura
   aparece con el enunciado.
6. **Dados** los esquemas SMPC tocados, **entonces** solo se añaden contenidos de
   las diapositivas que no estaban, sin contradecir el temario.
7. `check`, `lint`, `unit`, `build` y `e2e` en verde.

## Alcance

- Incluye: bancos `test/iaic|smpc|te(.yaml)` (+ `aamd` según dudas), desarrollo
  de iaic/smpc/te/aamd, figuras, panel de material de AAMD, esquemas SMPC.
- **No-objetivos**: IG (no hay material nuevo); actividades/LAB de SMPC (no son
  temario); corregir erratas o deducir soluciones; rediseño de componentes.

## Impacto en el contenido / constitución

Toca `src/content/test`, `desarrollo` y `esquemas`. Se aplica
`.claude/rules/contenido-examenes-y-temarios.md`: verbatim, opciones en orden
original, sin soluciones inventadas, doble lectura por script.

## Dudas abiertas

Ver la sección «Dudas para Hugo» de `plan.md`.
