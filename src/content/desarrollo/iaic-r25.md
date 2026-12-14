---
asignatura: "iaic"
id: "iaic-r25"
titulo: "Corta 3 · Aplicar acciones (recambio)"
kind: "desarrollo"
enunciado: "<p>Dado el problema:</p><p>Estado inicial: ¬Tener(recambio) ∧ ¬Puesto(recambio)</p><pre>Meta:           Puesto(recambio)</pre><pre>Poner(recambio):   Precond: Tener(recambio) ∧ ¬Puesto(recambio)\n                   Efectos: ¬Tener(recambio) ∧ Puesto(recambio)\nComprar(recambio): Precond: ¬Tener(recambio)\n                   Efectos: Tener(recambio)</pre><p>¿Qué acciones se pueden aplicar a partir del estado inicial? ¿Qué proposiciones definirían el estado resultante? (Responder en 10 líneas)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Extraordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 2
orden: 25
---

<p>Solo es aplicable Comprar(recambio): su precondición ¬Tener(recambio) se cumple. Poner no es aplicable porque exige Tener(recambio), que no está en el estado. Estado resultante: Comprar añade Tener(recambio) → Tener(recambio) ∧</p><p>¬Puesto(recambio).</p>
