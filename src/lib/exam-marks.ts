/**
 * Exam marks (issue #91): an esquema point the teacher said (or hinted) will be
 * in the exam ends with
 * `<span class='examen' title='Dicho en clase (c11)'>Cae en examen</span>`
 * (or `class='examen ins'` … `Insinuado`).
 */
export const EXAM_MARK_RE = /<span class='(examen(?: ins)?)' title='([^']*)'>([^<]*)<\/span>/g;

/** «No cae» mark: `<span class='nocae' title='Dicho en clase (c04): …'>No cae</span>`. */
export const NO_EXAM_MARK_RE = /<span class='nocae' title='([^']*)'>No cae<\/span>/g;

/** True when a Markdown body contains at least one exam mark. */
export function hasExamMarks(body: string): boolean {
  return /<span class='examen(?: ins)?'/.test(body);
}
