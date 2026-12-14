---
asignatura: "iaic"
id: "iaic-r65"
titulo: "Corta 2 · TP Rate vs Precisión (enfermedad grave)"
kind: "desarrollo"
enunciado: "<p>En un problema de clasificación, ¿a qué se refiere la tasa de verdaderos positivos? ¿y la precisión? Si usas un algoritmo para predecir si un paciente es positivo en una enfermedad grave, ¿cuál de las dos métricas intentarías optimizar? Justifica. (Responder en 18 líneas)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2021 · Ordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 65
---

<p>• Tasa de verdaderos positivos (sensibilidad): de los pacientes realmente enfermos, qué proporción detecta el modelo.</p><p>• Precisión: de los que el modelo marca como enfermos, qué proporción lo está de verdad.</p><p>• Qué optimizar: en una enfermedad grave conviene maximizar la tasa de verdaderos positivos (recall): es crítico no dejar enfermos sin detectar (minimizar falsos negativos), aunque suban las falsas alarmas.</p>
