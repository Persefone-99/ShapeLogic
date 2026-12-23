// Catálogo de la figura evolutiva (R3.3): datos estáticos, no se generan durante la partida.
//
// Cada reto es un tablero y tres figuras que hay que formar en orden con las mismas piezas:
// al completar una, el objetivo pasa a la siguiente sin reiniciar ni añadir piezas. Como el
// tablero solo depende de qué piezas quedan, las tres figuras corresponden a conjuntos de
// piezas anidados (las de la tercera están entre las de la segunda, y estas entre las de la
// primera).
//
// Diseñados con el laboratorio (tools/level-lab/evolution.js): tableros del generador de la
// campaña y cadenas elegidas entre todos los estados alcanzables (figuras conexas y simétricas; se valora
// que la gravedad cambie la figura entre etapas y los primeros movimientos que pierden). En «Puente» y
// «Pirámide escalonada», la primera figura se puede formar de más de una manera, pero no todas
// permiten seguir (trampa evolutiva). Las pruebas comprueban con el solucionador que existe una
// secuencia completa que alcanza las tres figuras, no solo cada figura por separado.
//
// `solution`: piezas que se quitan en cada etapa (en cualquier orden dentro de la etapa).
// Orden: de menos a más piezas.
import { parseEvolution } from './level.js?v=e7e5f5d';

export const EVOLUTION_DEFS = [
  {
    id: 'E01', name: 'Ventana', nameEn: 'Window',
    board: ['AAAA..', '.BCCC.', 'DBBBCE', 'DFGHIE', 'DJGGIE', 'DJIIIE'],
    targets: [
      ['......', '.####.', '######', '##..##', '##..##', '######'],
      ['......', '.####.', '.####.', '.#..#.', '.#..#.', '.####.'],
      ['......', '......', '......', '......', '.####.', '.#..#.'],
    ],
    solution: [['A', 'G', 'H'], ['D', 'E'], ['B', 'F', 'I']],
  },
  {
    id: 'E02', name: 'Puente', nameEn: 'Bridge',
    board: ['.AAAA.', 'BCCCD.', 'BECDD.', 'BEFFG.', 'HIJJGK', 'HHJJKK'],
    targets: [
      ['......', '......', '.####.', '.####.', '######', '######'],
      ['......', '......', '......', '.####.', '######', '##..##'],
      ['......', '......', '......', '......', '.####.', '.####.'],
    ],
    solution: [['B', 'E', 'G', 'J'], ['A', 'F'], ['H', 'K']],
  },
  {
    id: 'E03', name: 'Copa', nameEn: 'Cup',
    board: ['.AABB.', '.CABDD', 'EC..DF', 'EGHHDI', 'EEEJKI', 'LLJJII'],
    targets: [
      ['......', '.####.', '#.##.#', '#.##.#', '######', '######'],
      ['......', '......', '......', '.####.', '..##..', '######'],
      ['......', '......', '......', '......', '.####.', '..##..'],
    ],
    solution: [['C', 'D', 'G'], ['E', 'I', 'J'], ['F', 'H', 'K', 'L']],
  },
  {
    id: 'E04', name: 'Corona', nameEn: 'Crown',
    board: ['ABBB.C', 'AD.BEC', 'FDDDEG', 'FFFHGG', 'IJJHKL', 'IMKKKL'],
    targets: [
      ['#....#', '##..##', '######', '######', '.####.', '.####.'],
      ['......', '......', '......', '.#..#.', '######', '##..##'],
      ['......', '......', '......', '......', '.#..#.', '.####.'],
    ],
    solution: [['B', 'I', 'L'], ['C', 'F', 'H', 'J', 'K'], ['A', 'G', 'M']],
  },
  {
    id: 'E05', name: 'Tridente', nameEn: 'Trident',
    board: ['.....A.', 'BCCDAAA', 'B.CD..E', 'BFGDDHE', 'IFJ.KHE', 'LFFKKHH', 'LLLMMNN'],
    targets: [
      ['.......', '.......', '...#...', '#..#..#', '#######', '###.###', '#######'],
      ['.......', '.......', '...#...', '...#...', '.#####.', '.##.##.', '#######'],
      ['.......', '.......', '.......', '.......', '.#.#.#.', '.#.#.#.', '#######'],
    ],
    solution: [['A', 'C', 'L', 'M', 'N'], ['B', 'E'], ['G', 'J', 'K']],
  },
  {
    id: 'E06', name: 'Pirámide escalonada', nameEn: 'Step Pyramid',
    board: ['.AABBB.', '.ACDDD.', '.ACEEE.', 'FGCHIE.', 'FGHHHEJ', 'KKLLMMJ', 'KKLLMMN'],
    targets: [
      ['.......', '.......', '.#####.', '.#.#.#.', '.#####.', '#######', '#######'],
      ['.......', '.......', '.......', '...#...', '..###..', '#######', '#######'],
      ['.......', '.......', '.......', '...#...', '..###..', '.#####.', '.#####.'],
    ],
    solution: [['B', 'C', 'D', 'I', 'K', 'N'], ['A', 'E'], ['F', 'J']],
  },
  {
    id: 'E07', name: 'Cohete', nameEn: 'Rocket',
    board: ['..ABBB.', '.AACDBE', '.FFCCCE', '.FGGHHE', '.IJGHKE', 'LIJJMKN', 'LIIOKKN'],
    targets: [
      ['.......', '...#...', '.#####.', '.#####.', '.#####.', '#######', '###.###'],
      ['.......', '.......', '...#...', '.#####.', '.#####.', '..###..', '..###..'],
      ['.......', '.......', '.......', '...#...', '.#####.', '.##.##.', '..###..'],
    ],
    solution: [['A', 'B', 'D', 'E', 'O'], ['I', 'K', 'L', 'N'], ['G', 'M']],
  },
  {
    id: 'E08', name: 'Templo', nameEn: 'Temple',
    board: ['ABBBCCC', 'AA.BDDC', 'AEEEFF.', '.EGGGH.', '.EIJJH.', 'KKLMJHH', 'KKLLNOO'],
    targets: [
      ['.......', '.......', '.#####.', '.#...#.', '.#####.', '#######', '#######'],
      ['.......', '.......', '.#####.', '.#...#.', '.#...#.', '##...##', '#######'],
      ['.......', '.......', '.#####.', '.#...#.', '.#...#.', '##...##', '##...##'],
    ],
    solution: [['A', 'B', 'C', 'F', 'G'], ['J', 'L'], ['I', 'M', 'N']],
  },
];

export const EVOLUTION_LEVELS = EVOLUTION_DEFS.map((def) => parseEvolution(def));
