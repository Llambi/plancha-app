import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import yaml from 'js-yaml';

// Issue #91: hints told in class for desarrollo questions without a model answer.
// They go in `notaClase` (HTML), never in the body, which stays the verbatim model answer.
const WITH_NOTE = ['smpc-junio2026-dev', 'smpc-b2026-dev', 'iaic-c2026-q2'];

const read = (id: string) => {
  const raw = readFileSync(join(process.cwd(), 'src/content/desarrollo', `${id}.md`), 'utf8');
  const [, fm, body] = raw.split(/^---$/m);
  return { fm: yaml.load(fm) as Record<string, unknown>, body: body.trim() };
};

describe('notas de clase en preguntas de desarrollo', () => {
  for (const id of WITH_NOTE) {
    it(`${id} trae notaClase con la clase citada y sigue sin respuesta modelo`, () => {
      const { fm, body } = read(id);
      expect(typeof fm.notaClase, id).toBe('string');
      expect(fm.notaClase as string).toMatch(/\(c\d{2}(, c\d{2})*\)/);
      expect(body, id).toBe('');
    });
  }
});

// Cases the professor set out in class as exam models: labelled so nobody takes them for exam text.
const CLASS_CASES = [
  'smpc-clase-reparto',
  'smpc-clase-energia',
  'smpc-clase-ceramica',
  'smpc-clase-bandeja',
  'te-clase-baloncesto',
];

describe('casos contados en clase', () => {
  for (const id of CLASS_CASES) {
    it(`${id} se etiqueta como contado en clase y trae sus pistas`, () => {
      const { fm, body } = read(id);
      expect(fm.titulo as string).toMatch(/\(contado en clase\)$/);
      expect(fm.fuente as string).toMatch(/^Caso contado en clase \(c\d{2}(, c\d{2})*\)/);
      expect(fm.notaClase as string).toMatch(/\(c\d{2}(, c\d{2})*\)/);
      expect(body, id).toBe('');
    });
  }
});
