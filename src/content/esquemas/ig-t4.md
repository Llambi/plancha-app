---
asignatura: ig
tema: T4
num: "4"
titulo: "Transformaciones geométricas"
clave: "<b>Traslación, escalado y rotación</b> actúan sobre las coordenadas de los vértices. Con <b>coordenadas homogéneas</b> todas se expresan como <b>producto por matrices 4×4</b> (<span class='mono'>P′ = M·P</span>), que se envían al <b>vertex shader</b> como <code>uniform mat4</code>. El <b>orden</b> de composición importa."
orden: 4
---

- Transformaciones geométricas
  - Modifican <b>posición, orientación o tamaño</b> de los objetos; pueden combinarse
  - Actúan realmente sobre las <b>coordenadas de los vértices</b>, no sobre el objeto "completo"
  - En OpenGL moderno se aplican en el pipeline (<b>vertex shader</b>) <b>antes de la rasterización</b>
- Transformaciones básicas
  - <b>Traslación</b>: desplaza sin modificar forma ni orientación
    - Suma de un desplazamiento: <span class='mono'>(x + tx, y + ty, z + tz)</span>
  - <b>Escalado</b>: modifica el tamaño multiplicando por factores
    - <span class='mono'>(x·sx, y·sy, z·sz)</span>
    - <b>Uniforme</b>: factores iguales → mantiene proporciones · <b>no uniforme</b>: factores distintos → deforma
    - Factor positivo &gt; 1 aumenta · positivo &lt; 1 disminuye
  - <b>Rotación</b>: modifica la orientación
    - En <b>2D</b> alrededor de un <b>punto</b>; en <b>3D</b> alrededor de un <b>eje</b>
  - <b>Composición</b>: varias transformaciones consecutivas
    - El resultado <b>depende del orden</b>: rotar y luego trasladar ≠ trasladar y luego rotar
- ¿Por qué matrices?
  - Recalcular desde la CPU miles/millones de vértices en cada fotograma → <b>coste computacional muy elevado</b>
  - Una <b>matriz</b> representa la transformación de forma compacta y se aplica a todos los vértices en el vertex shader
  - Ventajas
    - Transformar objetos complejos de forma eficiente
    - <b>Misma geometría</b> para varios objetos con distintas transformaciones
    - Simplifica animaciones
    - Aprovecha el <b>paralelismo de la GPU</b>
- Coordenadas homogéneas
  - Problema: escalado y rotación son <b>producto</b> de matrices, pero la traslación es una <b>suma</b>
  - Se añade un componente: <span class='mono'>(x, y, z)</span> → <span class='mono'>(x, y, z, w)</span>, normalmente <b>w = 1</b>
  - Todas las transformaciones = <b>multiplicación de matriz 4×4 por vector de 4 componentes</b>
  - En 2D
    - Traslación: <span class='mono'>P′ = P + T</span> → <span class='mono'>x′ = x + tx, y′ = y + ty</span>
    - Rotación θ respecto al origen: <span class='mono'>P′ = R·P</span> → <span class='mono'>x′ = x·cosθ − y·senθ, y′ = x·senθ + y·cosθ</span>
    - Escalado: <span class='mono'>P′ = S·P</span> → <span class='mono'>x′ = sx·x, y′ = sy·y</span>
    - Con homogéneas: matrices <b>3×3</b> y tercera componente = 1; los sistemas de ecuaciones se mantienen idénticos
  - En 3D: mismo principio con <b>4 componentes y matrices 4×4</b>
- Matrices de transformación en 3D
  - <span class='mono'>P′ = M·P</span> (P original, M matriz, P′ transformada)
  - Según sus valores: traslación, escalado, rotación u otras (<b>reflexión, cizalla</b>)
  - Estructura
    - <b>Escalado</b>: factores en la <b>diagonal principal</b> (<span class='mono'>sx, sy, sz, 1</span>)
    - <b>Traslación</b>: desplazamientos <span class='mono'>tx, ty, tz</span> en la <b>última columna</b>, resto identidad
    - <b>Rotación</b>: elementos con relaciones <b>trigonométricas</b>; alrededor de Z cambian las coordenadas del plano XY y <b>Z permanece invariable</b>
  - En la práctica no se construyen a mano: librerías como <b>Pyrr</b>
- Uso de matrices en OpenGL moderno
  - Se envían de la CPU a la GPU mediante variables <b>uniform</b>
    - <b>Uniform</b>: mismo valor para todos los vértices de un objeto · <b>atributo</b>: puede variar por vértice
  - Tipo GLSL <code>mat4</code> (matriz 4×4): <code>gl_Position = transform * vec4(position, 1.0);</code>
- Ejemplo práctico (ejemplo_4_1)
  - Cubo original + cubo transformado + ejes 3D; se elige la figura con <code>SELECTED_TRANSFORMATION</code>
  - Organización modular
    - Directorio <code>common</code> con módulos reutilizables · un directorio por tema y por ejemplo (<code>main.py</code> + shaders)
    - Módulos: <code>window.py</code>, <code>shaders.py</code>, <code>uniforms.py</code>, <code>transformations.py</code>, <code>projections.py</code>, <code>axes.py</code>, <code>cube.py</code>
  - <b>Shaders externos</b> (desde este tema): separan Python y GLSL, facilitan reutilización y organización
  - Matrices: <code>translation_matrix(2.0, 0.0, 0.0)</code>, <code>scale_matrix(3.0, 0.5, 0.5)</code>, <code>rotation_z_matrix(45.0)</code>
  - Envío: <code>set_matrix_uniform(shader_program, "model", transformed_model)</code>
  - Tres matrices uniform
    - <code>model</code>: transforma el objeto
    - <code>projection</code>: proyección oblicua auxiliar
    - <code>normalization</code>: ajusta la escena al espacio visible de OpenGL
  - Vertex shader: invierte el signo de z, luego <span class='mono'>normalization · projection · model · posición</span> → <code>gl_Position</code>
  - <b>Separar inicialización y renderizado</b> (idea fundamental)
    - Recursos (<code>create_axes</code>, cubos) se crean <b>una sola vez</b>; en el bucle solo se dibujan (<code>draw_axes</code>)
    - Crearlos en cada iteración sería completamente ineficiente
