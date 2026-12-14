---
asignatura: "iaic"
id: "iaic-r21"
titulo: "Problema 2 · Minimax"
kind: "practico"
enunciado: "<p>El árbol representa un límite de 3 jugadas (MAX comienza en la raíz). Indica cómo se propagan las recompensas (lista de nodos y valor) y la estrategia ganadora —si la hay— para MAX: un nodo terminal es ganador para MAX si su valor ≥ 5 (y para MIN si &lt; 5). (Responder en 1 cara)</p><p><small>Raíz MAX · nivel MIN · nivel MAX · hojas.</small></p>"
figura: "figuras/iaic/recop-p15.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo E (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 3
orden: 21
---

<p>Propagación: Nodo4=máx(3,5)=5 · Nodo5=máx(7,6,5)=7 · Nodo6=máx(9)=9 · Nodo7=máx(4,2)=4 · Nodo2=mín(5,7)=5 · Nodo3=mín(9,4)=4 · Nodo1=máx(5,4)=5. Estrategia: MAX mueve a Nodo 2 (=5); MIN responde en Nodo 4 (hoja 5). Como 5 ≥ 5, MAX gana (sí hay estrategia ganadora).</p>
