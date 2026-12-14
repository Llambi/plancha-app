---
asignatura: "iaic"
id: "iaic-r09"
titulo: "Corta 3 · Objetivo de un planificador (PDDL)"
kind: "desarrollo"
enunciado: "<p>¿Cuál es el objetivo de un planificador? ¿Por qué se dice que la planificación automática es independiente del dominio y qué ventaja tiene? ¿Qué lenguaje puede utilizarse para modelar un problema de planificación y qué ficheros se necesitan? (Responder en 20 líneas)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 3
orden: 9
---

<p>• Objetivo: encontrar un plan (secuencia de acciones) que lleve del estado inicial a la meta.</p><p>• Independiente del dominio: el motor no incorpora conocimiento del problema concreto; separa el algoritmo del modelo. Ventaja: un mismo planificador resuelve problemas distintos; el usuario solo modela.</p><p>• Lenguaje: PDDL. Ficheros: el de dominio (tipos, predicados y acciones con precondiciones y efectos) y el de problema (objetos, estado inicial, metas y métricas).</p>
