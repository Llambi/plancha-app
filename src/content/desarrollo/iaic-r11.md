---
asignatura: "iaic"
id: "iaic-r11"
titulo: "Problema 1 · Minimax y poda alfa-beta"
kind: "practico"
enunciado: "<p>El árbol representa todos los estados posibles de un juego desde la raíz (turno inicial de MAX). Para que MAX gane, la recompensa debe ser superior a 0. 1) Aplica Minimax e indica la estrategia más favorable para MAX y cómo se propagan los valores. 2) Indica qué subárboles se podan con poda alfa-beta y los valores finales de alfa y beta de cada nodo (de izquierda a derecha). (Responder en 4 caras)</p><p><small>Círculos = nodos MAX · cuadrados = nodos MIN · hojas = recompensa de MAX.</small></p>"
figura: "figuras/iaic/recop-p08.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 2
orden: 11
---

<p>Minimax: Nodo5=máx(7,−3)=7 · Nodo6=máx(5)=5 · Nodo10=mín(−3)=−3 ·</p><p>Nodo11=mín(−5,7)=−5 · Nodo7=máx(10,−3,−5)=10 · Nodo2=mín(7,5,10)=5 ·</p><p>Nodo3=mín(3,−1)=−1         ·   Nodo8=máx(−2)=−2       ·   Nodo9=máx(3,−1)=3     · Nodo4=mín(−2,3)=−2 · Nodo1=máx(5,−1,−2)=5.</p><p>Estrategia de MAX: ir a Nodo 2 (=5); MIN responde en Nodo 6 (hoja 5). Como 5 &gt; 0, gana MAX.</p><p>Poda alfa-beta (izquierda→derecha):</p><p>• En Nodo 7, tras la hoja 10 se tiene α=10 ≥ β=5 → se podan Nodo 10 y Nodo 11 (hojas −3, −5, 7).</p><p>• En Nodo 3, tras la hoja 3 queda β=3 ≤ α=5 → se poda la hoja −1.</p><p>• En Nodo 4, tras Nodo 8 (=−2) queda β=−2 ≤ α=5 → se poda Nodo 9 (hojas 3, −1). Valores finales: Nodo1 α=5 · Nodo2 β=5 · Nodo3 β=3 · Nodo4 β=−2 · Nodo5=7 · Nodo6=5 · Nodo7=10 · Nodo8=−2.</p>
