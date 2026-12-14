---
asignatura: "iaic"
id: "iaic-r01"
titulo: "Corta 1 · Heurística admisible (A* / avariciosa)"
kind: "desarrollo"
enunciado: "<p>La figura muestra un árbol de búsqueda parcial de un problema dado. Justifica si la heurística que se visualiza en la figura es admisible o no. ¿Hay garantía de que la solución sea óptima si se aplica A* para encontrar el camino desde un estado inicial hasta la meta? ¿y si se aplica búsqueda avariciosa? (Responder en 15 líneas)</p><p><small>G es la meta · números en las flechas = coste real · junto a cada estado, su heurística h.</small></p>"
figura: "figuras/iaic/recop-p02.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo A (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 1
---

<p>Una heurística es admisible si nunca sobreestima el coste real al estado meta más próximo (h(s) ≤ coste óptimo s→G).</p><p>• B: h=1 = real(B→G)=1 ✓. A: h=2 ≤ real(A→B→G)=3 ✓. D: h=2 ≤ real(D→G)=3 ✓.</p><p>• E: h=2 &gt; real(E→G)=1 y C: h=4 &gt; real(C→E→G)=3 → sobreestiman.</p><p>No es admisible (basta con que falle un nodo). Por tanto A* no garantiza la solución óptima (solo lo hace con heurística admisible). La búsqueda avariciosa (f = h) nunca garantiza optimalidad.</p>
