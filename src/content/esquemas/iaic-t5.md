---
asignatura: iaic
tema: T5
num: "5"
titulo: "La Inteligencia Artificial en Juegos"
clave: "Los juegos adversariales clásicos se representan en <b>forma extensiva</b> (árbol); <b>Minimax</b> los explora en profundidad acotada asumiendo un rival óptimo y la <b>poda Alfa-Beta</b> descarta subárboles, mientras que <b>MCTS</b> los explora por simulación equilibrando <b>exploración y explotación</b> con <b>UCT</b>."
orden: 5
---

- Teoría de juegos
  - Estudio de los <b>métodos matemáticos de conflicto y cooperación entre agentes racionales deliberativos</b>
  - Surgió de los <b>equilibrios de Nash</b> en juegos de suma cero; se generalizó a economía, política, biología, computación…
  - Juego definido por nº de jugadores, información, acciones y recompensa → determina si hay <b>equilibrio</b> (nadie se desvía sin perder puntuación)
  - Características computacionales
    - <b>Secuencial / simultáneo</b> (asíncrono / síncrono): turnos alternos o a la vez
    - <b>Suma constante</b>: lo que gana uno lo pierden otros (póker); constante 0 = <b>suma cero o nula</b>
    - <b>Cooperativo / no cooperativo</b>: coaliciones con objetivo común
    - <b>Simétrico / asimétrico</b>: mismas acciones y recompensas para todos
    - <b>Duración finita / infinita</b> (bolsa: buscar estrategia ganadora)
    - <b>Discreto / continuo</b>: nº finito de estrategias y estados (ajedrez) o no
    - <b>Determinista / estocástico</b>: con aleatoriedad (dados, <i>Risk</i>)
  - Foco del tema: juegos <b>clásicos adversariales</b> → 2 jugadores, información completa, secuencial, suma cero, no cooperativo, simétrico, finito, discreto, determinista (tres en raya, damas, go, ajedrez, conecta-4)
  - Representación de juegos no cooperativos
    - <b>Forma normal</b> (estratégica): matriz n-dimensional de estrategias y recompensas
      - Identifica estrategias dominantes y equilibrios de Nash; no representa estrategias compuestas
      - Ej.: <b>dilema del prisionero</b> (suma no nula, simultáneo): delatar siempre lleva a un equilibrio de Nash peor que negar ambos
    - <b>Forma extensiva</b>: árbol con niveles alternos por jugador y recompensas al final; análoga al árbol de búsqueda
  - Si el árbol no se puede expandir: <b>función de evaluación</b> en las hojas (p. ej. damas: 1 punto por ficha, 10 por dama; positivo favorece a A, negativo a B, 0 neutro)
- Minimax
  - Búsqueda de <b>profundidad acotada</b> para juegos secuenciales, deterministas, información completa, discretos, suma cero, 2 jugadores <span class='examen' title='Dicho en clase (c09, c15): en una corta, solo minimax: valores por nodo y jugada de MAX'>Cae en examen</span>
  - Dos asunciones
    - No se explora el árbol completo: <b>nº de jugadas limitado</b>
    - El <b>rival juega siempre la jugada óptima</b>; con árbol completo la estrategia es un <b>equilibrio de Nash</b>
  - Recompensas de <code>+∞</code> (gana el 1.º) a <code>-∞</code> (gana el 2.º); hojas terminales (+∞, 0, -∞) o función de evaluación
  - Nodos <b>MAX</b> (jugador 1 maximiza) y <b>MIN</b> (jugador 2 minimiza); exploración en profundidad propagando valores hacia arriba
  - El número de nodos crece exponencialmente → profundidad pequeña
- Poda Alfa-Beta <span class='examen' title='Dicho en clase (c09, c15): en el problema largo se pide poda alfa-beta'>Cae en examen</span>
  - Relacionada con <b>ramificación y acotación</b>: deja de buscar un subárbol si se prueba que no mejorará uno ya explorado
  - <code>α</code> = máximo de las cotas mínimas de los ancestros · <code>β</code> = mínimo de las cotas máximas
    - Valor relevante entre α y β; si <b><code>α ≥ β</code> se poda</b> el subárbol
    - α se actualiza en nodos MAX, β en nodos MIN; ambos se propagan de padres a sucesores
  - Ganancia potencialmente <b>exponencial</b>; mejor poda si se <b>ordenan los nodos</b> (más prometedores primero)
    - Con conocimiento de dominio (p. ej. capturas en damas)
    - Con <b>iteraciones previas</b> de Minimax (profundidad creciente dentro del tiempo) y reutilizando el árbol de jugadas anteriores
- Simulación: Monte Carlo <span class='nocae' title='Dicho en clase (c12): «no vais a tener un ejercicio de Monte Carlo»'>No cae</span>
  - Explora el árbol <b>probabilísticamente</b>: simular partidas total o parcialmente desde el punto de decisión y elegir la rama más prometedora (ej. tute)
  - Identifica distribuciones <b>sin conocer el modelo</b>: optimización numérica, procesos físicos, mercados
  - 4 pasos: definir entradas → simular entradas según una distribución de probabilidad → obtener salidas → <b>agregar</b> sobre nº estadísticamente significativo de iteraciones
  - Ejemplo: aproximar <code>π</code> lanzando dardos a una diana dentro de un cuadrado (ratio de áreas <code>4/π</code>)
  - <b>Probabilísticamente completo</b>: con infinitas simulaciones se halla la distribución exacta; la precisión suele aumentar con las simulaciones, sin garantías
- Búsqueda en árboles con Monte Carlo (MCTS)
  - Monte Carlo básico <b>no es heurístico</b>; conviene explorar la rama más prometedora (no gastar esfuerzo en malas ramas y detectar trampas)
  - MCTS construye un árbol priorizando ramas prometedoras (sesgo: nº de simulaciones y proporción favorable)
  - 4 pasos por iteración
    - Bajar por el árbol eligiendo el nodo más prometedor
    - En un nodo hoja, generar sucesores y elegir uno o más al azar
    - Ejecutar una <b>simulación</b> desde cada nuevo nodo
    - <b>Actualizar</b> los nodos de la raíz al nuevo nodo según el resultado
  - Equilibrio <b>exploración / explotación</b>: no elegir solo por el ratio
  - <b>UCT</b> (<i>Upper Confidence Bound 1 applied to trees</i>): <code>w_i/n_i + c·√(ln(t)/n_i)</code>
    - <code>n_i</code> simulaciones en el subárbol de i · <code>w_i</code> simulaciones favorables · <code>t</code> simulaciones del padre (suma de los n_i hermanos)
    - <code>c</code>: por defecto <code>√2</code>; mayor c = más exploración, menor c = más explotación
    - Se elige el sucesor de <b>mayor valor</b>; genera árboles <b>asimétricos</b>
- Minimax vs MCTS
  - <b>Minimax</b>: más robusto si hay jugadas que cuestan la partida (trampas poco profundas, <b>ajedrez</b>)
  - <b>MCTS</b>: mejor en estrategia a <b>largo plazo</b> (<b>Go</b>); más flexible (probabilidades); <b>no necesita función de evaluación</b> (ni experto)
  - En la mayoría de casos la elección es <b>empírica</b>
