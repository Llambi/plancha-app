---
asignatura: "iaic"
id: "iaic-r46"
titulo: "Problema 1 · A* — Ruta entre Santander y Barcelona"
kind: "practico"
enunciado: "<p>Dado el mapa de carreteras (distancias por carretera en km), aplica A* para la ruta de un camión de Santander a Barcelona. Heurística = distancia aérea a Barcelona: Bilbao 502, Logroño 400, Madrid 550, Palencia 580, Santander 605, Valencia 303, Zaragoza 275. Incluye las listas abierta y cerrada en cada iteración, la ruta y su coste real, y razona si A* es óptimo. (Responder en 4 caras)</p><p><small>Carreteras: San-Bil 111, San-Pal 203, Pal-Mad 239, Pal-Log 219, Bil-Log 136, Log-Zar 171, Bil-Zar 323, Mad-Zar 322, Zar-Bcn 299, Mad-Val 350, Val-Bcn 352.</small></p>"
figura: "figuras/iaic/recop-p31.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2023 · Ordinaria · Modelo A (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 2
orden: 46
---

<p>Iteraciones (f = g + h; LC = cerrada):</p><p>LC=[San·605] → genera Bilbao·613 (g111), Palencia·783 (g203).</p><p>LC+[Bilbao·613] → Logroño·647 (g247), Zaragoza·709 (g434).</p><p>LC+[Logroño·647] → Zaragoza mejora a 693 (g418).</p><p>LC+[Zaragoza·693] → Barcelona·717 (g717).</p><p>LC+[Barcelona·717] → es la meta.</p><p>Ruta: Santander → Bilbao → Logroño → Zaragoza → Barcelona, coste real 717 km. Optimalidad: A* es óptimo si la heurística es admisible; la distancia en línea recta nunca supera la distancia por carretera, así que es admisible y la ruta de 717 km es óptima.</p>
