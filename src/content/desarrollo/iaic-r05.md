---
asignatura: "iaic"
id: "iaic-r05"
titulo: "Problema 1 · Planificación de una sorpresa (relaciones mutex)"
kind: "practico"
enunciado: "<p>Una persona quiere dar una sorpresa: mientras su esposa duerme, le va a preparar una cena, envolver un regalo y sacar la basura.</p><p>Estado inicial: Basura, manoslimpias, silencio</p><p>Estado objetivo: cena, regalo, ¬Basura</p><pre>Cocinar:     Precond: manoslimpias               Efectos: cena\nEnvolver:    Precond: silencio                   Efectos: regalo\nSacarbasura: Precond: (ninguna)                  Efectos: ¬Basura, ¬manoslimpias\nTriturar:    Precond: (ninguna)                  Efectos: ¬Basura, ¬silencio</pre><p>Un desarrollo parcial del Graphplan es el de la figura. Indica las relaciones mutex en el primer nivel de acciones A[1] y en el primer nivel de proposiciones p[1], explicando los motivos. (Responder en 2 caras)</p><p><small>Niveles p[0] → A[1] → p[1] (las cajas son acciones de persistencia / no-op).</small></p>"
figura: "figuras/iaic/recop-p04.png"
fuente: "Recopilatorio de Exámenes IA 2020–2025 · Examen 2025 · Ordinaria · Modelo A (solución resuelta a partir de la guía de estudio, no oficial)"
orden: 5
---

<p>Mutex en A[1] (entre acciones):</p><p>• Efectos inconsistentes: Sacarbasura y persistencia de basura (¬Basura vs Basura); Triturar y persistencia de basura; Sacarbasura y persistencia de manoslimpias; Triturar y persistencia de silencio.</p><p>• Interferencia: Sacarbasura con Cocinar (¬manoslimpias niega la precondición manoslimpias de Cocinar); Triturar con Envolver (¬silencio niega la precondición silencio de Envolver).</p><p>Mutex en p[1] (entre proposiciones), por soporte inconsistente:</p><p>• Tipo 1 (una niega a la otra): basura/¬basura, manoslimpias/¬manoslimpias, silencio/¬silencio.</p><p>• Tipo 2 (sus productores son mutex): cena con ¬manoslimpias (Cocinar es mutex con Sacarbasura) y regalo con ¬silencio (Envolver es mutex con Triturar).</p>
