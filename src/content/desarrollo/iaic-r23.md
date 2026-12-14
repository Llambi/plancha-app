---
asignatura: "iaic"
id: "iaic-r23"
titulo: "Corta · RDF"
kind: "desarrollo"
enunciado: "<p>¿Cómo expresarías con RDF la siguiente sentencia? «La prima de Juan es María, quien también es prima de Luis». (Responder en 15 líneas)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Extraordinaria · Modelo A (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 3
orden: 23
---

<p>Tripletas: Juan — tienePrima — María y Luis — tienePrima — María.</p><p>Con tipos: Juan, Luis y María rdf:type Persona; tienePrima como owl:ObjectProperty con dominio y rango Persona (propiedad simétrica).</p>
