---
asignatura: "iaic"
id: "iaic-r35"
titulo: "Problema 2 · Ontología de hostelería"
kind: "practico"
enunciado: "<p>Modela una base de conocimiento sobre hostelería: los alojamientos pueden ser hostales u hoteles; los servicios de restauración, bares o restaurantes; un camarero trabaja en un servicio de restauración; un cocinero en un restaurante; un recepcionista en un alojamiento. Crea la ontología y las instancias: María es cocinera y trabaja en el restaurante «Casa Paco»; Luis es camarero en el mismo restaurante; Paula es recepcionista del hotel «La Perla». (Responder en 2 caras)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2024 · Ordinaria · Modelo A (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 35
---

<p>Clases: Alojamiento (subclases Hostal, Hotel); ServicioRestauración (subclases Bar, Restaurante); Empleado (subclases Camarero, Cocinero, Recepcionista). Relaciones: trabajaEn — Camarero→ServicioRestauración, Cocinero→Restaurante, Recepcionista→Alojamiento.</p><p>Instancias: CasaPaco (Restaurante), LaPerla (Hotel), María (Cocinero), Luis (Camarero), Paula (Recepcionista).</p><p>Tripletas: María trabajaEn CasaPaco · Luis trabajaEn CasaPaco · Paula trabajaEn LaPerla.</p>
