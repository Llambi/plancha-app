---
asignatura: "iaic"
id: "iaic-r27"
titulo: "Problema 1 · Minimax y poda alfa-beta"
kind: "practico"
enunciado: "<p>El árbol representa los estados posibles de un juego desde la raíz (turno inicial de MAX). Para que MAX gane, la recompensa debe ser superior a 5. 1) Aplica Minimax, indica el valor propagado de cada nodo y la estrategia más favorable para MAX, y responde: ¿puede MAX ganar? 2) Indica qué subárboles se podan con poda alfa-beta y los valores finales de alfa y beta (de izquierda a derecha). (Responder en 2 caras)</p><p><small>Raíz MAX · nivel MIN · nivel MAX · hojas (Nodo 10–21).</small></p>"
figura: "figuras/iaic/recop-p18.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Extraordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 27
---

<p>Minimax: Nodo4=5 · Nodo5=máx(1,3)=3 · Nodo6=máx(6,5,3)=6 · Nodo7=máx(1,5)=5 · Nodo8=máx(1,2)=2 · Nodo9=máx(6,1)=6 · Nodo2=mín(5,3,6)=3 · Nodo3=mín(5,2,6)=2 · Nodo1=máx(3,2)=3.</p><p>Estrategia de MAX: mover a Nodo 2 (=3). Como 3 no es &gt; 5, MAX no puede ganar. Poda: en Nodo 6, tras la hoja 6 (α=6 ≥ β=3) se podan sus hojas restantes 5 y 3; en Nodo 3, tras Nodo 8 (=2, β=2 ≤ α=3) se poda Nodo 9 (hojas 6, 1).</p><p>Valores finales: Nodo1 α=3 · Nodo2 β=3 · Nodo3 β=2 · Nodo7=5 · Nodo8=2.</p>
