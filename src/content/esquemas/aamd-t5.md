---
asignatura: aamd
tema: T5
num: "5"
titulo: "Evaluación de clasificadores"
clave: "La <b>matriz de confusión</b> (TP, TN, FP, FN) es la base de las métricas de clasificación (accuracy, sensibilidad, especificidad, precisión, recall, F1); para predicción numérica se usan <b>MAE, RMSE y RRSE</b>, y para comparar modelos el <b>Kappa</b> y la <b>curva ROC/AUC</b>."
orden: 5
---

- Objetivo
  - Evaluar la capacidad predictiva del modelo ante <b>nuevos datos</b>: clase estimada vs clase real
  - Permite escoger el algoritmo que mejores resultados dé
- Matriz de confusión <span class='examen' title='Dicho en clase (c07): dada una matriz de confusión, calcular o razonar algo sencillo'>Cae en examen</span>
  - Herramienta muy simple que da una idea clara de la capacidad predictiva de un algoritmo complejo
  - <b>TP</b> (verdaderos positivos): etiquetados positivos y realmente positivos
  - <b>TN</b> (verdaderos negativos): etiquetados negativos y realmente negativos
  - <b>FP</b> (falsos positivos): etiquetados positivos pero realmente negativos
  - <b>FN</b> (falsos negativos): etiquetados negativos pero realmente positivos
  - Ojo: comprueba si las filas son la clase <b>real</b> o la <b>predicha</b>; el FN entra en el cálculo del <i>recall</i> <i>(guía del profesor)</i>
  - En Python: <code>ConfusionMatrix(y_true, y_pred)</code> (pandas-ml), <code>plot(normalized=True)</code>
- Métricas derivadas
  - <b><i>Accuracy</i></b>: ratio de éxito; <span class='mono'>(TP + TN) / (TP + TN + FP + FN)</span> <span class='examen ins' title='Insinuado en clase (c06): la accuracy engaña con clases desequilibradas'>Insinuado</span>
  - <b>Sensibilidad / especificidad</b>: balance entre ser conservador y agresivo (no es lo mismo errar en la clase positiva que en la negativa; p. ej. test médico)
    - <b>Sensibilidad</b> = ratio de positivos correctamente clasificados: <span class='mono'>TP / (TP + FN)</span>
    - <b>Especificidad</b> = proporción de negativos correctamente clasificados: <span class='mono'>TN / (TN + FP)</span>
  - <b>Precisión / <i>recall</i></b>: lo interesantes y relevantes que son los resultados
    - <b>Precisión</b> (<i>positive predictive value</i>, <b>PPV</b>): cuando predice positivo, ¿cuántas veces acierta? <span class='mono'>TP / (TP + FP)</span>
    - <b><i>Recall</i></b>: lo completos que son los resultados; <b>equivale a la sensibilidad</b>: <span class='mono'>TP / (TP + FN)</span>
  - <b><i>F-measure</i> (F1)</b>: combina precisión y <i>recall</i> con la <b>media armónica</b> (valores entre 0 y 1)
    - Por defecto ambas tienen la misma importancia, pero pueden ponderarse
- Métricas de evaluación numérica (predicción con datos numéricos; predichos <span class='mono'>p_i</span>, reales <span class='mono'>x_i</span>)
  - <b>MAE</b> (error absoluto medio): <span class='mono'>(|p1 − x1| + … + |pn − xn|) / n</span>
  - <b>RMSE</b> (raíz del error cuadrático medio): <span class='mono'>√(((p1 − x1)² + … + (pn − xn)²) / n)</span>
    - Penaliza más los <b>errores grandes</b> <i>(guía del profesor)</i>
  - <b>RRSE</b> (raíz del error cuadrático relativo): <span class='mono'>√(Σ(p_i − x_i)² / Σ(x_i − x̄)²)</span>, con <span class='mono'>x̄</span> la media de los valores reales
- Estadístico de Kappa <span class='examen' title='Dicho en clase (c07): «accuracy 0,95 y kappa 0,5, ¿qué pasa?» → desequilibrio de clases'>Cae en examen</span>
  - Evalúa la capacidad predictiva en una clasificación con un conjunto de <b>datos de prueba</b>
  - <span class='mono'>Kappa = (P_observada − P_estimada) / (1 − P_estimada)</span>
  - Cálculo <i>(guía del profesor)</i>
    - <span class='mono'>Po</span> = proporción de aciertos (diagonal / total)
    - <span class='mono'>Pe</span> = concordancia por azar: para cada clase, (total de la fila / n) · (total de la columna / n), y se suman
  - Cerca de <b>1</b> → buen clasificador · cerca de <b>0</b> → mal clasificador
  - Rango posible de −1 (desacuerdo completo) a 1 (acuerdo completo); 0 si todo el acuerdo se debe al azar
- Para la kappa hay que calcular la <b>probabilidad de acertar al azar</b> con las proporciones de clase real y predicha (en clase: p_obs 0,93, p_azar 0,844 → κ ≈ 0,55) <i>(contado en clase)</i>
- Curva ROC (<i>receiver operating characteristic</i>) <span class='examen' title='Dicho en clase (c07): ROC y kappa: verdadero o falso, sin cálculos concretos'>Cae en examen</span>
  - Representación gráfica de la <b>sensibilidad contra la especificidad</b> para un clasificador <b>binario</b>
    - En la guía: sensibilidad frente a <b>1 − especificidad</b> (eje horizontal) <i>(guía del profesor)</i>
  - Objetivo: determinar qué modelo es mejor dentro de un conjunto de modelos
  - Se compara contra la <b>diagonal</b> (asignar clases al azar); cuanto más arriba, mejor capacidad predictiva
  - <b>AUC</b> (área bajo la curva): seleccionar los algoritmos con mayor AUC
    - Se compara el AUC en <b>test</b>, no en entrenamiento; un AUC casi perfecto en entrenamiento que cae mucho en test es señal de <b>sobreajuste</b> <i>(guía del profesor)</i>
  - Ventaja: permite comparar métodos basados en algoritmos diferentes, pues solo usa sus resultados
