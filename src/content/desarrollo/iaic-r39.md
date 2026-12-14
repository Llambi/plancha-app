---
asignatura: "iaic"
id: "iaic-r39"
titulo: "Problema 1 · Árboles de decisión: «Jugar al aire libre» (ID3, Quinlan)"
kind: "practico"
enunciado: "<p>Árbol de decisión generado con ID3 (Weka) para decidir si se juega al aire libre (atributos: outlook, temperature, humidity, windy; 14 instancias):</p><pre>Id3\noutlook = sunny\n| humidity = high: no\n| humidity = normal: yes\noutlook = overcast: yes\noutlook = rainy\n| windy = TRUE: no\n| windy = FALSE: yes</pre><pre>=== Confusion Matrix ===\n a b   &lt;-- classified as\n 8 1 | a = yes\n 1 4 | b = no</pre><p>P1: día con windy=TRUE, humidity=normal, temperature=mild, outlook=sunny → ¿qué decisión? P2: ¿es «temperature» relevante en el modelo? P3: de la clase «no», ¿cuántas bien y mal clasificadas? P4: TP Rate de «yes». P5: TP Rate de «no». P6: FP Rate de «yes». P7: precisión de «yes». (Responder en 2 caras)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2024 · Ordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 39
---

<p>P1: outlook=sunny → humidity=normal → yes (se juega). (temperature no influye en esa rama.)</p><p>P2: No es relevante: «temperature» no aparece en el árbol; ID3 no lo seleccionó porque no aporta ganancia de información útil.</p><p>P3: de la fila «no»: bien clasificadas (b,b)=4; mal clasificadas (b,a)=1. P4: TP Rate(yes) = 8/(8+1) = 8/9 ≈ 0,889. P5: TP Rate(no) = 4/(4+1) = 0,80. P6: FP Rate(yes) = FP/(FP+TN) = 1/(1+4) = 0,20. P7: Precisión(yes) = 8/(8+1) = 8/9 ≈ 0,889.</p>
