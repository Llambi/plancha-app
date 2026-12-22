import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { hasExamMarks, EXAM_MARK_RE, NO_EXAM_MARK_RE } from '../../src/lib/exam-marks';

// Issue #91: points of an esquema that the teacher said (or hinted) will be in
// the exam carry an inline `<span class='examen'>` mark with the class in `title`.
const ESQ = join(process.cwd(), 'src/content/esquemas');
const files = readdirSync(ESQ).filter((f) => f.endsWith('.md'));

describe('hasExamMarks', () => {
  it('detects a mark in a body', () => {
    expect(
      hasExamMarks(
        "- Punto <span class='examen' title='Dicho en clase (c01)'>Cae en examen</span>",
      ),
    ).toBe(true);
    expect(
      hasExamMarks(
        "- Punto <span class='examen ins' title='Insinuado en clase (c02)'>Insinuado</span>",
      ),
    ).toBe(true);
  });
  it('ignores other inline spans', () => {
    expect(hasExamMarks("- Punto <span class='mono'>x</span>")).toBe(false);
    expect(hasExamMarks('')).toBe(false);
  });
});

describe('marcas «Cae en examen» en los esquemas', () => {
  it('hay esquemas con marcas', () => {
    expect(files.some((f) => hasExamMarks(readFileSync(join(ESQ, f), 'utf8')))).toBe(true);
  });
  for (const f of files) {
    const body = readFileSync(join(ESQ, f), 'utf8');
    const marks = [...body.matchAll(EXAM_MARK_RE)];
    if (marks.length === 0) continue;
    it(`${f}: cada marca cita la clase y tiene el texto esperado`, () => {
      for (const m of marks) {
        const [, cls, title, text] = m;
        expect(title).toMatch(/\(c\d{2}(, c\d{2})*\)/);
        expect(text).toBe(cls.includes('ins') ? 'Insinuado' : 'Cae en examen');
      }
    });
  }
});

describe('marcas «No cae» en los esquemas', () => {
  for (const f of files) {
    const body = readFileSync(join(ESQ, f), 'utf8');
    const marks = [...body.matchAll(NO_EXAM_MARK_RE)];
    if (marks.length === 0) continue;
    it(`${f}: cada «No cae» cita la clase`, () => {
      for (const [, title] of marks) expect(title).toMatch(/^Dicho en clase \(c\d{2}(, c\d{2})*\)/);
    });
  }
});
