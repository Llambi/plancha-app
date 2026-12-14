---
asignatura: "iaic"
id: "iaic-r16"
titulo: "Problema 1 · Graphplan «Tener y Comida Tarta» (mutex)"
kind: "practico"
enunciado: "<p>Se quiere llegar a una situación en la que se ha comido una tarta y además se tiene una tarta:</p><p>Estado inicial: Tener(tarta) ∧ ¬Comida(tarta)</p><pre>Meta:           Tener(tarta) ∧ Comida(tarta)</pre><pre>Comer(tarta):   Precond: Tener(tarta)            Efectos: ¬Tener(tarta) ∧ Comida(tarta)\nHornear(tarta): Precond: ¬Tener(tarta)           Efectos: Tener(tarta)</pre><p>El grafo de planificación es el de la figura. Indica qué relaciones mutex encuentras y explica por qué. (Responder en 2 caras)</p><p><small>Niveles S0 → A1 → S1 → A2 → S2 del Graphplan.</small></p>"
figura: "figuras/iaic/recop-p11.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo C (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 2
orden: 16
---

<p>En A1: Comer es mutex con la persistencia de Tener por efectos inconsistentes (¬Tener vs Tener) y con la persistencia de ¬Comida por efectos inconsistentes (Comida vs ¬Comida).</p><p>En S1: Tener vs ¬Tener y Comida vs ¬Comida son mutex por soporte inconsistente tipo 1 (una niega a la otra).</p><p>En A2: Hornear (precond ¬Tener) y Comer (precond Tener) son mutex por necesidades competitivas; además cada una es mutex con la persistencia contraria por efectos inconsistentes.</p><p>En S2: Tener vs ¬Tener (y Comida vs ¬Comida) siguen mutex; Tener/¬Tener es además tipo 2 (sus productores Hornear y Comer son mutex entre sí).</p>
