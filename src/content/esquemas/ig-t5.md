---
asignatura: ig
tema: T5
num: "5"
titulo: "Sistemas de coordenadas y cámara virtual"
clave: "Los vértices viajan <b>local → mundo → cámara (vista) → recorte → pantalla</b>. La <b>matriz VIEW</b> (cámara con posición, punto de referencia y vector <b>up</b>) expresa la escena desde el observador: <span class='mono'>gl_Position = projection * view * model * vec4(pos, 1.0)</span>, aplicándose de derecha a izquierda."
orden: 5
---

- El viaje de las coordenadas en OpenGL
  - Los vértices atraviesan secuencialmente varios sistemas de coordenadas hasta la rasterización y los píxeles
    - <b>Local</b> → (Model) → <b>mundo</b> → (View) → <b>cámara/vista</b> → (Projection) → <b>recorte (clip space)</b> → <b>pantalla</b>
  - ¿Por qué varios sistemas?
    - Organizar mejor las escenas · <b>reutilizar geometrías</b> · varios puntos de observación
    - Simplificar las transformaciones · separar conceptualmente las etapas del pipeline
    - Ejemplo: coche en su sistema local → situado en una ciudad (mundo) → observado desde una cámara
  - <b>Sistema local</b>
    - Geometría propia de cada objeto (p. ej. cubo centrado en el origen, coordenadas entre -0,5 y 0,5)
    - Independiente de dónde se sitúe, su orientación y su tamaño final
  - <b>Sistema del mundo</b>
    - Sitúa múltiples objetos en una misma escena: posiciones relativas, distancias, distribuciones
    - Paso local → mundo con la <b>matriz Model</b> (traslación, escalado, rotación)
  - <b>Sistema de la cámara (vista)</b>
    - La <b>cámara se sitúa en el origen</b> y toda la escena se transforma respecto a ella
    - Paso mundo → vista con la <b>matriz View</b>
  - <b>Sistema de recorte (clip space)</b>
    - Resultado de la <b>matriz de proyección</b>; determina qué regiones podrán ser visibles (se estudia en el tema 6)
  - <b>Sistema de pantalla</b>
    - Coordenadas asociadas a posiciones concretas de la ventana; depende del <b>viewport</b> (región de la ventana usada)
- La cámara virtual
  - Una misma escena produce imágenes distintas según desde dónde se observe
  - Equivalente a una cámara fotográfica; determina
    - <b>Desde dónde</b> se observa · <b>hacia qué dirección</b> se mira · cuál es la <b>parte superior</b>
  - Elementos que la definen
    - <b>Posición</b> <span class='mono'>P0 = (x0, y0, z0)</span> (observador)
    - <b>Punto de referencia</b> <span class='mono'>pref</span> hacia el que mira; la recta P0–pref = dirección de observación
    - <b>Vector up</b>: orientación vertical ("arriba" de la imagen); <b>no</b> es la dirección de visión. Sin él la cámara podría aparecer girada sobre sí misma
  - Sistema de coordenadas de la vista
    - Cámara en el <b>origen</b>
    - Dirección de observación = <b>semieje zv negativo</b>
    - <b>yv</b> = dirección vertical de la cámara
    - <b>xv</b> no se proporciona: se obtiene de forma <b>derivada</b> para completar un sistema ortogonal
- La transformación VIEW
  - Cambio de sistema de referencia: coordenadas del <b>mundo → vista</b>
    - Ejemplo: mismo punto <span class='mono'>Pw = (1, 0, 4)</span> en el mundo → <span class='mono'>Pv = (0, 0, −10)</span> en la vista
  - <b>MODEL vs VIEW</b> (ambas matrices homogéneas <b>4×4</b>, construidas por el programador y enviadas como <b>uniform</b>)
    - MODEL: <b>¿dónde está el objeto en el mundo?</b> (un mismo modelo puede aparecer varias veces)
    - VIEW: <b>¿cómo se observa el mundo desde la cámara?</b> (no posiciona objetos)
  - Composición <b>MVP</b>
    - <code>gl_Position = projection * view * model * vec4(position, 1.0)</code> (una de las operaciones más importantes del pipeline)
    - Se escribe de izquierda a derecha pero el vértice se transforma de <b>derecha a izquierda</b>: <b>MODEL → VIEW → PROJECTION</b>
    - PROJECTION prepara la representación final sobre la pantalla
  - Construcción con <b>Pyrr</b>
    - <code>matrix44.create_look_at(eye, target, up)</code>: posición de la cámara, punto de referencia y vector up <span class='examen' title='Dicho en clase (c07): controlar la cámara «con precisión de cirujano» (proyecciones/cámara valen 2 puntos)'>Cae en examen</span>
      - Posición + target solo definen el <b>eje de visión</b>; lo que se ve lo decide el volumen de recorte <i>(contado en clase)</i>
    - Ej.: eye (3, 3, 3), target (0, 0, 0), up (0, 1, 0) = eje Y positivo
    - Envío: <code>set_matrix_uniform(shader_program, "view", view, False)</code>
      - <code>False</code> = no transponer: Pyrr usa el mismo convenio que OpenGL (<b>column-major</b>)
- Ejemplo práctico 5.1
  - Escena: cubo de lado 1 en (0, 0, 3) y cubo de lado 2 en (0, 0, -3); proyección ortográfica
  - Reutiliza la infraestructura modular del tema 4 (shaders externos, <code>common</code>, uniforms)
  - Nuevo <code>create_solid_cube_multicolor()</code> en <code>cube.py</code>: caras de distintos colores para percibir la orientación
  - <b>Cámara por defecto</b> (sin VIEW explícita): en el <b>origen del mundo</b>, mirando hacia <b>Z negativo</b>, up = <b>Y positivo</b>
  - Vertex shader añade <code>uniform mat4 view</code>
  - Cambiando solo los parámetros de <code>create_look_at</code> se ve la escena desde otras posiciones (p. ej. (4, 3, 4), (−3, 0, −3))
  - La <b>geometría permanece inalterada</b>: solo cambia el sistema de referencia desde el que se observa
