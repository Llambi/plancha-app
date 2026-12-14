---
asignatura: "iaic"
id: "iaic-r34"
titulo: "Problema 1 · Traslado de cargas (acciones aplicables, PDDL)"
kind: "practico"
enunciado: "<p>Dominio y problema de transporte de cargas por aviones (PDDL):</p><pre>(:action LOAD :param (?c ?p ?a)\n   :pre (and (At ?c ?a)(At ?p ?a)(Cargo ?c)(Plane ?p)(Airport ?a))\n   :eff (and (In ?c ?p)(not (At ?c ?a))))\n(:action UNLOAD :param (?c ?p ?a)\n   :pre (and (In ?c ?p)(At ?p ?a) ...)\n   :eff (and (At ?c ?a)(not (In ?c ?p))))\n(:action FLY   :param (?p ?from ?to)\n   :pre (and (At ?p ?from)(Plane ?p)(Airport ?from)(Airport ?to))\n   :eff (and (At ?p ?to)(not (At ?p ?from))))</pre><pre>Init: Cargo C1,C2 · Plane P1,P2 · Airport SFO,JFK\n      At(C1,SFO) At(C2,JFK) At(P1,SFO) At(P2,JFK)</pre><p>Goal: At(C1,JFK) ∧ At(C2,SFO)</p><p>Indica qué acción o acciones se pueden realizar (con parámetros concretos) a partir del estado inicial, y las proposiciones de los estados resultantes. (Responder en 1 cara)</p>"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2024 · Ordinaria · Modelo A (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 34
---

<p>Acciones aplicables (sus precondiciones se cumplen en el estado inicial):</p><p>• LOAD(C1,P1,SFO) → añade In(C1,P1), quita At(C1,SFO). Estado: In(C1,P1), At(C2,JFK), At(P1,SFO), At(P2,JFK).</p><p>• LOAD(C2,P2,JFK) → añade In(C2,P2), quita At(C2,JFK).</p><p>• FLY(P1,SFO,JFK) → añade At(P1,JFK), quita At(P1,SFO).</p><p>• FLY(P2,JFK,SFO) → añade At(P2,SFO), quita At(P2,JFK).</p><p>UNLOAD no es aplicable: requiere In(c,p), que no existe en el estado inicial.</p>
