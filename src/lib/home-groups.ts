import type { Periodo } from '../data/asignaturas';

export interface PeriodoGroup<T> {
  id: string;
  label: string;
  /** True for the period being studied now (rendered first, never collapsed). */
  current: boolean;
  cards: T[];
}

const OTHER: Periodo = { id: 'otros', label: 'Otros' };

/**
 * Groups home cards by academic period: the current one first, then the rest
 * in `periodos` order, then unknown periods under "Otros". Empty periods are
 * dropped and card order inside each group is preserved.
 */
export function groupCardsByPeriodo<T extends { periodo: string }>(
  cards: T[],
  periodos: Periodo[],
  actual: string,
): PeriodoGroup<T>[] {
  const known = new Set(periodos.map((p) => p.id));
  const ordered = [
    ...periodos.filter((p) => p.id === actual),
    ...periodos.filter((p) => p.id !== actual),
    OTHER,
  ];
  return ordered
    .map((p) => ({
      id: p.id,
      label: p.label,
      current: p.id === actual,
      cards: cards.filter((c) => (known.has(c.periodo) ? c.periodo : OTHER.id) === p.id),
    }))
    .filter((g) => g.cards.length > 0);
}
