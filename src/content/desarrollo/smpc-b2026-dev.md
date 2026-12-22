---
asignatura: "smpc"
id: "smpc-b2026-dev"
titulo: "Inspección de paquetes dañados con visión artificial"
kind: "desarrollo"
enunciado: "<p>Una empresa de logística quiere implementar un sistema de visión artificial para inspeccionar automáticamente paquetes en una cinta transportadora y detectar aquellos que lleguen dañados.</p><p>Describe el pipeline completo de procesamiento que seguirías para resolver este problema, respondiendo a estas tres cuestiones:</p><ul><li>¿Qué etapas de preprocesamiento aplicarías a las imágenes capturadas por la cámara y por qué son necesarias antes del análisis?</li><li>¿Qué técnica de segmentación utilizarías para separar el paquete del fondo de la cinta, y qué condición debe cumplir la imagen para que funcione correctamente?</li><li>¿Cómo detectarías los daños en la superficie del paquete una vez segmentado? Explica qué tipo de operador usarías y qué principio matemático lo justifica.</li></ul>"
fuente: "examen B 2026"
notaClase: "<p><b>Pistas contadas en clase</b> (no es una respuesta modelo):</p><ul><li><b>Preprocesamiento</b>: filtros de ruido (mediana para ruido impulsivo, media o gaussiano) y corrección de iluminación, para que el análisis no confunda ruido o sombras con daños (c09, c16).</li><li><b>Segmentación</b>: umbralización para separar paquete y cinta, con la misma condición de contraste e iluminación uniforme; con iluminación controlada vale un umbral fijo u Otsu (c11).</li><li><b>Daños</b>: operador de bordes o paso alto aplicado por convolución; principio: <b>teorema de la convolución</b> (convolución en el espacio equivale a producto en frecuencia) (c09, c10).</li></ul>"
orden: 2
---

