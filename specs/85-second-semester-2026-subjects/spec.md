# Spec — Asignaturas del 2º semestre 2026 y portada agrupada por semestre

- **Issue**: #85 · https://github.com/Llambi/plancha-app/issues/85
- **Estado**: borrador
- **Autor**: Llambi (vía Claude Code)
- **Fecha**: 2026-12-13

> Esta spec es el QUÉ y el POR QUÉ. El CÓMO va en `plan.md`. Es la copia
> versionada en la rama de la issue (fuente canónica = la propia issue en GitHub).

## Problema / necesidad

PlanchaAPP solo tiene material de semestres anteriores (DAR, SOA, SI, CL,
MongoDB). Empieza el 2º semestre de 2026 con cinco asignaturas nuevas cuyo
temario ya está disponible (PDF + conversión a Markdown), pero aún no hay
soluciones de test. Además, la portada es una rejilla plana ordenada
alfabéticamente: al añadir cinco asignaturas más, lo que se estudia ahora queda
mezclado con lo antiguo.

## Resultado esperado

- Las cinco asignaturas nuevas existen en la app con un esquema de estudio por
  tema, generado a partir del temario oficial.
- La portada pone el **semestre actual primero** y deja las asignaturas antiguas
  en una sección aparte, **plegable**, que recuerda si se dejó abierta o cerrada.
- Cuando Hugo aporte las soluciones de test, se podrán añadir con `add-exam` sin
  tocar la portada (la tarjeta de práctica aparecerá sola en su sección).

## Asignaturas nuevas (periodo `2026-2`)

| code | nombre                                                | sigla | accent    | contraste/blanco | temas |
| ---- | ----------------------------------------------------- | ----- | --------- | ---------------- | ----- |
| aamd | Aprendizaje Automático y Minería de Datos             | AAMD  | `#C2410C` | 5.18:1           | 11    |
| ig   | Informática Gráfica y Visualización                   | IG    | `#7E22CE` | 6.98:1           | 10    |
| iaic | Inteligencia Artificial e Ingeniería del Conocimiento | IAIC  | `#BE185D` | 6.04:1           | 10    |
| smpc | Sistemas Multiagente y Percepción Computacional       | SMPC  | `#4D7C0F` | 4.99:1           | 12    |
| te   | Tecnologías Emergentes                                | TE    | `#0369A1` | 5.93:1           | 10    |

## Criterios de aceptación

1. **Dado** el registro de asignaturas, **cuando** se ejecutan los tests unitarios,
   **entonces** `aamd, ig, iaic, smpc, te` existen con code/nombre/sigla/accent y
   cada acento tiene contraste ≥ 4.5:1 con blanco.
2. **Dado** el build, **cuando** se valida la colección `esquemas`, **entonces**
   hay exactamente AAMD 11, IG 10, IAIC 10, SMPC 12 y TE 10 esquemas, uno por tema
   (`<code>-t<N>.md`) con su `titulo` y `clave`.
3. **Dado** la portada, **cuando** se carga, **entonces** aparece primero la
   sección «2º semestre 2026» (abierta) con las tarjetas de las asignaturas
   nuevas, y después «1er semestre 2026» (periodo `2026-1`) con DAR, SOA, SI, CL y
   MongoDB.
4. **Dado** una sección de semestre pasado («1er semestre 2026»), **cuando** el usuario la pliega o
   despliega y recarga, **entonces** se conserva el último estado (por defecto,
   plegada).
5. **Dado** un filtro por tipo activo (`?tipo=practica|teoria|guia`), **cuando**
   una sección no tiene tarjetas de ese tipo, **entonces** la sección se oculta;
   y si el filtro solo tiene resultados en semestres pasados, esa sección se
   muestra desplegada.
6. **Dado** las tarjetas de práctica antiguas, **cuando** hay progreso guardado,
   **entonces** la insignia de progreso y el «último estudio» se siguen viendo
   (no hay regresión en los e2e existentes de la portada).
7. **Dado** la portada en móvil (375 px), **cuando** se recorre, **entonces** las
   secciones se leen en una columna sin desbordes y pasan la auditoría axe.
8. **Dado** las asignaturas nuevas, **cuando** se revisa `src/content/test/` y
   `src/content/desarrollo/`, **entonces** no hay ningún fichero suyo (no se
   inventan preguntas ni respuestas).

## Alcance

- Incluye:
  - Alta de las 5 asignaturas (`add-asignatura`) con su periodo.
  - 53 esquemas (`add-esquema`) desde
    `…/2026/2-Semestre/<Asignatura>/md/*.md` (el PDF como respaldo cuando la
    conversión esté rota, p. ej. figuras con texto OCR basura). Solo lectura
    sobre esa carpeta.
  - Rediseño de la portada: agrupación por periodo, sección antigua plegable con
    estado persistido, cabecera de sección con nº de asignaturas, y ajuste del
    contador del hero al semestre actual.
- **No-objetivos**:
  - Bancos de test o preguntas de desarrollo para las asignaturas nuevas (llegan
    más adelante, con `add-exam`).
  - Usar `actividades/`, `ejercicios/` o `Claude outputs/` como fuente.
  - Cambiar las páginas de esquemas/práctica/guía, el buscador o la repaso
    (más allá de que indexen el contenido nuevo automáticamente).
  - Retirar o modificar el contenido de las asignaturas antiguas.

## Impacto en el contenido / constitución

- ¿Toca `src/content/`? **Sí**, solo `esquemas/` (ficheros nuevos). Un esquema
  es una síntesis del temario: se redacta y jerarquiza, pero no se inventan datos
  ni se alteran definiciones (`.claude/rules/contenido-examenes-y-temarios.md`).
- No se crea contenido de `test/` ni `desarrollo/`.

## Dudas abiertas

- ~~¿A qué periodo pertenecen DAR, SOA, SI, CL y MongoDB?~~ Resuelto (Hugo,
  2026-12-13): 1er semestre 2026 → `periodo: '2026-1'`.
- ¿Colores y siglas propuestos OK?
