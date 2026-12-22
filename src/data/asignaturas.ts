/** Metadatos de presentación por asignatura (nombre + acento). */
export interface AsignaturaMeta {
  code: string;
  nombre: string;
  sigla: string;
  accent: string;
  /** Academic period id (see `PERIODOS`); groups subjects on the home. */
  periodo: string;
  /** Exam format as told in class (issue #91); shown above the esquemas. */
  examen?: string;
}

/** Academic periods, most recent first. */
export interface Periodo {
  id: string;
  label: string;
}

export const PERIODOS: Periodo[] = [
  { id: '2026-2', label: '2º semestre 2026' },
  { id: '2026-1', label: '1er semestre 2026' },
];

/** Period currently being studied: shown first and never collapsed on the home. */
export const PERIODO_ACTUAL = '2026-2';

export const ASIGNATURAS: Record<string, AsignaturaMeta> = {
  dar: {
    code: 'dar',
    nombre: 'Desarrollo de Aplicaciones en Red',
    sigla: 'DAR',
    accent: '#5F55FF', // darkened from #6C63FF for 4.5:1 contrast with white (issue #43)
    periodo: '2026-1',
  },
  soa: {
    code: 'soa',
    nombre: 'Sistemas Operativos Avanzados',
    sigla: 'SOA',
    accent: '#C41230',
    periodo: '2026-1',
  },
  si: {
    code: 'si',
    nombre: 'Sistemas Inteligentes',
    sigla: 'SI',
    accent: '#2D5BD7',
    periodo: '2026-1',
  },
  cl: {
    code: 'cl',
    nombre: 'Comunicación y Liderazgo',
    sigla: 'CL',
    accent: '#0f6e7e',
    periodo: '2026-1',
  },
  mongodb: {
    code: 'mongodb',
    nombre: 'MongoDB',
    sigla: 'DB',
    accent: '#00855f',
    periodo: '2026-1',
  },
  aamd: {
    code: 'aamd',
    nombre: 'Aprendizaje Automático y Minería de Datos',
    sigla: 'AAMD',
    accent: '#C2410C',
    periodo: '2026-2',
    examen:
      'Test de hora y media, con calculadora y sin programar; preguntas entre conceptuales y prácticas, parecidas a los laboratorios. No caen PLN/minería de textos, SVM, el proceso KDD ni los nombres de las partes del árbol.',
  },
  ig: {
    code: 'ig',
    nombre: 'Informática Gráfica y Visualización',
    sigla: 'IG',
    accent: '#7E22CE',
    periodo: '2026-2',
    examen:
      'Examen práctico de programación de hora y media: un único ejercicio con apartados que parte del ejemplo 9.1. Puntúa geometría 4, texturizado 3, proyecciones 2 e iluminación 1. Se permite Moodle y VS Code sin IA. No caen el tema 10 ni los callbacks.',
  },
  iaic: {
    code: 'iaic',
    nombre: 'Inteligencia Artificial e Ingeniería del Conocimiento',
    sigla: 'IAIC',
    accent: '#BE185D',
    periodo: '2026-2',
    examen:
      'Hora y media: 4 preguntas cortas de 1,5 puntos y un problema de 4 puntos. Sin apuntes ni IA; calculadora científica no programable. Hay que aprobar el examen (60 % de la nota).',
  },
  smpc: {
    code: 'smpc',
    nombre: 'Sistemas Multiagente y Percepción Computacional',
    sigla: 'SMPC',
    accent: '#4D7C0F',
    periodo: '2026-2',
    examen:
      '10 preguntas tipo test (4 puntos; las erróneas no restan) y un caso práctico con 3 apartados de 2 puntos, de un solo bloque (agentes o imagen y voz). No memorístico, sin programar y sin fórmulas: hay que explicar todo lo que se sabe.',
  },
  te: {
    code: 'te',
    nombre: 'Tecnologías Emergentes',
    sigla: 'TE',
    accent: '#0369A1',
    periodo: '2026-2',
    examen:
      '90 minutos. Test de 20 preguntas (4 puntos; los errores restan) y un caso práctico de 6 puntos sobre IoT, GNSS o realidad extendida: dispositivos, funcionalidades y funcionamiento, coherentes entre sí. El tema 10 solo entra en el test.',
  },
};

export function meta(code: string): AsignaturaMeta {
  return (
    ASIGNATURAS[code] ?? {
      code,
      nombre: code.toUpperCase(),
      sigla: code.slice(0, 3).toUpperCase(),
      accent: '#5a5fd6',
      periodo: '',
    }
  );
}
