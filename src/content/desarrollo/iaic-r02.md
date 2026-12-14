---
asignatura: "iaic"
id: "iaic-r02"
titulo: "Corta 2 · Matriz de confusión (ID3)"
kind: "desarrollo"
enunciado: "<p>Se genera un modelo de clasificación mediante ID3 y se obtiene la siguiente matriz de confusión en la validación. La clase toma dos valores: aprobado y suspenso.</p><table><tr><td>clasificado →</td><td>a</td><td>b</td></tr><tr><td>a = aprobado</td><td>9</td><td>2</td></tr><tr><td>b = suspenso</td><td>1</td><td>3</td></tr></table><p>P1: ¿Cuántas instancias de aprobado se clasifican correctamente como aprobado? P2: ¿Cuántas de aprobado se clasifican incorrectamente como suspenso? (Responder en 15 líneas)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo A (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 3
orden: 2
---

<p>Con «aprobado» como positivo: TP=9, FN=2, FP=1, TN=3 (la diagonal son los aciertos). P1: celda (a,a) = 9. P2: celda (a,b) = 2 (son falsos negativos).</p>
