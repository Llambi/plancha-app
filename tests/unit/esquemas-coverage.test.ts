import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Issue #85: one esquema per topic of the 2nd-semester 2026 temario, and no
// test/desarrollo content until the official solutions are available.
// Reads the files directly: `getCollection` returns nothing under Vitest.
const TEMAS: Record<string, number> = { aamd: 11, ig: 10, iaic: 10, smpc: 12, te: 10 };
const CONTENT = join(process.cwd(), 'src/content');

function frontmatter(file: string): Record<string, string> {
  const block = readFileSync(file, 'utf8').split(/^---$/m)[1] ?? '';
  const fields: Record<string, string> = {};
  for (const line of block.split('\n')) {
    const m = /^(\w+):\s*(.*)$/.exec(line);
    if (m) fields[m[1]] = m[2].replace(/^"(.*)"$/, '$1');
  }
  return fields;
}

const esquemas = readdirSync(join(CONTENT, 'esquemas'))
  .filter((f) => f.endsWith('.md'))
  .map((f): Record<string, string> => ({ file: f, ...frontmatter(join(CONTENT, 'esquemas', f)) }));

describe('esquemas del 2º semestre 2026', () => {
  for (const [code, n] of Object.entries(TEMAS)) {
    it(`${code} tiene un esquema por tema (T1–T${n})`, () => {
      const own = esquemas.filter((e) => e.asignatura === code);
      const orden = own.map((e) => Number(e.orden)).sort((a, b) => a - b);
      expect(orden).toEqual(Array.from({ length: n }, (_, i) => i + 1));
      for (const e of own) {
        expect(e.file).toBe(`${code}-t${e.orden}.md`);
        expect(e.tema).toBe(`T${e.orden}`);
        expect(e.titulo?.length).toBeGreaterThan(0);
        expect(e.clave?.length).toBeGreaterThan(0);
      }
    });
  }

  it('no hay test ni desarrollo para las asignaturas nuevas', () => {
    const codes = Object.keys(TEMAS);
    const files = [
      ...readdirSync(join(CONTENT, 'test')),
      ...readdirSync(join(CONTENT, 'desarrollo')),
    ];
    expect(
      files.filter((f) => codes.some((c) => f.startsWith(`${c}-`) || f.startsWith(`${c}.`))),
    ).toEqual([]);
  });
});
