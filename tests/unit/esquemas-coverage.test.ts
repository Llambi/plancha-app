import { describe, it, expect } from 'vitest';
import { getCollection } from 'astro:content';

// Issue #85: one esquema per topic of the 2nd-semester 2026 temario, and no
// test/desarrollo content until the official solutions are available.
const TEMAS: Record<string, number> = { aamd: 11, ig: 10, iaic: 10, smpc: 12, te: 10 };

describe('esquemas del 2º semestre 2026', () => {
  for (const [code, n] of Object.entries(TEMAS)) {
    it(`${code} tiene un esquema por tema (T1–T${n})`, async () => {
      const esquemas = (await getCollection('esquemas')).filter((e) => e.data.asignatura === code);
      const orden = esquemas.map((e) => e.data.orden).sort((a, b) => a - b);
      expect(orden).toEqual(Array.from({ length: n }, (_, i) => i + 1));
      for (const e of esquemas) {
        expect(e.data.tema).toBe(`T${e.data.orden}`);
        expect(e.data.titulo.length).toBeGreaterThan(0);
        expect(e.data.clave.length).toBeGreaterThan(0);
      }
    });
  }

  it('no hay test ni desarrollo para las asignaturas nuevas', async () => {
    const codes = new Set(Object.keys(TEMAS));
    const test = await getCollection('test');
    const desarrollo = await getCollection('desarrollo');
    expect(test.filter((t) => codes.has(t.data.asignatura))).toEqual([]);
    expect(desarrollo.filter((d) => codes.has(d.data.asignatura))).toEqual([]);
  });
});
