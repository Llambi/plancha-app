---
asignatura: ig
tema: T8
num: "8"
titulo: "Iluminación"
clave: "El color visible resulta de la interacción entre la superficie y la luz. Con una <b>luz puntual</b> y las <b>normales</b> se calculan dos componentes en el fragment shader: <b>ambiental</b> (mínimo uniforme) y <b>difusa</b> (<code>max(dot(N, L), 0.0)</code>): <span class='mono'>result = (ambient + diffuse) * color</span>."
orden: 8
---

- Color, luz y apariencia visual
  - Sin iluminación, el color depende solo de información propia del objeto (colores de vértice o textura) → aspecto poco realista
  - La apariencia depende de las propiedades de la superficie <b>y de la luz</b> que recibe (misma pared: clara, oscura o teñida según la luz)
  - Dos elementos
    - <b>Color del objeto</b>: color uniforme, de los vértices o de una textura
    - <b>Color de la luz</b>: la luz blanca muestra los colores de forma natural; una coloreada modifica la apariencia
  - En OpenGL la iluminación <b>no se calcula automáticamente</b>: el programador la define en los <b>shaders</b>
  - Hay que considerar también la <b>orientación</b> de la superficie respecto a la luz → variaciones de intensidad → <b>percepción del volumen</b>
- La fuente de luz
  - <b>Luz puntual</b>: como una pequeña bombilla en una posición concreta del espacio
  - <b>No es un objeto visible</b>: su posición es un dato (en coordenadas del <b>mundo</b>) que se envía a los shaders <span class='examen' title='Dicho en clase (c15): iluminación vale 1 punto: posición y color de la luz en coordenadas del mundo'>Cae en examen</span>
  - Se suele dibujar un <b>cubo blanco auxiliar</b> como referencia: <b>no ilumina</b>, se dibuja como cualquier objeto con su propia matriz model
  - Distinguir: fuente de luz (datos: posición, color) vs objeto auxiliar que la representa
  - Color de la luz: blanca/neutra = misma intensidad en las tres componentes RGB
- Normales
  - <b>Normal</b> = vector <b>perpendicular a una superficie</b>; indica hacia dónde "mira"
  - Cara hacia la luz → más iluminación · oblicua → menos · opuesta → apenas luz directa
  - <b>Normal por cara</b>: todos los puntos de la cara comparten normal → iluminación <b>uniforme</b> por cara; adecuada para caras planas (cubo)
  - <b>Normal por vértice</b>: atributo adicional definido por el programador ("inventado")
    - Útil en superficies curvas (esfera aproximada con triángulos): al <b>interpolarse</b> en la rasterización la iluminación varía de forma progresiva → aspecto <b>suave</b> en lugar de facetado
  - Es un <b>atributo de vértice</b> (junto a posición y color/textura); el vertex shader la pasa al fragment shader
  - Representa una <b>dirección</b>, no una posición (importa hacia dónde apunta)
  - Debe estar <b>normalizada</b> (longitud 1) para que la longitud no altere la intensidad
- Luz ambiental
  - Simula de forma simplificada la luz indirecta (reflejada en paredes, suelo…) → evita zonas <b>completamente negras</b>
  - Afecta <b>por igual a todas las superficies</b>, independientemente de posición u orientación; <b>no depende de las normales</b>
  - <code>vec3 ambient = ambient_strength * light_color;</code> → <code>result = ambient * object_color</code>
  - <code>ambient_strength</code> mayor → zonas oscuras más claras pero <b>menos contraste</b>; menor → más contraste
  - Por sí sola <b>no permite percibir el volumen</b> (todas las caras con intensidad similar, escena plana)
- Luz difusa
  - Depende de la <b>orientación de la superficie respecto a la fuente</b>: más luz de frente, menos oblicua
  - Compara dos direcciones: la <b>normal</b> y la <b>dirección hacia la luz</b> (desde el punto de la superficie)
    - Menor ángulo → mayor iluminación
  - <b>Producto escalar</b>: <span class='mono'>A·B = |A|·|B|·cosθ</span>; con vectores <b>normalizados</b> → <span class='mono'>A·B = cosθ</span> (medida de alineación)
    - Cercano a <b>1</b>: misma dirección (cos 0° = 1) → difusa máxima
    - Cercano a <b>0</b>: perpendiculares (cos 90° = 0) → apenas difusa
    - <b>Negativo</b>: direcciones opuestas (cos 180° = −1) → luz desde detrás, difusa nula
  - <code>max(...)</code> descarta los negativos → intensidad en [0, 1]
  - Se combina con el color de la luz y del objeto y se <b>suma a la ambiental</b>
- Implementación en GLSL
  - Vértice: posición (x, y, z), color (r, g, b), <b>normal (nx, ny, nz)</b> → <code>layout (location = 2) in vec3 a_normal;</code>
  - Vertex shader
    - <code>world_position = model * vec4(a_position, 1.0)</code>; <code>gl_Position = projection * view * world_position</code>
    - Salidas interpoladas: <code>v_world_position</code>, <code>v_color</code>, <code>v_normal</code>
    - <code>v_world_position</code> permite al fragment shader calcular la dirección de cada fragmento hacia la luz
    - <b>Matriz normal</b>: <code>mat3 normal_matrix = transpose(inverse(mat3(model)));</code> → las normales son direcciones y no se transforman igual que los vértices; se expresan en coordenadas del mundo como la luz
  - Fragment shader
    - Uniforms: <code>uniform vec3 light_color;</code> <code>uniform vec3 light_position;</code>
    - <code>vec3 ambient = ambient_strength * light_color;</code>
    - <code>vec3 norm = normalize(v_normal);</code> · <code>vec3 light_direction = normalize(light_position - v_world_position);</code>
    - <code>float diffuse_strength = max(dot(norm, light_direction), 0.0);</code> · <code>vec3 diffuse = diffuse_strength * light_color;</code>
    - <code>vec3 result = (ambient + diffuse) * v_color;</code> · <code>frag_color = vec4(result, 1.0);</code>
- Ejemplo práctico 8.1: cubo iluminado
  - Estructura habitual: ventana, <b>test de profundidad</b>, shaders externos, geometría, matrices model/view/projection, bucle
  - <code>create_solid_cube_multicolor_with_normals(size=3.0)</code>: posición, color y normal; <b>normales por cara</b>
  - Sin iluminación las caras tienen colores uniformes y no cambian con ninguna luz
  - Luz blanca: <code>LIGHT_POSITION = (5.0, 5.0, 5.0)</code>, <code>LIGHT_COLOR = (1.0, 1.0, 1.0)</code>, enviadas con <code>set_vec3_uniform</code>
  - Cubo de la luz: <code>create_solid_cube_monocolor</code> dibujado con un shader <b>sin iluminación</b>; <code>light_model = translation_matrix(...) @ scale_matrix(0.3, 0.3, 0.3)</code>
  - Al mover la luz, la cara orientada hacia ella recibe la iluminación más directa
  - <code>ambient_strength</code>: 0,05 → caras poco iluminadas muy oscuras · 0,5 → poco contraste · 0,25 → resultado equilibrado (el ejemplo usa 0,35; el valor no es fijo)
  - Limitación: caras planas → iluminación aproximadamente uniforme por cara, sin transiciones suaves
