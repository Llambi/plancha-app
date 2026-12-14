---
asignatura: "iaic"
id: "iaic-r06"
titulo: "Problema 2 · IA en juegos. Minimax"
kind: "practico"
enunciado: "<p>El árbol representa un límite de 3 jugadas (MAX comienza en la raíz). 1) Según Minimax, indica cómo se propagan las recompensas de las hojas hacia arriba (lista de nodos y valor). 2) Indica la mejor estrategia para MAX. 3) Un nodo terminal es ganador para MAX si su valor ≥ 5 (y para MIN si &lt; 5); indica qué jugador ganaría. (Responder en 1 cara)</p><p><small>Raíz MAX · nivel MIN · nivel MAX · hojas.</small></p>"
figura: "figuras/iaic/recop-p05.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo A (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 3
orden: 6
---

<p>Propagación: Nodo4=máx(1,2)=2 · Nodo5=máx(5,8,2)=8 · Nodo6=máx(5)=5 · Nodo7=máx(9,2)=9 · Nodo2=mín(2,8)=2 · Nodo3=mín(5,9)=5 · Nodo1=máx(2,5)=5. Estrategia de MAX: mover a Nodo 3 (=5); MIN responde en Nodo 6 (hoja 5). Ganador: la raíz vale 5 ≥ 5 → gana MAX.</p>
