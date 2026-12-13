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
  - Descompone una señal compleja en una <b>suma ponderada</b> de
    - Un término de <b>frecuencia cero</b> (<b>término DC</b>, relacionado con el <b>valor medio</b>)
    - Términos <b>sinusoidales</b> (funciones de base), cada uno un <b>armónico</b> de la fundamental
  - <b>Fundamental</b>: frecuencia básica o más baja (también <b>primer armónico</b>); <b>armónicos</b> = múltiplos de la fundamental
  - Reconstrucción: sumar la fundamental y todos los armónicos, cada uno ponderado por su <b>coeficiente de transformada</b>
- Filtrado en frecuencias
  - Se aplica Fourier a imágenes de niveles de gris → imagen en el dominio de las frecuencias
  - Ventaja: es sencillo aplicar filtros que eliminen elementos que aparecen con cierta <b>periodicidad</b>
  - Posición en la matriz transformada
    - Componentes cercanas a cero (<b>las esquinas</b> de la matriz) → <b>bajas frecuencias</b>
    - Componentes del <b>centro</b> → <b>altas frecuencias</b>
  - Procesos clave: filtrado <b>paso bajo</b>, <b>paso alto</b> y <b>paso banda</b>
