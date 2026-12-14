---
asignatura: "iaic"
id: "iaic-r20"
titulo: "Problema 1 · Graphplan «Paella»"
kind: "practico"
enunciado: "<p>Se define el problema:</p><p>Estado inicial (I): Hambriento ∧ SartenLimpia ∧ HayArroz</p><pre>Objetivo (G):       Lleno</pre><pre>PrepararPaella(): Pre: SartenLimpia ∧ HayArroz\n                  Ef: HayPaella ∧ ¬SartenLimpia ∧ ¬HayArroz\nComerPaella():    Pre: Hambriento ∧ HayPaella\n                  Ef: Lleno ∧ ¬Hambriento ∧ ¬HayPaella</pre><p>Elabora los niveles P[0], A[1], P[1], A[2], P[2] del Graphplan. Indica una relación mutex de cada uno de los 5 tipos estudiados, explicando el motivo. (Responder en 4 caras)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo E (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 20
---

<p>Niveles (con persistencias): P[0]: Hambriento, SartenLimpia, HayArroz. A[1]: PrepararPaella + persistencias. P[1]: Hambriento, SartenLimpia, HayArroz, HayPaella, ¬SartenLimpia, ¬HayArroz. A[2]: PrepararPaella, ComerPaella + persistencias. P[2]: lo anterior + Lleno, ¬Hambriento, ¬HayPaella. Como Lleno aparece en P[2], el plan es PrepararPaella → ComerPaella.</p><p>Una mutex de cada tipo:</p><p>1) Efectos inconsistentes (A1): PrepararPaella (¬SartenLimpia) vs persistencia de SartenLimpia.</p><p>2) Interferencia (A2): ComerPaella (¬Hambriento) niega la precondición Hambriento de la persistencia de Hambriento.</p><p>3) Necesidades competitivas (A2): PrepararPaella (precond SartenLimpia) y ComerPaella (precond HayPaella), y SartenLimpia es mutex con HayPaella.</p><p>4) Soporte inconsistente tipo 1 (P1): SartenLimpia vs ¬SartenLimpia.</p><p>5) Soporte inconsistente tipo 2 (P1): SartenLimpia y HayPaella, porque sus únicos productores (persistencia de SartenLimpia y PrepararPaella) son mutex.</p>
