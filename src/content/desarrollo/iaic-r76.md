---
asignatura: "iaic"
id: "iaic-r76"
titulo: "Problema 1 · A* — Ruta entre Palencia y Barcelona"
kind: "practico"
enunciado: "<p>Aplica A* para la ruta más corta de un camión de Palencia a Barcelona. Heurística = distancia aérea a Barcelona: Bilbao 502, Madrid 550, Palencia 580, Santander 605, Valencia 303, Zaragoza 275. Detalla las listas abierta y cerrada por iteración y razona si se cumplen las condiciones de optimalidad. (Responder en desarrollo extenso)</p><p><small>Carreteras: San-Bil 111, San-Pal 203, Pal-Mad 239, Bil-Zar 323, Mad-Zar 322, Zar-Bcn 299, Mad-Val 350, Val-Bcn 352.</small></p>"
figura: "figuras/iaic/recop-p49.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2020 · Ordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 76
---

<p>Iteraciones (f = g + h):</p><p>LC=[Palencia·580] → Madrid·789 (g239), Santander·808 (g203).</p><p>LC+[Madrid·789] → Zaragoza·836 (g561), Valencia·892 (g589).</p><p>LC+[Santander·808] → Bilbao·816 (g314).</p><p>LC+[Bilbao·816] → Zaragoza vía Bilbao 912 (peor).</p><p>LC+[Zaragoza·836] → Barcelona·860 (g860). LC+[Barcelona·860] → meta.</p><p>Ruta: Palencia → Madrid → Zaragoza → Barcelona, coste real 860 km. Optimalidad: la distancia aérea no sobreestima la distancia por carretera → heurística admisible → A* es óptimo (860 km es la ruta óptima).</p>
