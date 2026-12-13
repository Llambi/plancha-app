import { describe, it, expect } from 'vitest';
import { ASIGNATURAS, PERIODOS, PERIODO_ACTUAL, meta } from '../../src/data/asignaturas';
import { contrastRatio } from '../../src/lib/color-contrast';

describe('registro de asignaturas', () => {
  it('cada entrada tiene code coherente con su clave', () => {
    for (const [key, value] of Object.entries(ASIGNATURAS)) {
      expect(value.code).toBe(key);
      expect(value.nombre.length).toBeGreaterThan(0);
      expect(value.accent).toMatch(/^#[0-9a-fA-F]{6}$/);
    }
  });

  // Issue #43: the DAR accent was #6C63FF (~4.32:1 with white), short of the
  // 4.5:1 AA threshold for the white bold text placed on it (badges, "on"
  // buttons, sigla).
  it('el acento de DAR cumple 4.5:1 de contraste con blanco', () => {
    expect(contrastRatio(ASIGNATURAS.dar.accent, '#ffffff')).toBeGreaterThanOrEqual(4.5);
  });
});

// Issue #85: 2nd-semester 2026 subjects, grouped on the home by `periodo`.
describe('periodos', () => {
  it('registra las asignaturas del 2º semestre 2026 en el periodo actual', () => {
    expect(PERIODO_ACTUAL).toBe('2026-2');
    for (const code of ['aamd', 'ig', 'iaic', 'smpc', 'te']) {
      expect(ASIGNATURAS[code]?.periodo).toBe('2026-2');
    }
  });

  it('las asignaturas del 1er semestre quedan en 2026-1', () => {
    for (const code of ['dar', 'soa', 'si', 'cl', 'mongodb']) {
      expect(ASIGNATURAS[code].periodo).toBe('2026-1');
    }
  });

  it('todo periodo usado está declarado en PERIODOS', () => {
    const ids = new Set(PERIODOS.map((p) => p.id));
    for (const a of Object.values(ASIGNATURAS)) expect(ids.has(a.periodo)).toBe(true);
    expect(ids.has(PERIODO_ACTUAL)).toBe(true);
  });

  it('todos los acentos cumplen 4.5:1 de contraste con blanco', () => {
    for (const a of Object.values(ASIGNATURAS)) {
      expect(contrastRatio(a.accent, '#ffffff')).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe('meta()', () => {
  it('devuelve los metadatos de una asignatura conocida', () => {
    expect(meta('soa').sigla).toBe('SOA');
  });

  it('genera un fallback razonable para una asignatura desconocida', () => {
    const m = meta('xyz');
    expect(m.code).toBe('xyz');
    expect(m.sigla).toBe('XYZ');
    expect(m.accent).toMatch(/^#[0-9a-fA-F]{6}$/);
  });
});
