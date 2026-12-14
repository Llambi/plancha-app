---
asignatura: "iaic"
id: "iaic-r31"
titulo: "Corta 1 · Heurística admisible (A* / avariciosa)"
kind: "desarrollo"
enunciado: "<p>Define cuándo una heurística es admisible. La figura muestra un árbol de búsqueda parcial. Justifica si la heurística es admisible o no. ¿Hay garantía de óptimo con A*? ¿Y con búsqueda avariciosa? (Responder en 15 líneas)</p><p><small>G es la meta · números en flechas = coste real · junto a estados = h.</small></p>"
figura: "figuras/iaic/recop-p21.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2024 · Ordinaria · Modelo A (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 31
---

<p>Admisible = h(s) nunca sobreestima el coste real al estado meta.</p><p>• B: h=1=1 ✓. A: h=2 ≤ real(A→B→G)=3 ✓. E: h=1=real(E→G)=1 ✓. D: h=2 ≤ real(D→G)=3 ✓. C: h=3 = real mínimo (C→E→G=3) ✓.</p><p>Sí es admisible → A* garantiza la solución óptima. La búsqueda avariciosa no la garantiza.</p>
