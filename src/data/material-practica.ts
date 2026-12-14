/**
 * Exam material that some practices depend on (issue #87): e.g. the AAMD exam
 * is answered over a dataset and a table of model predictions. Files live
 * under `public/` and are linked through `url()`; questions are not touched.
 */
export interface RecursoPractica {
  titulo: string;
  descripcion: string;
  /** Path under `public/` (no leading slash). */
  href: string;
  /** Render the CSV inline as a table (only for small files). */
  tabla?: boolean;
}

export const MATERIAL_PRACTICA: Record<string, RecursoPractica[]> = {
  aamd: [
    {
      titulo: 'manufacturing_risk_assessment.csv',
      descripcion: 'Conjunto de datos del examen (variable objetivo: risk_level).',
      href: 'material/aamd/manufacturing_risk_assessment.csv',
    },
    {
      titulo: 'predicciones_modelos_c.csv',
      descripcion: 'Predicciones de los modelos 1, 2 y 3 y clase real (preguntas de desarrollo).',
      href: 'material/aamd/predicciones_modelos_c.csv',
      tabla: true,
    },
  ],
};

/** Minimal CSV split (no quoted fields in our files); values are kept verbatim. */
export function parseCsv(text: string): { header: string[]; rows: string[][] } {
  const lines = text.split(/\r?\n/).filter((l) => l.length > 0);
  const [header = [], ...rows] = lines.map((l) => l.split(','));
  return { header, rows };
}
