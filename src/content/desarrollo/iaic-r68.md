---
asignatura: "iaic"
id: "iaic-r68"
titulo: "Corta 2 · Aplicar acciones (tarta)"
kind: "desarrollo"
enunciado: "<p>Dado el problema:</p><p>Estado inicial: ¬Tener(tarta) ∧ Comida(tarta)</p><pre>Meta:           Tener(tarta) ∧ Comida(tarta)</pre><pre>Comer(tarta):   Precond: Tener(tarta)            Efectos: ¬Tener(tarta) ∧ Comida(tarta)\nHornear(tarta): Precond: ¬Tener(tarta)           Efectos: Tener(tarta)</pre><p>¿Qué acciones se pueden aplicar a partir del estado inicial? ¿Qué proposiciones definirían el estado resultante? Razona. (Responder en 15 líneas)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2021 · Ordinaria · Modelo D (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 68
---

<p>Solo es aplicable Hornear(tarta): su precondición ¬Tener(tarta) se cumple. Comer no es aplicable porque exige Tener(tarta).</p><p>Estado resultante: Hornear añade Tener(tarta) → Tener(tarta) ∧ Comida(tarta). Justo coincide con la meta, así que se alcanza el objetivo.</p>
