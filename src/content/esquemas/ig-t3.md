---
asignatura: ig
tema: T3
num: "3"
titulo: "Atributos y procesamiento de vértices"
clave: "Cada vértice guarda <b>atributos</b> (posición, color, coord. de textura, normales) en un <b>VBO intercalado</b>; el <b>VAO</b> describe cómo leerlos (<b>stride</b> y <b>offset</b>) y el <b>tipo de primitiva</b> de la llamada de dibujo decide cómo se agrupan. Los mismos shaders sirven para muchos objetos."
orden: 3
---

- Atributos de vértices
  - <b>Atributo</b> = cualquier dato asociado a un vértice usable en el pipeline
    - Posición, <b>color</b>, <b>coordenadas de textura</b>, <b>normales</b> (iluminación)
  - En OpenGL moderno todos los datos deben <b>almacenarse y describirse explícitamente</b>
- Organización en un VBO
  - <b>VBO</b>: región de memoria en la <b>GPU</b>; evita transferir continuamente desde la CPU → rendimiento
  - Vértice con posición y color: <span class='mono'>x, y, z, r, g, b</span>; vértices consecutivos repiten el patrón
  - <b>Almacenamiento intercalado</b> (interleaved storage): los atributos de cada vértice se guardan juntos
  - <b>Stride</b>: bytes que separan un atributo de un vértice del mismo atributo en el siguiente <span class='examen' title='Dicho en clase (c06): qué almacena un VBO, qué es un VAO, stride y offset'>Cae en examen</span>
    - float = <b>4 bytes</b> → 6 floats × 4 = <b>24 bytes</b> de stride
  - <b>Offset</b>: posición dentro del vértice donde comienza un atributo
    - Posición: offset <b>0</b> · color: offset <b>12</b> bytes (tras 3 floats)
  - En Python: arrays de NumPy (<code>dtype=np.float32</code>) copiados al VBO
- Descripción mediante VAO
  - El VAO almacena la configuración para interpretar los atributos de uno o varios VBO
    - La <i>location</i> de <code>glVertexAttribPointer</code> es solo la referencia del vertex shader; la posición en el VBO la da el <i>offset</i> <i>(contado en clase)</i>
    - Localización del atributo en el vertex shader, nº de componentes, tipo de dato, stride y offset
  - <code>glVertexAttribPointer(location, componentes, GL_FLOAT, GL_FALSE, stride, offset)</code>
    - Posición: location <b>0</b>, 3 floats, stride 24, offset <code>ctypes.c_void_p(0)</code>
    - Color: location <b>1</b>, 3 floats, stride 24, offset <code>ctypes.c_void_p(12)</code>
  - <code>glEnableVertexAttribArray(n)</code>: activa el atributo de la localización n
- Correspondencia con el vertex shader
  - Entradas con <code>layout(location = n)</code>; n = primer parámetro de <code>glVertexAttribPointer</code> (<b>deben coincidir</b>)
  - <code>layout(location = 0) in vec3 a_position;</code> · <code>layout(location = 1) in vec3 a_color;</code>
  - El color se copia a una salida <code>out vec3 v_color</code> → se <b>interpola</b> en la rasterización → el fragment shader la recibe con <code>in vec3 v_color</code> y escribe <code>frag_color = vec4(v_color, 1.0)</code>
  - Ejemplo: triángulo con un color por vértice → <b>colores interpolados</b> automáticamente (sin intervención del programador)
- Tipos de primitivas
  - Los vértices del VBO no son un objeto completo: la <b>primitiva</b> indicada en la llamada de dibujo decide cómo agruparlos (etapa de <b>ensamblado de primitivas</b>) <span class='examen ins' title='Insinuado en clase (c06): qué determina cómo se agrupan los vértices (la primitiva)'>Insinuado</span>
  - Primitiva = entidad geométrica básica construida a partir de vértices
  - <code>GL_POINTS</code>: cada vértice un punto independiente; tamaño con <code>glPointSize(10.0)</code> (píxeles)
  - <code>GL_LINES</code>: vértices de <b>dos en dos</b> → líneas independientes
  - <code>GL_TRIANGLES</code>: de <b>tres en tres</b> → triángulos independientes
  - <code>GL_LINE_LOOP</code>: une cada vértice con el siguiente y el <b>último con el primero</b> (cierra la figura)
  - <b>Modo wireframe</b>: <code>glPolygonMode(GL_FRONT_AND_BACK, GL_LINE)</code>; grosor con <code>glLineWidth(3.0)</code>
  - El tipo de primitiva <b>no modifica los datos del VBO</b>, solo su interpretación
  - <b>Triángulo = primitiva fundamental</b>
    - Siempre es <b>plano</b>
    - Procesamiento muy <b>eficiente en la GPU</b>
    - Permite aproximar superficies complejas (incluso curvas) con <b>mallas de triángulos</b>
- Llamada de dibujo
  - <code>glDrawArrays(primitiva, primer_índice, nº_vértices)</code>, p. ej. <code>glDrawArrays(GL_POINTS, 0, 9)</code>
- Múltiples objetos en escena
  - Cada objeto: sus propios vértices, <b>su propio VBO y su propio VAO</b>
  - Un <b>mismo programa de shaders</b> procesa varias geometrías mediante <b>sucesivas llamadas de dibujo</b>
    - Shaders = cómo procesar los datos · VAO/VBO = información geométrica concreta
  - Antes de cada <code>glDrawArrays</code> se activa el VAO con <code>glBindVertexArray</code>
  - Ejemplo: triángulo (<code>GL_TRIANGLES</code>) + pentágono (<code>GL_LINE_LOOP</code>) con los mismos shaders
  - El vertex shader puede transformar la geometría <b>sin modificar los datos originales del VBO</b>
