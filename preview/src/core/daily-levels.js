// Catálogo del reto diario contrarreloj (R3.2): datos estáticos, no se generan durante la partida.
//
// Son los 26 niveles de la campaña anterior a R2.2 que ya no están en ella (aprobados en M2 y
// M3.1 y validados entonces), sin los dos más sencillos de 4×4 (Gancho y Columna: 2 y 3
// toques). Así ninguno se ha jugado en la campaña actual. Tableros, figuras y soluciones son
// idénticos a los originales (tools/level-lab/legacy-levels.js); una prueba lo comprueba y
// vuelve a verificar que cada uno se resuelve. Orden: de menor a mayor dificultad (laboratorio).
//
// Tiempos de cada nivel de dificultad (segundos): 3 estrellas hasta el primero, 2 hasta el
// segundo y 1 hasta el tercero. Se ajustan aquí, por nivel de dificultad, o en un reto
// concreto con `times: [a, b, c]`.
import { parseLevel } from './level.js?v=877db67';

export const DAILY_TIERS = Object.freeze({
  normal: Object.freeze([30, 60, 90]),
  dificil: Object.freeze([45, 90, 135]),
  experto: Object.freeze([60, 120, 180]),
});

export const DAILY_DEFS = [
  {
    // 6×6 · 11 piezas · 4 toques · caen 3 · señuelo 4 · soluciones 2 · dificultad 23 · antes nivel 31 de la campaña
    id: 'D01', source: 'L31', name: 'Puente colgante', nameEn: 'Suspension Bridge', tier: 'normal',
    board: ['ABBBBC', 'ADDDDC', 'AEFFGC', 'HEFFGC', 'HEIIGJ', 'HKKKGJ'],
    target: ['#....#', '#....#', '######', '#.##.#', '#.##.#', '#.##.#'],
    solution: ['D', 'E', 'G', 'K'],
  },
  {
    // 6×6 · 14 piezas · 6 toques · caen 3 · señuelo 5 · soluciones 2 · dificultad 25.1 · antes nivel 35 de la campaña
    id: 'D02', source: 'L35', name: 'Gato', nameEn: 'Cat', tier: 'normal',
    board: ['A.BBCC', 'AA.BDE', 'FFDDDE', 'GGHHIE', 'GJKKIE', 'GLLMMN'],
    target: ['......', '#....#', '##..##', '######', '#.##.#', '######'],
    solution: ['B', 'C', 'F', 'I', 'J', 'K'],
  },
  {
    // 6×6 · 13 piezas · 8 toques · caen 2 · señuelo 5 · soluciones 1 · dificultad 27 · antes nivel 36 de la campaña
    id: 'D03', source: 'L36', name: 'Barco', nameEn: 'Ship', tier: 'normal',
    board: ['..AABC', 'DDDEFC', 'GDHEFC', 'GGHEEI', 'JHHIII', 'JKLLLM'],
    target: ['......', '...#..', '...##.', '...###', '######', '.####.'],
    solution: ['A', 'C', 'F', 'G', 'H', 'J', 'K', 'M'],
  },
  {
    // 6×6 · 13 piezas · 7 toques · caen 3 · señuelo 5 · soluciones 1 · dificultad 27 · antes nivel 37 de la campaña
    id: 'D04', source: 'L37', name: 'Copa grande', nameEn: 'Big Cup', tier: 'normal',
    board: ['ABBCCD', 'AABCDD', 'EFB.GG', 'EHHIIG', 'EEHIJG', 'KLLIMM'],
    target: ['......', '#....#', '##..##', '.####.', '..##..', '.####.'],
    solution: ['B', 'C', 'E', 'F', 'G', 'K', 'M'],
  },
  {
    // 6×6 · 13 piezas · 5 toques · caen 3 · señuelo 4 · soluciones 1 · dificultad 27.4 · antes nivel 38 de la campaña
    id: 'D05', source: 'L38', name: 'Ancla grande', nameEn: 'Big Anchor', tier: 'normal',
    board: ['AABB.C', 'A.BBCC', 'DDDEEE', 'FGDHIJ', 'FFKHLJ', 'MMKHLL'],
    target: ['..##..', '..##..', '######', '..##..', '#.##.#', '######'],
    solution: ['A', 'C', 'G', 'L', 'M'],
  },
  {
    // 6×6 · 11 piezas · 4 toques · caen 3 · señuelo 6 · soluciones 2 · dificultad 28.2 · antes nivel 39 de la campaña
    id: 'D06', source: 'L39', name: 'Faro', nameEn: 'Lighthouse', tier: 'normal',
    board: ['AABC..', 'ABBCC.', 'ADBCEF', 'DDGGEH', 'IIJGKH', 'IIJGKH'],
    target: ['..##..', '.####.', '..##..', '..##..', '.####.', '######'],
    solution: ['A', 'H', 'I', 'K'],
  },
  {
    // 6×6 · 11 piezas · 5 toques · caen 3 · señuelo 7 · soluciones 2 · dificultad 28.3 · antes nivel 40 de la campaña
    id: 'D07', source: 'L40', name: 'Escalones', nameEn: 'Steps', tier: 'normal',
    board: ['AAB..C', '.DB.EF', 'DDBGEE', 'HHHGEI', 'HJJGGI', 'KKJIII'],
    target: ['......', '....##', '...###', '..####', '.#####', '######'],
    solution: ['A', 'F', 'H', 'J', 'K'],
  },
  {
    // 7×7 · 15 piezas · 7 toques · caen 4 · señuelo 9 · soluciones 2 · dificultad 34 · antes nivel 46 de la campaña
    id: 'D08', source: 'L46', name: 'Reloj de arena', nameEn: 'Hourglass', tier: 'dificil',
    board: ['AAABBBB', 'CADDDDE', 'CCFFFFE', 'GGHHHEE', 'IIIHJJK', 'ILMNNKK', 'LLMMOOO'],
    target: ['.......', '#######', '.#####.', '..###..', '...#...', '..###..', '#######'],
    solution: ['C', 'E', 'F', 'I', 'J', 'K', 'L'],
  },
  {
    // 7×7 · 17 piezas · 8 toques · caen 4 · señuelo 6 · soluciones 1 · dificultad 34.6 · antes nivel 47 de la campaña
    id: 'D09', source: 'L47', name: 'Escudo', nameEn: 'Shield', tier: 'dificil',
    board: ['AAA.BBB', 'CCADEEE', 'FCGDHHI', 'FFJDDKI', 'FJJJKKI', 'LLMMMNI', 'OLPQNNN'],
    target: ['.......', '#######', '#######', '.#####.', '.#####.', '..###..', '...#...'],
    solution: ['F', 'G', 'H', 'I', 'L', 'N', 'O', 'P'],
  },
  {
    // 7×7 · 16 piezas · 5 toques · caen 4 · señuelo 7 · soluciones 1 · dificultad 35.2 · antes nivel 48 de la campaña
    id: 'D10', source: 'L48', name: 'Corona real', nameEn: 'Royal Crown', tier: 'dificil',
    board: ['.A.B..C', 'DAAB.CC', 'DEEBBBC', 'DFEGGHI', 'JKLGMHN', 'JKLOMPN', 'JJLLMMM'],
    target: ['.......', '#..#..#', '##.#.##', '#######', '#.#.#.#', '#######', '#######'],
    solution: ['E', 'G', 'H', 'I', 'K'],
  },
  {
    // 7×7 · 18 piezas · 8 toques · caen 4 · señuelo 5 · soluciones 2 · dificultad 37.6 · antes nivel 49 de la campaña
    id: 'D11', source: 'L49', name: 'Árbol grande', nameEn: 'Big Tree', tier: 'dificil',
    board: ['.ABCCD.', 'AABECF.', 'GGBBHHH', 'GIIIIHJ', 'KLMNOJJ', 'KLPNQQJ', 'KLPNQQR'],
    target: ['..###..', '.#####.', '#######', '.#####.', '...#...', '...#...', '..###..'],
    solution: ['F', 'G', 'J', 'K', 'L', 'P', 'Q', 'R'],
  },
  {
    // 7×7 · 16 piezas · 5 toques · caen 4 · señuelo 8 · soluciones 1 · dificultad 37.8 · antes nivel 50 de la campaña
    id: 'D12', source: 'L50', name: 'Castillo', nameEn: 'Castle', tier: 'dificil',
    board: ['A.B.C..', 'AAACCCD', 'EEEFFFD', 'GHEIJKD', 'GHLIJKM', 'GGJJJKK', 'NNNOPPP'],
    target: ['.......', '#.#.#.#', '#######', '##...##', '##...##', '##.#.##', '#######'],
    solution: ['E', 'F', 'J', 'L', 'O'],
  },
  {
    // 7×7 · 16 piezas · 10 toques · caen 5 · señuelo 10 · soluciones 1 · dificultad 40 · antes nivel 55 de la campaña
    id: 'D13', source: 'L55', name: 'Rueda', nameEn: 'Wheel', tier: 'dificil',
    board: ['..AAABB', 'CDAEFF.', 'CDGEHH.', 'CIGEHJ.', 'KLLMJJ.', 'KNLMOO.', 'KNNPPO.'],
    target: ['.......', '.......', '..###..', '.##.##.', '.#...#.', '.##.##.', '..###..'],
    solution: ['B', 'C', 'E', 'G', 'H', 'I', 'K', 'M', 'N', 'O'],
  },
  {
    // 7×7 · 16 piezas · 10 toques · caen 5 · señuelo 13 · soluciones 1 · dificultad 41.8 · antes nivel 56 de la campaña
    id: 'D14', source: 'L56', name: 'Linterna', nameEn: 'Lantern', tier: 'dificil',
    board: ['..AAABB', 'CDAEEEB', 'CDFGHEB', 'CIFGGG.', 'JKKKLL.', 'JMKNNN.', 'JMOPPN.'],
    target: ['.......', '.......', '..###..', '.#####.', '.#...#.', '.#####.', '..###..'],
    solution: ['B', 'C', 'F', 'G', 'H', 'I', 'J', 'M', 'N', 'O'],
  },
  {
    // 7×7 · 16 piezas · 7 toques · caen 5 · señuelo 11 · soluciones 1 · dificultad 42.1 · antes nivel 57 de la campaña
    id: 'D15', source: 'L57', name: 'Llave', nameEn: 'Key', tier: 'dificil',
    board: ['ABBCCCC', 'ADEEEFF', 'ADDDGHI', 'JKKKGHI', 'JLLGGHM', 'NLOPPHM', 'NNNPPMM'],
    target: ['.......', '.......', '###....', '#.#####', '###.#.#', '###.#.#', '#######'],
    solution: ['C', 'D', 'H', 'I', 'J', 'K', 'P'],
  },
  {
    // 7×7 · 17 piezas · 10 toques · caen 5 · señuelo 12 · soluciones 1 · dificultad 44.7 · antes nivel 59 de la campaña
    id: 'D16', source: 'L59', name: 'Tortuga', nameEn: 'Turtle', tier: 'dificil',
    board: ['AABBC..', '.DBECC.', 'DDFEGHH', 'IJFEGGK', 'IIIELKK', 'MNNOPPQ', 'MNOOOPQ'],
    target: ['.......', '.......', '..###..', '.#####.', '##.#.##', '.#####.', '.#.#.#.'],
    solution: ['A', 'F', 'G', 'I', 'J', 'K', 'L', 'M', 'O', 'Q'],
  },
  {
    // 8×8 · 20 piezas · 9 toques · caen 6 · señuelo 10 · soluciones 1 · dificultad 46 · antes nivel 62 de la campaña
    id: 'D17', source: 'L62', name: 'Diadema', nameEn: 'Tiara', tier: 'experto',
    board: ['A.BB..C.', 'DD.EECCF', 'GD.EE.FF', 'GGHHH.II', 'JKHLLMMM', 'JKKNNMOP', 'JQQQRMOP', 'JQSRRTTP'],
    target: ['........', '........', '#..##..#', '##.##.##', '########', '#.#..#.#', '########', '##.##.##'],
    solution: ['B', 'C', 'G', 'I', 'K', 'L', 'N', 'S', 'T'],
  },
  {
    // 8×8 · 21 piezas · 11 toques · caen 7 · señuelo 13 · soluciones 2 · dificultad 47.9 · antes nivel 65 de la campaña
    id: 'D18', source: 'L65', name: 'Fortaleza', nameEn: 'Fortress', tier: 'experto',
    board: ['AABBCCCC', 'DDDDEEEF', 'GHIIIJEF', 'GHIKLMNO', 'HHKKLMNO', 'PQRRRRNS', 'PQQQTTTS', 'PPPUUUUS'],
    target: ['........', '........', '########', '#......#', '#.####.#', '#.#..#.#', '#.####.#', '########'],
    solution: ['A', 'B', 'E', 'H', 'J', 'K', 'L', 'N', 'O', 'Q', 'T'],
  },
  {
    // 8×8 · 20 piezas · 8 toques · caen 6 · señuelo 8 · soluciones 1 · dificultad 49.3 · antes nivel 66 de la campaña
    id: 'D19', source: 'L66', name: 'Mariposa', nameEn: 'Butterfly', tier: 'experto',
    board: ['..AAAABC', 'DDEFF.BC', 'GGG.FHII', 'JJG.FHHH', 'JKKKKLLM', 'NOPQQLMM', 'OOPPPLRR', 'SSSTTTRR'],
    target: ['........', '........', '##....##', '###..###', '########', '.##..##.', '########', '###..###'],
    solution: ['A', 'F', 'G', 'I', 'M', 'N', 'Q', 'T'],
  },
  {
    // 8×8 · 20 piezas · 10 toques · caen 6 · señuelo 15 · soluciones 1 · dificultad 50.5 · antes nivel 68 de la campaña
    id: 'D20', source: 'L68', name: 'Tractor', nameEn: 'Tractor', tier: 'experto',
    board: ['.AABB.CC', '.ADDBE.C', 'FFFDGEHH', 'FIGGGEJJ', 'IIKLLEJM', 'NOPPPQJM', 'NOORQQSM', 'NOTRRRSM'],
    target: ['........', '........', '.####...', '.#..#...', '########', '########', '.##..##.', '.##..##.'],
    solution: ['C', 'D', 'G', 'I', 'K', 'M', 'N', 'Q', 'R', 'S'],
  },
  {
    // 8×8 · 21 piezas · 12 toques · caen 6 · señuelo 13 · soluciones 2 · dificultad 51.9 · antes nivel 70 de la campaña
    id: 'D21', source: 'L70', name: 'Velero', nameEn: 'Sailboat', tier: 'experto',
    board: ['..AB.CD.', '.AAEECD.', 'FFFEGCH.', 'FIJEGCH.', 'KJJLMMH.', 'KKKLMNNN', 'OOOPPQRN', 'SSOTTQUU'],
    target: ['........', '........', '...#....', '...##...', '...###..', '########', '#.#..#.#', '.######.'],
    solution: ['A', 'C', 'D', 'G', 'H', 'I', 'K', 'L', 'O', 'S', 'T', 'U'],
  },
  {
    // 8×8 · 20 piezas · 10 toques · caen 6 · señuelo 18 · soluciones 1 · dificultad 52.3 · antes nivel 71 de la campaña
    id: 'D22', source: 'L71', name: 'Partenón', nameEn: 'Parthenon', tier: 'experto',
    board: ['..AAAAB.', 'CDDEEEBB', 'CDFEGHHI', 'CFFFGGHI', 'CJKLMMNI', 'JJKLOMNN', 'PQKLLMNR', 'PSSSTTTR'],
    target: ['........', '........', '..####..', '.######.', '########', '#.#..#.#', '#.#..#.#', '########'],
    solution: ['F', 'G', 'H', 'J', 'L', 'N', 'O', 'P', 'Q', 'R'],
  },
  {
    // 8×8 · 22 piezas · 11 toques · caen 6 · señuelo 14 · soluciones 2 · dificultad 52.5 · antes nivel 72 de la campaña
    id: 'D23', source: 'L72', name: 'Acueducto', nameEn: 'Aqueduct', tier: 'experto',
    board: ['AABCCCDD', 'AEBFFCGD', 'HHHFFIGJ', 'HKLLIIIJ', 'MKLNOPPP', 'MKKNNNQR', 'STTUUQQR', 'SSSUVVVV'],
    target: ['........', '........', '########', '#.#..#.#', '########', '#..##..#', '#..##..#', '########'],
    solution: ['E', 'G', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'Q', 'T'],
  },
  {
    // 8×8 · 20 piezas · 11 toques · caen 6 · señuelo 13 · soluciones 1 · dificultad 52.8 · antes nivel 73 de la campaña
    id: 'D24', source: 'L73', name: 'Molino', nameEn: 'Windmill', tier: 'experto',
    board: ['.AABB.CC', 'DDAEFFFG', 'HIAEEFJG', 'HKKKJJJG', 'HHKLLLMG', 'NNOPPLQQ', 'NROPSSQQ', 'NOOTTTQQ'],
    target: ['........', '........', '##.##.##', '.######.', '..#..#..', '..####..', '..#..#..', '.######.'],
    solution: ['A', 'E', 'G', 'H', 'I', 'J', 'N', 'P', 'Q', 'R', 'S'],
  },
  {
    // 8×8 · 20 piezas · 12 toques · caen 6 · señuelo 14 · soluciones 1 · dificultad 52.9 · antes nivel 74 de la campaña
    id: 'D25', source: 'L74', name: 'Nave', nameEn: 'Spaceship', tier: 'experto',
    board: ['A.BCCDDD', 'A.BCEEF.', 'A.GGGEFF', 'HIIIGJ.K', 'HILJJJ.K', 'MNLOPPPQ', 'MMLRRSPQ', 'TTLRRSQQ'],
    target: ['........', '........', '...##...', '..####..', '..#..#..', '.######.', '##.##.##', '#..##..#'],
    solution: ['A', 'D', 'F', 'G', 'J', 'L', 'M', 'N', 'O', 'Q', 'S', 'T'],
  },
  {
    // 8×8 · 22 piezas · 12 toques · caen 6 · señuelo 14 · soluciones 1 · dificultad 53.9 · antes nivel 75 de la campaña
    id: 'D26', source: 'L75', name: 'Pirámide hueca', nameEn: 'Hollow Pyramid', tier: 'experto',
    board: ['AABCCDDD', 'AEBCF..D', 'AEGGFHHD', 'EEIGJJ.K', 'LLLLMNNK', 'OOOPQQQR', 'SSOPQTUR', 'VVOPUUUR'],
    target: ['........', '........', '...##...', '..####..', '.##..##.', '.######.', '##.##.##', '########'],
    solution: ['A', 'D', 'F', 'H', 'I', 'M', 'O', 'P', 'R', 'S', 'T', 'V'],
  },
];

/** Retos del catálogo: nivel listo para jugar y sus tiempos (segundos) para 3, 2 y 1 estrellas. */
export const DAILY_LEVELS = DAILY_DEFS.map((def) => ({
  ...parseLevel(def),
  nameEn: def.nameEn,
  tier: def.tier,
  times: Object.freeze([...(def.times ?? DAILY_TIERS[def.tier])]),
}));
