---
asignatura: "iaic"
id: "iaic-r50"
titulo: "Problema 2 · Minimax y poda alfa-beta"
kind: "practico"
enunciado: "<p>Dado el árbol, opera con Minimax. P1: ¿Qué movimiento maximiza la recompensa que MAX puede obtener? P2: ¿Qué nodos se podan con poda alfa-beta? (Responder en 2 caras)</p><p><small>Raíz MAX · nivel MIN · nivel MAX · hojas.</small></p>"
figura: "figuras/iaic/recop-p33.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2023 · Ordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 50
---

<p>Propagación: izquierda: máx(3,2)=3 y máx(9,2)=9 → MIN=mín(3,9)=3. Derecha: máx(1,2)=2 y máx(9,2)=9 → MIN=mín(2,9)=2. Raíz MAX = máx(3,2)=3.</p><p>P1: MAX maximiza moviéndose al subárbol izquierdo (valor 3).</p><p>P2 (poda, izq→der): en el segundo nodo MAX de la izquierda, tras la hoja 9 (α=9 ≥ β=3) se poda su hoja 2; en el nodo MIN derecho, tras obtener 2 (β=2 ≤ α=3) se poda el último nodo MAX (hojas 9 y 2).</p>
