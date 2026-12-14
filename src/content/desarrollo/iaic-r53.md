---
asignatura: "iaic"
id: "iaic-r53"
titulo: "Problema 2 · Matriz de confusión con 3 clases"
kind: "practico"
enunciado: "<p>Modelo ID3; matriz de confusión de 3 clases (Soft / Hard / None):</p><table><tr><td>clasif. →</td><td>a</td><td>b</td><td>c</td></tr><tr><td>a = Soft</td><td>8</td><td>0</td><td>0</td></tr><tr><td>b = Hard</td><td>1</td><td>5</td><td>2</td></tr><tr><td>c = None</td><td>0</td><td>2</td><td>7</td></tr></table><p>P1: ¿cuántas de 'None' bien clasificadas como 'None'? P2: ¿cuántas de 'None' como 'Soft'? P3: TP Rate de 'None'. P4: FP Rate de 'None'. P5: precisión de 'None'. (Responder en 1 cara)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2023 · Ordinaria · Modelo D (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 53
---

<p>Para 'None' (fila/columna c): TP=7; FN = resto de la fila c = 0+2 = 2; FP = resto de la columna c = 0+2 = 2; TN = 25 − 9 − 9 + 7 = 14 (total = 25).</p><p>P1: 7. P2: 0 (celda c,a).</p><p>P3: TP Rate = 7/(7+2) = 7/9 ≈ 0,778. P4: FP Rate = 2/(2+14) = 0,125. P5: Precisión = 7/(7+2) = 7/9 ≈ 0,778.</p>
