# Spec — AAMD: añadir la guía «Las 40 ideas» del profesor y completar los esquemas

- **Issue**: #89 · https://github.com/Llambi/plancha-app/issues/89
- **Estado**: borrador
- **Autor**: Hugo (con Claude)
- **Fecha**: 2026-12-15

## Problema / necesidad

El profesor de AAMD ha publicado una guía oficial, «Las 40 ideas que hay que saber»
(PDF de 5 páginas, temas 1–10). No está en la app, y varias ideas que la guía marca
como clave (sus «Ojo», los cálculos, lo «Contado en clase») faltan o están poco
destacadas en los esquemas `aamd-t1..t10`. El test del examen **penaliza los fallos**.

## Resultado esperado

1. La guía está en la app, **verbatim**, como primera sección del esquema de AAMD,
   con cada «Dónde» enlazando al tema citado.
2. Los esquemas `aamd-t3..t10` cubren los huecos de la tabla de abajo. Lo que viene
   solo de la guía o de clase se etiqueta como tal («Guía del profesor», «Contado en
   clase»); nada contradice el temario.
3. Las 13 soluciones calculadas del test de AAMD quedan revisadas frente a la guía
   (enunciados y opciones inmutables).

## Análisis de huecos (guía vs esquemas)

Cubiertas sin cambios: ideas 1, 2, 3, 5, 7, 10, 12, 14, 15, 16, 19, 21, 22, 28, 29,
30, 31, 36, 37, 38, 40.

| Idea                           | Estado en el esquema                | Qué falta                                                                                                                                                                 |
| ------------------------------ | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4 Tipos de atributos           | T3, completo                        | Truco «¿tiene sentido ordenar / restar?»                                                                                                                                  |
| 6 Media vs mediana             | T3, sin el «Ojo»                    | Ojo: la desviación típica es dispersión, no tendencia central                                                                                                             |
| 8 Asimetría y transformaciones | **Hueco**                           | Log para cola a la derecha; transformaciones lineales no cambian forma ni r, las no lineales sí; **coeficiente de asimetría (Contado en clase)**                          |
| 9 Pearson                      | T3, parcial                         | r ≈ 0 = sin relación **lineal**; Ojo: no prueba ausencia de relación ni inutilidad                                                                                        |
| 11 Gráficos                    | T3                                  | El boxplot muestra también los atípicos                                                                                                                                   |
| 13 Varianza explicada          | T3, **impreciso** («suma de λ = %») | % = λ / Σλ; sumar en orden hasta el umbral; Ojo: varianza **acumulada**                                                                                                   |
| 17 Leer un árbol               | **Hueco**                           | Recorrido raíz→hoja; hoja = clase mayoritaria y proporción como probabilidad (scikit-learn); Ojo rama «condición cierta»                                                  |
| 18 Sobreajuste y tamaño        | T4, parcial                         | Curva entrenamiento sube siempre, validación cruzada sube-máximo-baja; **profundidad = máximo en validación**                                                             |
| 20 Matriz de confusión         | T5                                  | Ojo: filas = ¿real o predicha?; FN entra en el recall                                                                                                                     |
| 23 Métricas numéricas          | T5                                  | El RMSE penaliza más los errores grandes                                                                                                                                  |
| 24 Kappa                       | T5, solo fórmula                    | Cómo calcular Po (diagonal/total) y Pe (Σ fila/n · columna/n)                                                                                                             |
| 25 ROC/AUC                     | T5, discrepancia                    | El temario dice «sensibilidad contra la especificidad»; la guía, «frente a **1 − especificidad**» (eje X habitual). AUC en **test**, no en entrenamiento; Ojo sobreajuste |
| 26 Árbol → reglas              | T6, parcial                         | Cada camino raíz→hoja es una regla; Ojo sentido de cada rama (≤ / >)                                                                                                      |
| 27 Soporte/confianza           | T6                                  | Fórmula explícita de la confianza; confianza ≥ soporte                                                                                                                    |
| 32 Backpropagation             | T7                                  | Ojo: ajusta pesos; no cambia capas ni poda neuronas                                                                                                                       |
| 33 RNN                         | T7                                  | No se limitan a series temporales numéricas                                                                                                                               |
| 34 Bayes                       | T8, sin el test diagnóstico         | P(positivo) por probabilidad total; Ojo P(pos\|enf) ≠ P(enf\|pos) y efecto de la prevalencia baja                                                                         |
| 35 Naive Bayes                 | T8                                  | No supone clases equiprobables ni atributos normales                                                                                                                      |
| 39 Dendrograma                 | T10, parcial                        | Altura = distancia de fusión; regla de corte para k grupos; **enlace de Ward (Contado en clase**; en el temario solo aparece `linkage(X, method='ward')` sin explicar)    |

Otras observaciones:

- **Tema 11 (minería de textos / NLP)**: la guía no lo menciona. Posible fuera de
  examen; **no se borra nada**, solo se informa.
- La guía remite a páginas del «PDF del temario completo (286 páginas)», que no está
  en la carpeta de AAMD (solo hay PDFs por tema): las páginas se copian tal cual.
- El temario escribe «dendograma» y la guía «dendrograma»: cada texto se deja como
  está en su fuente.

## Revisión del test frente a la guía

Recalculado sobre `manufacturing_risk_assessment.csv` (scikit-learn, 70/30,
`random_state=1`):

- **P1 outliers** (`motor_current_amp`): criterio IQR (Q1 = 16, Q3 = 29, IQR = 13,
  límites −3,5 y 48,5) → 100, 55 y 90 son atípicos; 32, 41 y 5 no. Coincide con la
  solución (opción A). **Sin conflicto.**
- **P2 (excluida)**: con IQR×1,5 salen 12 atípicos (con ×3, 3); ninguna opción
  (0, 24, 17, 141) coincide. Sigue excluida.
- **P10–P14 poda**: la validación cruzada (cv=5) por `max_depth` 1–20 tiene su
  máximo en profundidad **7** (0,562), que es justo el criterio de la idea 18; con
  ella salen 0,73 / 0,08 / 0,65 / 0 / 0,061, las soluciones publicadas. **Sin
  conflicto.**
- P4–P9 no dependen de criterios de la guía.

## Criterios de aceptación

1. **Dado** el esquema de AAMD, **cuando** lo abro, **entonces** la primera sección es
   la guía con el texto exacto del PDF (40 ideas + «Cómo usar esta guía»).
2. **Dado** un «Dónde: Tema N…», **cuando** lo pulso, **entonces** salto a la sección `#TN`
   del mismo esquema.
3. **Dada** la tabla de huecos, **cuando** reviso `aamd-t3..t10`, **entonces** cada hueco
   está cubierto y etiquetado por origen, sin borrar texto del temario.
4. **Dada** la práctica de AAMD, **cuando** la abro, **entonces** test, desarrollo y
   «Material del examen» siguen igual (el test no cambia).

## Alcance

- Incluye: nuevo esquema `aamd-t0` (guía), ampliaciones en `aamd-t3..t10`, tests.
- **No-objetivos**: tocar el banco de test o los desarrollos; borrar o reescribir T11;
  generalizar la colección `guia`.

## Impacto en el contenido / constitución

- Sí toca `src/content/esquemas/`. La guía se transcribe **verbatim** (solo se unen
  las líneas y palabras partidas por el PDF; negritas y cursivas como en el original),
  con doble lectura contra el PDF. Las ampliaciones de esquemas siguen la skill
  `add-esquema` y no contradicen el temario.

## Dudas abiertas

Ver `plan.md` § Dudas para Hugo.
