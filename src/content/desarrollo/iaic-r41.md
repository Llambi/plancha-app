---
asignatura: "iaic"
id: "iaic-r41"
titulo: "Corta 1 · Heurística admisible (A* / avariciosa)"
kind: "desarrollo"
enunciado: "<p>La figura muestra un árbol de búsqueda parcial. Justifica si la heurística es admisible o no. ¿Hay garantía de óptimo con A*? ¿Y con búsqueda avariciosa? (Responder en 15 líneas)</p><p><small>Figura reconstruida a partir de los datos del enunciado (no estaba embebida en el archivo original): A→B coste 2, A→C coste 1, B→G coste 1, C→D coste 1, D→G coste 3.</small></p>"
figura: "figuras/iaic/recop-p27.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2024 · Ordinaria · Modelo C (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 2
orden: 41
---

<p>• A: h=2 ≤ real(A→B→G)=3 ✓. B: h=1 = real 1 ✓. C: h=4 = real(C→D→G)=4 ✓. D: h=4 &gt; real(D→G)=3 → sobreestima.</p><p>No es admisible (falla D). Por tanto A* no garantiza la solución óptima y la búsqueda avariciosa tampoco (nunca lo garantiza).</p>
