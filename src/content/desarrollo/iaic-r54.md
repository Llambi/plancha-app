---
asignatura: "iaic"
id: "iaic-r54"
titulo: "Corta 1 · Heurística admisible y consistente"
kind: "desarrollo"
enunciado: "<p>Define cuándo una heurística es admisible y cuándo consistente. Con la figura, justifica si es admisible y si es consistente. ¿Hay garantía de óptimo con A*? ¿Y con avariciosa? (Responder en 1 cara)</p><p><small>G es la meta · números en flechas = coste real · junto a estados = h.</small></p>"
figura: "figuras/iaic/recop-p37.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2023 · Extraordinaria · Modelo A (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 54
---

<p>Admisible: E h=1=1; B h=1 ≤ real(B→E→G)=2; C h=2 ≤ 3; D h=1 ≤ 2; A h=4 = real mínimo (4). Todos cumplen → es admisible.</p><p>Consistente: en A→B, h(A)=4 ≤ c+h(B)=2+1=3 es falso → no es consistente. (Es un caso de heurística admisible pero no consistente.)</p><p>Al ser admisible, A* garantiza la solución óptima; la búsqueda avariciosa no.</p>
