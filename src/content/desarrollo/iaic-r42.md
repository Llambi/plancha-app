---
asignatura: "iaic"
id: "iaic-r42"
titulo: "Problema 1 · Graphplan «Problema de la linterna»"
kind: "practico"
enunciado: "<p>Problema de planificación: poner dos baterías en una linterna. Instancias: Battery1,</p><pre>Battery2,    Cap    (tapa), Flashlight (linterna). Predicados On(Cap,Flashlight)   e\nIn(Battery,Flashlight).\nPlaceCap     Pre:{¬On(Cap,Flashlight)}              Ef:{On(Cap,Flashlight)}\nRemoveCap    Pre:{On(Cap,Flashlight)}               Ef:{¬On(Cap,Flashlight)}\nInsert(i)    Pre:{¬On(Cap,Flashlight), ¬In(i,Flashlight)}   Ef:{In(i,Flashlight)}</pre><p>Inicial: {On(Cap,Flashlight), ¬In(Battery1,Flashlight), ¬In(Battery2,Flashlight)} Objetivo: {On(Cap,Flashlight), In(Battery1,Flashlight), In(Battery2,Flashlight)}</p><p>P1: Enumera qué acciones y proposiciones estarían en los niveles A2 y S2 (no hace falta dibujarlo). P2: Indica dos relaciones mutex de cada uno de los tipos estudiados entre las proposiciones y acciones de A1, S1, A2 y S2, con su motivo. (Responder en 3 caras)</p><p><small>Graphplan dado para los niveles S0, A1 y S1.</small></p>"
figura: "figuras/iaic/recop-p28.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2024 · Ordinaria · Modelo C (solución resuelta a partir de la guía de estudio, no oficial)"
apariciones: 2
orden: 42
---

<p>A2 (acciones): PlaceCap, RemoveCap, Insert(Battery1), Insert(Battery2) y las persistencias de On, ¬On, ¬In(B1), ¬In(B2).</p><p>S2 (proposiciones): On, ¬On, In(B1), ¬In(B1), In(B2), ¬In(B2).</p><p>Mutex (dos de cada tipo):</p><p>• Efectos inconsistentes: RemoveCap (ef ¬On) vs persistencia de On; Insert(B1) (ef In B1) vs persistencia de ¬In(B1).</p><p>• Interferencia: PlaceCap (ef On) niega la precondición ¬On de Insert(B1); Insert(B2) (ef In B2) niega la precondición ¬In(B2) de su persistencia.</p><p>• Necesidades competitivas: PlaceCap (pre ¬On) y RemoveCap (pre On); Insert(B1) (pre ¬On) y RemoveCap (pre On).</p><p>• Soporte inconsistente tipo 1: On vs ¬On; In(B1) vs ¬In(B1).</p><p>• Soporte inconsistente tipo 2: On vs ¬On en S2 (sus productores PlaceCap y RemoveCap son mutex por necesidades competitivas); ídem In(B2) vs ¬In(B2).</p>
