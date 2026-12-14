import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { MATERIAL_PRACTICA, parseCsv } from '../../src/data/material-practica';
import { ASIGNATURAS } from '../../src/data/asignaturas';

// Issue #87: exam material (datasets) shown next to a subject's practice.
describe('material-practica', () => {
  it('solo referencia asignaturas registradas y ficheros existentes en public/', () => {
    for (const [code, recursos] of Object.entries(MATERIAL_PRACTICA)) {
      expect(ASIGNATURAS[code]).toBeDefined();
      for (const r of recursos) {
        expect(r.href).toMatch(/^material\//);
        expect(existsSync(join(process.cwd(), 'public', r.href))).toBe(true);
      }
    }
  });

  it('AAMD expone el dataset y las predicciones del examen', () => {
    const hrefs = (MATERIAL_PRACTICA.aamd ?? []).map((r) => r.href);
    expect(hrefs).toContain('material/aamd/manufacturing_risk_assessment.csv');
    expect(hrefs).toContain('material/aamd/predicciones_modelos_c.csv');
  });

  it('parseCsv separa cabecera y filas sin alterar los valores', () => {
    expect(parseCsv(',Model 1,Clase real\n1,Moderate,Negligible\n')).toEqual({
      header: ['', 'Model 1', 'Clase real'],
      rows: [['1', 'Moderate', 'Negligible']],
    });
  });
});
