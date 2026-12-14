---
asignatura: "iaic"
id: "iaic-r24"
titulo: "Corta 1 · Búsqueda informada vs no informada"
kind: "desarrollo"
enunciado: "<p>¿Qué diferencia hay entre la búsqueda no informada y la búsqueda informada? ¿Qué función determina la idoneidad de un estado en búsqueda informada? Describe de qué elementos depende. (Responder en 10 líneas)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Extraordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 2
orden: 24
---

<p>• No informada (ciega): no usa información del dominio (anchura, profundidad). Informada: usa una heurística h(s) que estima la cercanía a la meta y prioriza los nodos más prometedores.</p><p>• La idoneidad la da la función de evaluación f(s), que ordena la lista abierta.</p><p>• Depende del coste acumulado g(s) y/o de la heurística h(s): f=g (coste uniforme), f=h (avariciosa) o f=g+h (A*).</p>
