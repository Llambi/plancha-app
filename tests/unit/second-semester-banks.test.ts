import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import yaml from 'js-yaml';

// Issue #87: structural integrity of the 2nd-semester practice content.
// Reads the files directly: `getCollection` returns nothing under Vitest.
const CODES = ['aamd', 'ig', 'iaic', 'smpc', 'te'];
const CONTENT = join(process.cwd(), 'src/content');

interface TestItem {
  id: string;
  asignatura: string;
  type: 'single' | 'multi';
  question: string;
  options: string[];
  correct: number[];
}

describe('bancos de test del 2º semestre', () => {
  for (const code of CODES) {
    const file = join(CONTENT, 'test', `${code}.yaml`);
    if (!existsSync(file)) continue;
    const bank = yaml.load(readFileSync(file, 'utf8')) as TestItem[];

    it(`${code}: ids únicos y asignatura correcta`, () => {
      const ids = bank.map((q) => q.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const q of bank) expect(q.asignatura).toBe(code);
    });

    it(`${code}: correct apunta a opciones existentes, sin repetir`, () => {
      for (const q of bank) {
        expect(q.correct.length, q.id).toBeGreaterThan(0);
        if (q.type === 'single') expect(q.correct.length, q.id).toBe(1);
        expect(new Set(q.correct).size, q.id).toBe(q.correct.length);
        for (const c of q.correct) expect(c < q.options.length, q.id).toBe(true);
      }
    });

    it(`${code}: no quedan marcas de solución («--») ni texto vacío`, () => {
      for (const q of bank) {
        expect(q.question.trim().length, q.id).toBeGreaterThan(0);
        for (const o of q.options) {
          expect(o.trim().length, q.id).toBeGreaterThan(0);
          expect(o.trimEnd().endsWith('--'), q.id).toBe(false);
        }
      }
    });
  }
});

describe('desarrollo del 2º semestre', () => {
  const files = readdirSync(join(CONTENT, 'desarrollo')).filter((f) =>
    CODES.some((c) => f.startsWith(`${c}-`)),
  );

  it('cada fichero declara su asignatura y un id igual al nombre', () => {
    for (const f of files) {
      const fm = yaml.load(
        readFileSync(join(CONTENT, 'desarrollo', f), 'utf8').split(/^---$/m)[1],
      ) as Record<string, unknown>;
      expect(f.startsWith(`${fm.asignatura}-`), f).toBe(true);
      expect(fm.id, f).toBe(f.replace(/\.md$/, ''));
    }
  });

  it('las figuras referenciadas existen en public/', () => {
    for (const f of files) {
      const fm = yaml.load(
        readFileSync(join(CONTENT, 'desarrollo', f), 'utf8').split(/^---$/m)[1],
      ) as {
        figura?: string;
        figurasRespuesta?: string[];
      };
      for (const src of [fm.figura, ...(fm.figurasRespuesta ?? [])].filter(Boolean)) {
        expect(existsSync(join(process.cwd(), 'public', src!)), `${f}: ${src}`).toBe(true);
      }
    }
  });
});
