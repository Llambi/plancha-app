---
asignatura: "iaic"
id: "iaic-r67"
titulo: "Corta 1 · ¿Qué algoritmo? (rápido, no óptimo)"
kind: "desarrollo"
enunciado: "<p>Si tienes una heurística buena, quieres encontrar una solución a un problema de búsqueda con rapidez y no es importante que la solución sea óptima, ¿qué algoritmo usarías? Razona tu respuesta. (Responder en 15 líneas)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2021 · Ordinaria · Modelo D (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 67
---

<p>La búsqueda avariciosa (voraz / greedy best-first), con f(s) = h(s). Usa solo la heurística para ir directa hacia la meta, por lo que es rápida y suele encontrar una solución pronto, aunque no garantiza optimalidad (encaja con el enunciado: prima la rapidez sobre el óptimo).</p>
