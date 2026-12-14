---
asignatura: "iaic"
id: "iaic-r08"
titulo: "Corta 2 · Forma Normal Conjuntiva (FNC)"
kind: "desarrollo"
enunciado: "<p>¿Está la siguiente fórmula lógica expresada en forma normal conjuntiva? ¿Qué ventaja tiene expresar las fórmulas en FNC? Razona tus respuestas. Fórmula: p AND (s OR t) AND (p OR q AND t) AND (s OR p). (Responder en 10 líneas)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 2
orden: 8
---

<p>No está en FNC. La FNC es una conjunción (AND) de cláusulas, y cada cláusula es una disyunción (OR) pura de literales. La cláusula (p OR q AND t) contiene un AND dentro, así que no es una disyunción pura → no está en FNC.</p><p>Ventaja: es una forma estándar y estructurada; permite aplicar directamente resolutores SAT (DPLL, propagación unitaria). Toda fórmula proposicional puede transformarse a FNC.</p>
