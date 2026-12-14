---
asignatura: "iaic"
id: "iaic-r17"
titulo: "Problema 2 · Ontología de obras literarias"
kind: "practico"
enunciado: "<p>Modela una base de conocimiento sobre autores de obras literarias: las personas viven en lugares; los autores escriben obras; las personas se casan con otra persona. Crea la ontología (conceptos y relaciones) y las instancias que modelen que Shakespeare escribió «Hamlet» y «Henry V», vivió en Stratford y se casó con Anne Hathaway. (Responder en 2 caras)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo C (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 17
---

<p>Clases: Persona (subclase Autor), Lugar, Obra.</p><p>Relaciones:      viveEn    (Persona→Lugar),    escribe (Autor→Obra),   casadoCon (Persona→Persona, simétrica).</p><p>Instancias: Shakespeare (Autor); Hamlet, HenryV (Obra); Stratford (Lugar); AnneHathaway (Persona).</p><p>Tripletas: Shakespeare escribe Hamlet · Shakespeare escribe HenryV · Shakespeare viveEn Stratford · Shakespeare casadoCon AnneHathaway.</p>
