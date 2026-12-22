---
asignatura: ig
tema: T6
num: "6"
titulo: "Proyecciones"
clave: "La proyección define el <b>volumen de recorte</b> (en el sistema de la vista) y cómo se pasa de 3D a 2D. <b>Ortográfica</b>: líneas paralelas, volumen <b>ortoedro</b> (left, right, bottom, top, near, far), tamaño constante. <b>Perspectiva</b>: líneas convergentes, <b>frustum</b> (fovy, aspect, near, far), lo lejano se ve más pequeño."
orden: 6
---

- De la cámara a la imagen
  - Tras MODEL y VIEW falta: decidir qué región es visible, descartar lo que no debe aparecer y cómo representar 3D sobre la pantalla → <b>transformaciones de proyección</b>
  - Proyección = representar una escena 3D sobre una superficie 2D
- Volumen de recorte (volumen visible) <span class='examen' title='Dicho en clase (c08, c15): razonar los valores del volumen de recorte, no obtener la imagen por casualidad'>Cae en examen</span>
  - Región del espacio que puede formar parte de la imagen (la cámara no ve el espacio infinito)
  - Dentro → puede aparecer · completamente fuera → <b>descartado automáticamente</b>
  - Se define respecto al <b>sistema de coordenadas de la vista</b>, no del mundo
    - "<b>Acompaña</b>" a la cámara: si esta se mueve o gira, cambia la región visible
- Clipping (recorte)
  - Completamente fuera → <b>eliminados</b>
  - Completamente dentro → se procesan normalmente
  - Atraviesan parcialmente los límites → <b>recortados</b>
  - Evita procesar regiones que nunca se verán
- La proyección (geometría)
  - Transforma un punto 3D en un punto 2D sobre un <b>plano de proyección</b>
  - Elementos: <b>punto original P</b>, <b>línea de proyección</b>, <b>punto proyectado P′</b> (intersección con el plano)
  - Tipos
    - Líneas <b>paralelas</b> → <b>proyección paralela</b>
      - Ángulo recto con el plano → <b>ortográfica</b> (la más utilizada) <span class='nocae' title='Dicho en clase (c07): las proyecciones oblicuas (caballera, gabinete) no se tratan en el curso'>No cae</span>
      - Ángulo oblicuo → <b>paralela oblicua</b>
    - Líneas que <b>convergen</b> en un punto asociado a la cámara → <b>perspectiva</b>
- Proyección ortográfica
  - Paralela con líneas <b>perpendiculares</b> al plano de proyección
  - <b>Tamaño aparente independiente de la distancia</b> a la cámara (aunque la cámara mire de forma oblicua)
  - Usos: dibujo técnico, <b>CAD</b>, planos arquitectónicos, visualizaciones esquemáticas
  - Volumen de recorte = <b>ortoedro</b>
  - Seis parámetros
    - <code>left</code>, <code>right</code>, <code>bottom</code>, <code>top</code>: coordenadas en x e y → anchura y altura visibles
    - <code>near</code>, <code>far</code>: distancias sobre el <b>eje z negativo</b> de la cámara → profundidad visible
      - Plano cercano en <span class='mono'>z = −near</span>; plano lejano en <span class='mono'>z = −far</span>; lo que queda antes/después se descarta
    - El <b>plano cercano</b> puede interpretarse como el <b>plano de proyección</b>
  - Volumen <b>más grande</b> → región más amplia → objetos <b>más pequeños</b>; más pequeño → objetos más grandes (efecto similar a acercar/alejar)
  - En Pyrr: <code>matrix44.create_orthogonal_projection(left, right, bottom, top, near, far)</code>
    - Ej.: -5 a 5 en horizontal y vertical, near = 1,0, far = 20,0
  - Envío: <code>set_matrix_uniform(shader_program, "projection", projection, False)</code>
  - Resumen: ortoedro visible · líneas paralelas y perpendiculares · tamaño constante → representación clara, precisa y <b>sin deformación por perspectiva</b>
- Composición en el vertex shader
  - <code>gl_Position = projection * view * model * vec4(a_position, 1.0);</code>
  - MODEL sitúa en el mundo → VIEW expresa desde la cámara → PROJECTION define cómo se representa lo visible
- Proyección perspectiva
  - Reproduce la percepción humana: <b>objetos lejanos más pequeños</b>
  - Líneas de proyección <b>convergentes</b> en un punto asociado a la cámara
    - Dos segmentos de igual longitud L: el más cercano se ve más grande en el plano
  - Volumen de recorte = <b>tronco de pirámide</b> o <b>frustum</b> (definido en el sistema de la vista)
    - Plano <b>near</b> (más próximo, actúa como plano de proyección) y plano <b>far</b>
  - Definición del frustum
    - Profundidad: <code>near</code> y <code>far</code>
    - Amplitud vertical: <b>fovy</b> (field of view in the Y axis), ángulo vertical, normalmente en <b>grados</b>
      - Mayor fovy → más región visible · menor → visualización más "cerrada"
    - Amplitud horizontal: indirectamente con la <b>relación de aspecto</b> <span class='mono'>aspect = width / height</span>
      - Debe coincidir aproximadamente con la de la ventana para <b>evitar deformaciones</b>
  - En Pyrr: <code>matrix44.create_perspective_projection(fovy=60.0, aspect=width/height, near=0.1, far=100.0)</code>
  - <b>near y far siempre positivos</b> en perspectiva; en ortográfica pueden ser positivos o negativos
  - Resumen: líneas convergentes · frustum · tamaño aparente depende de la distancia → más cercana a la percepción humana
