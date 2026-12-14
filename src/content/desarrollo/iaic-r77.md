---
asignatura: "iaic"
id: "iaic-r77"
titulo: "Problema 2 · Diseño de una ontología (alimentación de animales)"
kind: "practico"
enunciado: "<p>Modela una base de conocimiento sobre la alimentación de los animales: hay tres tipos (herbívoros, carnívoros y omnívoros); los carnívoros se alimentan de carne; los herbívoros, de vegetales; los omnívoros, de carne y vegetales; carne y vegetales son tipos de alimentos. Crea la ontología y las instancias que modelen que un conejo se alimenta de una lechuga, indicando sus clases. (Responder en desarrollo extenso)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2020 · Ordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 77
---

<p>Clases: Animal (subclases Herbívoro, Carnívoro, Omnívoro); Alimento (subclases Carne, Vegetal).</p><p>Relación: seAlimentaDe (Animal→Alimento): Carnívoro seAlimentaDe Carne; Herbívoro seAlimentaDe Vegetal; Omnívoro seAlimentaDe Carne y Vegetal.</p><p>Instancias: conejo rdf:type Herbívoro; lechuga rdf:type Vegetal; conejo seAlimentaDe lechuga.</p>
