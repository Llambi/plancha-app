---
asignatura: "iaic"
id: "iaic-r58"
titulo: "Problema 2 · Matriz de confusión con 3 clases"
kind: "practico"
enunciado: "<p>Modelo ID3; matriz de confusión de 3 clases (Feliz / Triste / Neutro):</p><table><tr><td>clasif. →</td><td>a</td><td>b</td><td>c</td></tr><tr><td>a = Feliz</td><td>8</td><td>2</td><td>0</td></tr><tr><td>b = Triste</td><td>1</td><td>6</td><td>2</td></tr><tr><td>c = Neutro</td><td>0</td><td>2</td><td>9</td></tr></table><p>P1: ¿cuántas de 'Feliz' bien clasificadas? P2: ¿cuántas de 'Feliz' como 'Triste'? P3: TP Rate de 'Triste'. P4: FP Rate de 'Triste'. P5: precisión de 'Triste'. (Responder en 1 cara)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2023 · Extraordinaria · Modelo A (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 58
---

<p>Para 'Triste' (fila/columna b): TP=6; FN=1+2=3; FP=2+2=4; TN=30−9−10+6=17 (total=30).</p><p>P1: 8 (celda a,a). P2: 2 (celda a,b).</p><p>P3: TP Rate(Triste)=6/(6+3)=6/9 ≈ 0,667. P4: FP Rate=4/(4+17)=4/21 ≈ 0,190. P5: Precisión=6/(6+4)=0,60.</p>
