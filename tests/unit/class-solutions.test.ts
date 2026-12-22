import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import yaml from 'js-yaml';

// Issue #91: exam questions whose solution comes from what was explained in class.
// The statement and options stay verbatim; only `correct` and `explicacion` are ours.
interface TestItem {
  id: string;
  options: string[];
  correct: number[];
  explicacion?: string;
}

const LETTER = { A: 0, B: 1, C: 2, D: 3 } as const;
type Letter = keyof typeof LETTER;

const EXPECTED: Record<string, Record<string, Letter>> = {
  smpc: {
    'j26-01': 'D',
    'j26-02': 'D',
    'j26-03': 'B',
    'j26-04': 'B',
    'j26-05': 'C',
    'j26-06': 'C',
    'j26-07': 'C',
    'j26-08': 'B',
    'j26-09': 'B',
    'j26-10': 'B',
    'b26-01': 'C',
    'b26-02': 'C',
    'b26-03': 'B',
    'b26-04': 'C',
    'b26-05': 'B',
    'b26-06': 'D',
    'b26-08': 'B',
    'b26-09': 'B',
    'b26-10': 'B',
  },
  te: {
    '2026_0630_02': 'C',
    '2026_0630_04': 'A',
    '2026_0630_12': 'C',
  },
};

const load = (code: string) =>
  yaml.load(
    readFileSync(join(process.cwd(), 'src/content/test', `${code}.yaml`), 'utf8'),
  ) as TestItem[];

describe('soluciones deducidas de clase', () => {
  for (const [code, answers] of Object.entries(EXPECTED)) {
    const bank = new Map(load(code).map((q) => [q.id, q]));

    for (const [id, letter] of Object.entries(answers)) {
      it(`${code} ${id} = ${letter}, con la clase citada`, () => {
        const q = bank.get(id);
        expect(q, id).toBeDefined();
        expect(q!.options).toHaveLength(4);
        expect(q!.correct).toEqual([LETTER[letter]]);
        expect(q!.explicacion ?? '').toMatch(
          /^Solución no oficial: se deduce de lo explicado en clase \(c\d{2}(, c\d{2})*\)/,
        );
      });
    }
  }

  it('la pregunta 7 del examen B de SMPC no se inserta (solo la respalda el temario)', () => {
    expect(load('smpc').some((q) => q.id === 'b26-07')).toBe(false);
  });
});
