---
asignatura: "iaic"
id: "iaic-r07"
titulo: "Corta 1 · Heurística admisible y consistente"
kind: "desarrollo"
enunciado: "<p>Define cuándo una heurística es admisible y cuándo es consistente. La figura muestra un árbol de búsqueda parcial. Justifica si la heurística es admisible o no, y si es consistente o no. ¿Hay garantía de óptimo con A*? ¿Y con búsqueda avariciosa? Razona tus respuestas. (Responder en 1 cara)</p><p><small>G es la meta · números en flechas = coste real · junto a estados = h.</small></p>"
figura: "figuras/iaic/recop-p06.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 2
orden: 7
---

<p>Admisible: h(s) nunca sobreestima el coste real al mejor camino hasta la meta. Consistente: h(s) ≤ c(s,s') + h(s') para todo sucesor (consistente ⇒ admisible).</p><p>• E: h=1 = real 1 ✓. B: h=3 &gt; real(B→E→G)=2 → sobreestima.</p><p>No es admisible (falla B) y, por tanto, tampoco consistente (además A→C: 4 ≤ 1+2=3 es falso).</p><p>En consecuencia A* no garantiza el óptimo y la búsqueda avariciosa tampoco (nunca lo garantiza).</p>
