---
asignatura: "iaic"
id: "iaic-r63"
titulo: "Problema 2 · A* — Ruta entre Valladolid y Barcelona"
kind: "practico"
enunciado: "<p>Encuentra el camino por carretera entre Valladolid y Barcelona aplicando A*. Heurística = distancia euclídea a Barcelona: Bilbao 469, Huesca 229, Logroño 401, Madrid 506, Teruel 299, Valladolid 575, Zaragoza 257. Incluye las listas abierta y cerrada por iteración, la ruta y su coste real, y razona si A* es óptimo. (Responder en 4 caras)</p><p><small>Carreteras: Vall-Bil 280, Vall-Log 255, Vall-Mad 189, Log-Bil 136, Log-Hue 239, Log-Zar 170, Hue-Bil 371, Hue-Bcn 271, Zar-Mad 313, Zar-Bcn 312, Mad-Ter 302, Ter-Bcn 427.</small></p>"
figura: "figuras/iaic/recop-p43.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2022 · Extraordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 63
---

<p>Iteraciones (f = g + h):</p><p>LC=[Valladolid·575] → Logroño·656 (g255), Madrid·695 (g189), Bilbao·749 (g280). LC+[Logroño·656] → Zaragoza·682 (g425), Huesca·723 (g494).</p><p>LC+[Zaragoza·682] → Barcelona·737 (g737).</p><p>LC+[Madrid·695] → Teruel·790. LC+[Huesca·723] → Barcelona vía Huesca 765 (peor). LC+[Barcelona·737] → meta. Ruta: Valladolid → Logroño → Zaragoza → Barcelona, coste real 737 km.</p><p>Optimalidad: la distancia euclídea nunca supera la distancia por carretera → heurística admisible → A* es óptimo y 737 km es la ruta óptima.</p>
