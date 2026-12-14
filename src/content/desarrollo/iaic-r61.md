---
asignatura: "iaic"
id: "iaic-r61"
titulo: "Problema 2 · Planificación: transporte con camión"
kind: "practico"
enunciado: "<p>Hay un paquete p1 y un camión c1 en la ciudad cA; objetivo: p1 en cB. Solo hay cA y cB. Inicial (I): posicion(p1,cA) ∧ posicion(c1,cA)</p><p>Objetivo (G): posicion(p1,cB)</p><pre>mover(?cam,?orig,?dest):  Pre: posicion(?cam,?orig)\n                          Ef: posicion(?cam,?dest) ∧ ¬posicion(?cam,?orig)\ncargar(?paq,?cam,?ciu):   Pre: posicion(?paq,?ciu) ∧ posicion(?cam,?ciu)\n                          Ef: en(?paq,?cam) ∧ ¬posicion(?paq,?ciu)\ndescargar(?paq,?cam,?ciu):Pre: posicion(?cam,?ciu) ∧ en(?paq,?cam)\n                          Ef: posicion(?paq,?ciu) ∧ ¬en(?paq,?cam)</pre><p>P1: ¿Qué acciones son aplicables desde el estado inicial y por qué? Para cada una, el estado resultante. P2: Construye el Graphplan (P[0], A[1], P[1], A[2], P[2]) e indica las relaciones mutex de A[1] y P[1] con su motivo. (Responder en 4 caras)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2023 · Extraordinaria · Modelo B (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 61
---

<p>P1 — acciones aplicables (sus precondiciones se cumplen en I):</p><p>• mover(c1,cA,cB) (se cumple posicion(c1,cA)) → estado: posicion(p1,cA), posicion(c1,cB).</p><p>• cargar(p1,c1,cA) (se cumple posicion(p1,cA) ∧ posicion(c1,cA)) → estado: en(p1,c1), posicion(c1,cA).</p><p>descargar no es aplicable: requiere en(p1,c1), que no existe en I.</p><p>P2 — mutex en A[1]: mover(c1,cA,cB) y cargar(p1,c1,cA) por interferencia (mover produce ¬posicion(c1,cA), que es precondición de cargar); mover y la persistencia de posicion(c1,cA) por efectos inconsistentes; cargar y la persistencia de posicion(p1,cA) por efectos inconsistentes.</p><p>Mutex en P[1]: posicion(c1,cA) vs ¬posicion(c1,cA) y posicion(p1,cA) vs ¬posicion(p1,cA) (soporte inconsistente tipo 1); posicion(c1,cB) vs posicion(c1,cA) y en(p1,c1) vs posicion(p1,cA) (soporte inconsistente tipo 2, porque sus productores son mutex).</p>
