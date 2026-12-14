---
asignatura: "iaic"
id: "iaic-r13"
titulo: "Corta 1 · Heurística admisible (A* / avariciosa)"
kind: "desarrollo"
enunciado: "<p>Define cuándo una heurística es admisible. La figura muestra un árbol de búsqueda parcial. Justifica si la heurística es admisible o no. ¿Hay garantía de óptimo si se aplica A*? ¿y si se aplica búsqueda avariciosa? (Responder en 15 líneas)</p><p><small>G es la meta · números en flechas = coste real · junto a estados = h.</small></p>"
figura: "figuras/iaic/recop-p10.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo C (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 13
---

<p>Admisible = h(s) nunca sobreestima el coste real al mejor camino hasta la meta.</p><p>• B: h=1 = real 1 ✓. A: h=2 ≤ real(A→B→G)=3 ✓. D: h=2 ≤ real(D→G)=3 ✓. C: h=4 = real mínimo (C→D→G=4) ✓.</p><p>Sí es admisible (ningún nodo sobreestima). Por tanto A* sí garantiza la solución óptima. La búsqueda avariciosa no la garantiza (solo usa h, no el coste acumulado g).</p>
