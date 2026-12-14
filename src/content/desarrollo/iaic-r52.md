---
asignatura: "iaic"
id: "iaic-r52"
titulo: "Problema 1 · A* sobre un grafo (A → Z)"
kind: "practico"
enunciado: "<p>Aplica A* al grafo. A es el nodo inicial y Z el único nodo meta. Cada arco lleva su coste real y en cada nodo aparece su valor heurístico. Indica las listas ABIERTA y CERRADA en cada iteración. (Responder en 4 caras)</p><p><small>En cada caja: valor heurístico h del nodo; en las flechas, el coste real.</small></p>"
figura: "figuras/iaic/recop-p36.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2023 · Ordinaria · Modelo D (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 52
---

<p>Se expande siempre el nodo de menor f = g + h. Resumen de la expansión: A(80) → C(70), D(75), E(85), B(94); tras expandir D se alcanza F con g=20; por E mejora H (g=45) y F (g=18); por B mejora F (g=9) y, a través de F, H (g=39).</p><p>Camino de menor coste real: A → B → F → H → Z, coste 4+5+30+2 = 41.</p><p>Atención — optimalidad: la heurística no es admisible (sobreestima; p. ej. h(B)=90 ≫ coste real B→Z=37 y h(A)=80 &gt; 41). Como A* solo garantiza el óptimo con heurística admisible, según el orden de empate podría devolver una ruta peor (p. ej. A→E→H→Z = 47); el óptimo real es 41.</p>
