---
asignatura: "iaic"
id: "iaic-r30"
titulo: "Problema 2 · Ontología «Pizza»"
kind: "practico"
enunciado: "<p>Modela la conocida Pizza Ontology: la pizza tiene una base; la base puede ser de masa original o de masa de pan; la pizza tiene ingredientes; hay cinco tipos de ingredientes (tomate, queso, vegetales, carne y frutos del mar). Crea la ontología (conceptos, relaciones y atributos) y la instancia que modele una pizza margarita de masa de pan (masa de pan + tomate + queso). (Responder en 2 caras)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Extraordinaria · Modelo 1 (online) (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 30
---

<p>Clases: Pizza, Base (subclases MasaOriginal y MasaPan), Ingrediente (subclases Tomate, Queso, Vegetales, Carne, FrutosDelMar).</p><p>Relaciones: tieneBase (Pizza→Base) y tieneIngrediente (Pizza→Ingrediente). Instancia (margarita): Margarita rdf:type Pizza; tieneBase unaMasaPan (MasaPan); tieneIngrediente Tomate; tieneIngrediente Queso.</p>
