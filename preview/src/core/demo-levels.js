// Niveles de prueba de R2 (mecánicas especiales), independientes de la campaña de 75 niveles.
// Se abren con ?demo=N (1..7) en modo prueba: no tocan el progreso ni las partidas guardadas.
// Formato: el de level.js con las opciones fixed, links y colors.
// 'solution' lista las piezas a eliminar (sirven en cualquier orden; tocar una pieza vinculada
// elimina también su pareja). Las pruebas comprueban con el solucionador que es la única.
import { parseLevel } from './level.js?v=e7e5f5d';

export const DEMO_LEVEL_DEFS = [
  {
    // Piezas fijas, sencillo: el ancla (X) no se elimina ni cae al quitar lo que tiene debajo.
    id: 'R2-1',
    name: 'Ancla',
    nameEn: 'Anchor',
    board: ['.AA.', '.XX.', 'BXXC', 'BDDC'],
    target: ['.##.', '.##.', '.##.', '....'],
    fixed: ['X'],
    solution: ['B', 'C', 'D'],
  },
  {
    // Piezas fijas con gravedad: la repisa fija (X) recoge a A cuando cae; H cae hasta el suelo.
    id: 'R2-2',
    name: 'Repisa',
    nameEn: 'Ledge',
    board: ['AAB.H', 'C.B.H', 'CXXX.', 'CDEFF', 'GDEEF'],
    target: ['..#..', '###..', '.###.', '..#.#', '..###'],
    fixed: ['X'],
    solution: ['C', 'D', 'F', 'G'],
  },
  {
    // Patrón de colores, sencillo: la silueta admite seis combinaciones; los colores, solo una.
    id: 'R2-3',
    name: 'Franjas',
    nameEn: 'Stripes',
    board: ['.AA.', '.BB.', '.CC.', '.DD.'],
    target: ['....', '....', '.mm.', '.cc.'],
    colors: { A: 'c', B: 'm', C: 'c', D: 'm' },
    solution: ['A', 'D'],
  },
  {
    // Patrón de colores con gravedad: B y C caerían en el sitio justo, pero con los colores
    // cruzados; hay que conservar E y G y dejar caer A dos filas.
    id: 'R2-4',
    name: 'Bandera',
    nameEn: 'Flag',
    board: ['.AAA.', '.B.C.', '.BDC.', '.EFG.', '.EFG.'],
    target: ['.....', '.....', '.aaa.', '.c.m.', '.c.m.'],
    colors: { A: 'a', B: 'm', C: 'c', D: 'v', E: 'c', F: 'v', G: 'm' },
    solution: ['B', 'C', 'D', 'F'],
  },
  {
    // Piezas vinculadas, sencillo: A y C desaparecen juntas. Quitar B parece lo natural, pero
    // entonces A cae al hueco y ya no se puede quitar C sin perderla.
    id: 'R2-5',
    name: 'Pareja',
    nameEn: 'Pair',
    board: ['.AA.', '.BB.', 'CDDE', 'CDDE'],
    target: ['....', '.##.', '.##.', '.##.'],
    links: [['A', 'C']],
    solution: ['A', 'C', 'E'],
  },
  {
    // Piezas vinculadas con gravedad: dos parejas cruzadas (C–G y D–F); cada toque vacía un
    // lado arriba y el otro abajo, y A y B caen sobre el arco.
    id: 'R2-6',
    name: 'Contrapeso',
    nameEn: 'Counterweight',
    board: ['AA.BB', 'C...D', 'CEEED', 'FE.EG', 'FHHHG'],
    target: ['.....', '##.##', '.###.', '.#.#.', '.###.'],
    links: [['C', 'G'], ['D', 'F']],
    solution: ['C', 'D', 'F', 'G'],
  },
  {
    // Las tres mecánicas: repisa fija (X, verde), pareja vinculada (C–D) y patrón de colores.
    id: 'R2-7',
    name: 'Cristalería',
    nameEn: 'Glassworks',
    board: ['AA..BB', 'C....D', 'CXXXXD', 'QN..PT', 'RNIIPU', 'SNIIPV'],
    target: ['......', 'aa..cc', '.vvvv.', '......', 'c.aa.m', 'c.aa.m'],
    fixed: ['X'],
    links: [['C', 'D']],
    colors: {
      A: 'a', B: 'c', C: 'm', D: 'm', X: 'v', Q: 'c', R: 'm', S: 'c', N: 'a', I: 'a', P: 'c', T: 'm', U: 'c', V: 'm',
    },
    solution: ['C', 'D', 'R', 'N', 'P', 'U'],
  },
];

export const DEMO_LEVELS = DEMO_LEVEL_DEFS.map(parseLevel);
