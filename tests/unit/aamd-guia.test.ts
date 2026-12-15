import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// Issue #89: the AAMD teacher's study guide ("Las 40 ideas que hay que saber"),
// transcribed verbatim as the first esquema of the subject. Reads the file
// directly: `getCollection` returns nothing under Vitest.
const ESQUEMAS = join(process.cwd(), 'src/content/esquemas');
const FILE = join(ESQUEMAS, 'aamd-guia.md');
const raw = existsSync(FILE) ? readFileSync(FILE, 'utf8') : '';
const body = raw.split(/^---$/m).slice(2).join('---');
const text = body.replace(/<[^>]+>/g, '');

describe('guía de estudio de AAMD (las 40 ideas)', () => {
  it('es el primer esquema de AAMD y se presenta como guía', () => {
    expect(raw).toMatch(/^asignatura: aamd$/m);
    expect(raw).toMatch(/^orden: 0$/m);
    expect(raw).toMatch(/^num: "Guía"$/m);
    expect(raw).toMatch(/^titulo: "Las 40 ideas que hay que saber"$/m);
  });

  it('contiene las 40 ideas numeradas en orden, cada una con su «Dónde»', () => {
    const nums = [...text.matchAll(/^\s+- (\d+)\. /gm)].map((m) => Number(m[1]));
    expect(nums).toEqual(Array.from({ length: 40 }, (_, i) => i + 1));
    const ideas = text.split(/^\s+- (?=\d+\. )/m).slice(1);
    for (const idea of ideas) expect(idea).toContain('Dónde:');
  });

  it('enlaza cada «Dónde» a temas existentes del esquema (#T1–#T10)', () => {
    const anchors = [...body.matchAll(/href="#(T\d+)"/g)].map((m) => m[1]);
    expect(anchors.length).toBeGreaterThanOrEqual(40);
    for (const a of anchors) {
      expect(existsSync(join(ESQUEMAS, `aamd-${a.toLowerCase()}.md`))).toBe(true);
    }
  });

  it('conserva verbatim los avisos clave de la guía', () => {
    for (const frase of [
      'El examen tipo test penaliza los fallos, así que no basta con reconocer el concepto: practica también los cálculos (métricas, soporte, confianza, Bayes, Kappa, varianza explicada).',
      'Contado en clase: repasa el coeficiente de asimetría (≈ 0 simétrica, > 0 cola a la derecha, < 0 cola a la izquierda).',
      'La profundidad adecuada es la del máximo en validación, no la del máximo en entrenamiento ni la del árbol más simple.',
      'Contado en clase: el enlace de Ward une en cada paso los dos grupos que menos aumentan la varianza interna.',
    ]) {
      expect(text.replace(/&lt;/g, '<').replace(/&gt;/g, '>')).toContain(frase);
    }
  });
});
