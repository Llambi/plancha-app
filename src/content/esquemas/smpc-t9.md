---
asignatura: smpc
tema: T9
num: "9"
bloque: "Bloque 2 · Percepción computacional"
titulo: "Transformación de imágenes digitales"
clave: "Las transformadas llevan la imagen del <b>dominio espacial</b> al <b>dominio de la frecuencia</b> (espectral); la <b>transformada de Fourier</b> la descompone en un término DC y armónicos, y permite filtrar <b>paso bajo, paso alto y paso banda</b>."
orden: 9
---

- Transformaciones de imágenes
  - Trasladan los datos a un espacio matemático diferente mediante una <b>ecuación de transformación</b>
  - Transformaciones de color: correspondencia <b>uno a uno</b> entre un píxel de entrada y uno de salida
  - La mayoría de las transformadas del tema: del <b>dominio espacial</b> al <b>dominio de la frecuencia</b> (o <b>espectral</b>), donde <b>todos los píxeles de entrada contribuyen a cada valor de salida</b>
  - Definidas en forma <b>continua</b>; hoy de uso común en forma <b>discreta</b> (muestreada)
    - Gran coste de cálculo (muchas operaciones × gran cantidad de datos); hoy más factibles por la potencia, memoria y almacenamiento
- Transformada de Fourier
  - La más conocida y utilizada · desarrollada por <b>Jean Baptiste Joseph Fourier</b> para explicar la distribución de temperatura y la conducción del calor
  - Aplicaciones: vibraciones (ingeniería mecánica), circuitos (ingeniería eléctrica), procesamiento digital de imágenes
  - Descompone una señal compleja en una <b>suma ponderada</b> de <span class='examen' title='Dicho en clase (c16): término DC, fundamental y armónicos'>Cae en examen</span>
    - Un término de <b>frecuencia cero</b> (<b>término DC</b>, relacionado con el <b>valor medio</b>)
    - Términos <b>sinusoidales</b> (funciones de base), cada uno un <b>armónico</b> de la fundamental
  - <b>Fundamental</b>: frecuencia básica o más baja (también <b>primer armónico</b>); <b>armónicos</b> = múltiplos de la fundamental
  - Reconstrucción: sumar la fundamental y todos los armónicos, cada uno ponderado por su <b>coeficiente de transformada</b>
- Filtrado en frecuencias
  - Se aplica Fourier a imágenes de niveles de gris → imagen en el dominio de las frecuencias
  - Ventaja: es sencillo aplicar filtros que eliminen elementos que aparecen con cierta <b>periodicidad</b> <span class='examen' title='Dicho en clase (c15, c16): por qué es útil pasar la imagen al dominio de la frecuencia'>Cae en examen</span>
  - Posición en la matriz transformada
    - Componentes cercanas a cero (<b>las esquinas</b> de la matriz) → <b>bajas frecuencias</b>
    - Componentes del <b>centro</b> → <b>altas frecuencias</b> <span class='examen ins' title='Insinuado en clase (c10, c16): altas frecuencias en el centro de la matriz'>Insinuado</span>
  - Procesos clave: filtrado <b>paso bajo</b>, <b>paso alto</b> y <b>paso banda</b> <span class='examen' title='Dicho en clase (c16): «de memoria»: paso bajo suaviza; paso alto realza bordes'>Cae en examen</span>
  - <b>Teorema de la convolución</b>: convolución en el espacio ⇔ <b>producto</b> en frecuencia → filtrar = transformar, multiplicar por <span class='mono'>H(u,v)</span> y aplicar la transformada inversa <span class='examen ins' title='Insinuado en clase (c09, c10): justifica aplicar un operador de bordes por convolución'>Insinuado</span>
  - Filtro <b>notch</b> (elimina banda): borra puntos concretos del espectro (tramas de escaneo, interferencias) sin tocar el resto
  - Forma del filtro: <b>ideal</b> (corte brusco 0/1 → anillos) frente a <b>gaussiano</b> (atenúa poco a poco, sin anillos); Butterworth regula la transición con su orden
  - Paso alto = 1 − paso bajo · paso banda = paso bajo × paso alto
- Frecuencia y DFT (diapositivas)
  - <b>Frecuencia</b> en una imagen: cuántas veces cambia la intensidad por unidad de distancia (con dirección)
    - Zonas suaves → bajas frecuencias · bordes, detalle fino y ruido → altas · patrón periódico → picos aislados (por pares, simétricos)
  - Transformada <b>discreta</b> (DFT): las imágenes son matrices de píxeles; <span class='mono'>X[0]</span> es el término DC; módulo = intensidad, ángulo = fase
  - Propiedades: linealidad, traslación (solo cambia la fase), rotación (gira el espectro), separabilidad (filas y luego columnas), simetría conjugada
  - El espectro se muestra en escala <b>logarítmica</b> (el DC es miles de veces mayor); la <b>fase</b> guarda la estructura (posición de bordes y objetos)
  - <b>FFT</b>: algoritmo rápido para la misma DFT; coste de <span class='mono'>O(n⁴)</span> a <span class='mono'>O(n² log n)</span>
  - Usos cotidianos: JPEG (DCT en bloques 8×8), resonancia magnética (mide el «espacio k»)
