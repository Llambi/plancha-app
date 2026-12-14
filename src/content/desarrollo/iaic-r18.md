---
asignatura: "iaic"
id: "iaic-r18"
titulo: "Corta 1 · Describe el algoritmo A*"
kind: "desarrollo"
enunciado: "<p>Describe el algoritmo A*: ¿A qué familia pertenece? ¿Qué diferencia fundamental existe con la búsqueda en anchura o en profundidad? ¿Qué considera A* para evaluar un nodo? ¿Cuándo es óptimo? ¿Qué condición se tiene que dar en todos los estados para que sea óptimo? (Responder en 20 líneas)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo E (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 2
orden: 18
---

<p>• Familia: búsqueda informada o heurística, del tipo «primero el mejor» (best-first).</p><p>• Diferencia con anchura/profundidad: estas son no informadas; A* usa una heurística para priorizar los nodos más prometedores.</p><p>• Evalúa con f(s) = g(s) + h(s): coste real acumulado (g) más estimación a la meta (h); expande el de menor f.</p><p>• Es óptimo si la heurística es admisible (en grafo, además consistente).</p><p>• Condición en todos los estados: h(s) ≤ coste real al estado meta (no sobreestimar en ninguno).</p>
