---
asignatura: "iaic"
id: "iaic-r15"
titulo: "Corta 3 · ¿Qué algoritmo? (segmentación de clientes)"
kind: "desarrollo"
enunciado: "<p>Tenemos una base de datos con atributos de clientes (edad, sexo, nacionalidad, artículos favoritos, etc.) sin catalogar; queremos saber si tienen características en común para aplicar estrategias de marketing por grupos. ¿Qué algoritmo podríamos utilizar? Justifica. (Responder en 15 líneas)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo C (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 3
orden: 15
---

<p>Es aprendizaje no supervisado (datos sin etiqueta). Se usa clustering, p. ej. K-medias: agrupa los clientes por similitud (distancia euclídea) en k clústeres con su centroide-prototipo; cada grupo permite una estrategia de marketing adaptada.</p>
