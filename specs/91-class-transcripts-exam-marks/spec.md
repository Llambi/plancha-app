# Spec — Analizar las transcripciones de clase y marcar lo que cae en el examen

- **Issue**: #91 · https://github.com/Llambi/plancha-app/issues/91
- **Estado**: borrador
- **Autor**: Hugo (con Claude)
- **Fecha**: 2026-12-22

> QUÉ y POR QUÉ. El CÓMO va en `plan.md`. Las notas por asignatura (`notas/*.md`)
> son el análisis: cada punto con su clase y su minuto.

## Problema / necesidad

Las 79 transcripciones del 2.º semestre (AAMD 13, IG 15, IAIC 20, SMPC 16, TE 15)
dicen qué entra en el examen, qué no y cómo es. Además cuentan cosas que no están en
los esquemas y aportan pistas para preguntas de examen que no tienen solución. Hoy
nada de eso está en la app: al estudiar un esquema no se sabe qué punto «cae seguro».

## Resultado esperado

- En los esquemas, los puntos que el profesor **dijo** que caen llevan una marca
  «Cae en examen»; los que **insinuó** (énfasis repetido, test de clase) llevan una
  marca más suave. Al pasar el ratón se ve la clase y, si se aprueba, una cita breve
  sin nombres.
- En la página de esquemas de cada asignatura hay un interruptor «Solo lo que cae en
  examen» y un resumen del formato del examen.
- Lo contado en clase que falta en el esquema se añade con la etiqueta
  «(contado en clase)», sin tocar el texto del temario.
- Las soluciones propuestas para las preguntas sin resolver se insertan **solo** las
  que apruebe el autor.

## Criterios de aceptación

1. **Dado** un esquema con puntos marcados, **cuando** se abre su página, **entonces**
   cada punto marcado muestra la etiqueta «Cae en examen» (o «Insinuado») con un
   `title` que indica la clase.
2. **Dado** la página de esquemas de una asignatura con marcas, **cuando** se activa
   «Solo lo que cae en examen», **entonces** solo quedan visibles los puntos marcados
   y sus antecesores; al desactivarlo se ve todo otra vez; el estado es accesible con
   teclado y lector de pantalla.
3. **Dado** una asignatura sin marcas, **cuando** se abre su página, **entonces** no
   aparece el interruptor.
4. **Dado** un añadido de clase, **cuando** se lee el esquema, **entonces** va
   etiquetado «(contado en clase)» y el texto original del temario sigue intacto
   (diff solo con líneas añadidas o con la marca insertada).
5. **Dado** una pregunta de examen del banco, **cuando** se compara con la versión
   anterior, **entonces** enunciado, opciones y respuesta son idénticos (salvo las
   soluciones aprobadas expresamente por el autor).
6. **Dado** el sitio publicado, **cuando** se busca cualquier nombre de profesor o
   alumno, **entonces** no aparece en ninguna página ni en las notas de la rama.

## Alcance

- Incluye: notas de análisis por asignatura; marcas en los esquemas de las 5
  asignaturas; interruptor y resumen de formato en la página de esquemas; añadidos
  «(contado en clase)»; soluciones aprobadas.
- **No-objetivos**: corregir el temario (las contradicciones solo se anotan); cambiar
  preguntas o respuestas de examen sin OK; publicar las transcripciones; marcas en el
  banco de test o en los desarrollos (posible issue aparte).

## Impacto en el contenido / constitución

- Toca `src/content/esquemas/` (solo inserción de marcas y de líneas nuevas
  etiquetadas) y, tras OK, `src/content/test/` y `src/content/desarrollo/`.
- Se obedece `.claude/rules/contenido-examenes-y-temarios.md`: verbatim; el temario no
  se modifica; las preguntas de examen son inmutables.

## Dudas abiertas

- ¿Se publican citas breves de las clases? Propuesta: sí, sin nombres y de menos de
  15 palabras; si no, solo «dicho en clase (cNN)».
- TE: ¿90 min o 2 h? (c01 dice 2 h; c13, 90 min confirmado con coordinación).
- AAMD: KDD y partes del árbol están en la guía, pero el profesor dice que no caen.
  ¿Se marcan como «no cae»?
- ¿Qué soluciones propuestas se insertan (IAIC Modelo C Q1–Q3, SMPC 20 test, TE
  30/06)?
- IAIC: 12 desarrollos ya publicados llevan el nombre de la profesora en `fuente`.
  ¿Se cambia por «la profesora»?
