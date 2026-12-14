---
asignatura: "iaic"
id: "iaic-r36"
titulo: "Corta 1 · Heurística admisible y consistente"
kind: "desarrollo"
enunciado: "<p>Define cuándo una heurística es admisible y cuándo es consistente. Justifica con la figura si es admisible y si es consistente. ¿Hay garantía de óptimo con A*? ¿Y con búsqueda avariciosa? (Responder en 1 cara)</p><p><small>G es la meta · números en flechas = coste real · junto a estados = h.</small></p>"
figura: "figuras/iaic/recop-p24.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2024 · Ordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 36
---

<p>Admisible: h(s) no sobreestima el coste real. Consistente: h(s) ≤ c(s,s') + h(s') en cada arco.</p><p>• Admisible: B h=2 = real(B→E→G)=2; A h=3 = real mínimo (A→B→E→G=3); C h=2 ≤ 3; D h=1 ≤ 2; E h=1=1 ✓ todos.</p><p>• Consistente: A→B: 3 ≤ 1+2 ✓; A→C: 3 ≤ 1+2 ✓; A→D: 3 ≤ 2+1 ✓; B→E: 2 ≤ 1+1 ✓; resto ✓.</p><p>Es admisible y consistente → A* garantiza el óptimo; la búsqueda avariciosa no.</p>
