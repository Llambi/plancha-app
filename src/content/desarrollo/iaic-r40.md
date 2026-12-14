---
asignatura: "iaic"
id: "iaic-r40"
titulo: "Problema 2 · Ontología de películas"
kind: "practico"
enunciado: "<p>Modela: las películas pertenecen a géneros y se estrenan en un año; los actores actúan en películas; los directores dirigen películas; actores y directores tienen nacionalidad. Crea la ontología y las instancias: Alfred Hitchcock dirigió «Psicosis» (1960, suspense), protagonizada por Anthony Perkins y Vera Miles (estadounidenses); Hitchcock tiene doble nacionalidad británica y estadounidense. (Responder en 2 caras)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2024 · Ordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 40
---

<p>Clases: Película, Género, Persona (subclases Actor, Director), País.</p><p>Relaciones/atributos: perteneceAGénero (Película→Género), añoEstreno (atributo de Película), actúaEn (Actor→Película), dirige (Director→Película), tieneNacionalidad (Persona→País).</p><p>Instancias: Psicosis (Película, añoEstreno 1960, perteneceAGénero Suspense); Hitchcock (Director) dirige Psicosis; AnthonyPerkins y VeraMiles (Actor) actúanEn Psicosis.</p><p>Nacionalidades: AnthonyPerkins y VeraMiles tieneNacionalidad EEUU; Hitchcock tieneNacionalidad ReinoUnido y EEUU (doble).</p>
