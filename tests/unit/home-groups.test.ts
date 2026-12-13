import { describe, it, expect } from 'vitest';
import { groupCardsByPeriodo } from '../../src/lib/home-groups';

const periodos = [
  { id: '2026-2', label: '2º semestre 2026' },
  { id: '2026-1', label: '1er semestre 2026' },
  { id: '2025-2', label: '2º semestre 2025' },
];

const card = (name: string, periodo: string) => ({ name, periodo });

describe('groupCardsByPeriodo()', () => {
  it('pone primero el periodo actual aunque no sea el primero de la lista', () => {
    const groups = groupCardsByPeriodo(
      [card('a', '2026-1'), card('b', '2026-2')],
      periodos,
      '2026-1',
    );
    expect(groups.map((g) => g.id)).toEqual(['2026-1', '2026-2']);
    expect(groups.map((g) => g.current)).toEqual([true, false]);
  });

  it('omite los periodos sin tarjetas y conserva sus etiquetas', () => {
    const groups = groupCardsByPeriodo([card('a', '2026-2')], periodos, '2026-2');
    expect(groups).toHaveLength(1);
    expect(groups[0].label).toBe('2º semestre 2026');
  });

  it('conserva el orden de entrada de las tarjetas dentro de cada sección', () => {
    const groups = groupCardsByPeriodo(
      [card('z', '2026-1'), card('a', '2026-1'), card('m', '2026-1')],
      periodos,
      '2026-2',
    );
    expect(groups[0].cards.map((c) => c.name)).toEqual(['z', 'a', 'm']);
  });

  it('agrupa los periodos desconocidos en «Otros» al final', () => {
    const groups = groupCardsByPeriodo(
      [card('x', ''), card('a', '2025-2'), card('b', '2026-2')],
      periodos,
      '2026-2',
    );
    expect(groups.map((g) => g.id)).toEqual(['2026-2', '2025-2', 'otros']);
    expect(groups[2].label).toBe('Otros');
    expect(groups[2].current).toBe(false);
  });
});
