// Campaña de Shape Logic: 100 niveles prediseñados (datos estáticos).
// Generado con tools/level-lab a partir de tools/level-lab/specs.js
// (pwsh -File tools/build-levels.ps1). Para cambiar un nivel, editar specs.js y regenerar.
// 'solution' lista los toques de la solución, en cualquier orden (una pieza vinculada se
// lleva a su pareja: un toque por pareja). Mecánicas especiales (R2): fixed, links y colors
// (ver level.js).
import { parseLevel } from './level.js?v=26749c4';

export const LEVEL_DEFS = [
  {
    // 4×4 · Aprendizaje · clásico · 2 piezas · conservar 1 · caen 0 · señuelo 0 · soluciones 1 · R2.2 n.º 1
    id: 'L01',
    name: 'Primer toque',
    nameEn: 'First Touch',
    board: ['....', 'AA..', 'BB..', 'BB..'],
    target: ['....', '....', '##..', '##..'],
    solution: ['A'],
  },
  {
    // 4×4 · Aprendizaje · clásico · 4 piezas · conservar 1 · caen 0 · señuelo 0 · soluciones 1 · R2.2 n.º 2
    id: 'L02',
    name: 'Recorte',
    nameEn: 'Cutout',
    board: ['AA..', 'BC..', 'BCDD', 'BBBD'],
    target: ['....', '#...', '#...', '###.'],
    solution: ['A', 'C', 'D'],
  },
  {
    // 4×4 · Aprendizaje · clásico · 4 piezas · conservar 2 · caen 0 · señuelo 0 · soluciones 1 · R2.2 n.º 3
    id: 'L03',
    name: 'Escalón',
    nameEn: 'Step',
    board: ['AAAA', 'BCCC', 'BB.C', 'BDD.'],
    target: ['....', '#...', '##..', '###.'],
    solution: ['A', 'C'],
  },
  {
    // 4×4 · Aprendizaje · clásico · 4 piezas · conservar 3 · caen 0 · señuelo 0 · soluciones 1 · R2.2 n.º 4
    id: 'L04',
    name: 'Torres',
    nameEn: 'Towers',
    board: ['A..B', 'ACCB', 'A.CB', 'ADDB'],
    target: ['#..#', '#..#', '#..#', '####'],
    solution: ['C'],
  },
  {
    // 4×4 · Aprendizaje · clásico · 5 piezas · conservar 2 · caen 0 · señuelo 0 · soluciones 1 · R2.2 n.º 5
    id: 'L05',
    name: 'Flecha',
    nameEn: 'Arrow',
    board: ['.A..', 'AAAB', 'CDEB', 'CDEB'],
    target: ['.#..', '###.', '.#..', '.#..'],
    solution: ['B', 'C', 'E'],
  },
  {
    // 4×4 · Gravedad · clásico · 5 piezas · conservar 3 · caen 1 · señuelo 1 · soluciones 1 · R2.2 n.º 6
    id: 'L06',
    name: 'Puerta',
    nameEn: 'Door',
    board: ['ABBB', 'ACCB', 'ADE.', 'DDE.'],
    target: ['....', '###.', '#.#.', '#.#.'],
    solution: ['B', 'D'],
  },
  {
    // 4×4 · Gravedad · clásico · 5 piezas · conservar 3 · caen 1 · señuelo 1 · soluciones 1 · R2.2 n.º 7
    id: 'L07',
    name: 'Silla',
    nameEn: 'Chair',
    board: ['A.BB', 'A.CB', 'DDCB', 'DEE.'],
    target: ['#...', '#...', '###.', '#.#.'],
    solution: ['B', 'E'],
  },
  {
    // 4×4 · Gravedad · clásico · 4 piezas · conservar 2 · caen 2 · señuelo 3 · soluciones 1 · R2.2 n.º 8
    id: 'L08',
    name: 'Corona',
    nameEn: 'Crown',
    board: ['A.BC', 'ABBC', 'AABC', 'DDDC'],
    target: ['....', '#.#.', '###.', '###.'],
    solution: ['C', 'D'],
  },
  {
    // 4×4 · Gravedad · clásico · 5 piezas · conservar 1 · caen 1 · señuelo 4 · soluciones 1 · R2.2 n.º 9
    id: 'L09',
    name: 'Caída',
    nameEn: 'Drop',
    board: ['AAAB', 'CADB', 'CEDB', 'CEEB'],
    target: ['....', '....', '###.', '.#..'],
    solution: ['B', 'C', 'D', 'E'],
  },
  {
    // 4×4 · Gravedad · clásico · 5 piezas · conservar 2 · caen 2 · señuelo 5 · soluciones 2 · R2.2 n.º 10
    id: 'L10',
    name: 'Banco',
    nameEn: 'Bench',
    board: ['...A', 'BBBA', 'BCDE', 'CCDE'],
    target: ['....', '....', '####', '#..#'],
    solution: ['C', 'D', 'E'],
  },
  {
    // 4×4 · Piezas fijas · fijas ×1 · 4 piezas · conservar 2 · caen 0 · señuelo 0 · soluciones 1 · diseño a mano
    id: 'L11',
    name: 'Repisa',
    nameEn: 'Ledge',
    board: ['.A..', 'XXX.', 'B.C.', 'B.C.'],
    target: ['.#..', '###.', '....', '....'],
    fixed: ['X'],
    solution: ['B', 'C'],
  },
  {
    // 4×4 · Piezas fijas · clásico · 6 piezas · conservar 3 · caen 1 · señuelo 2 · soluciones 1 · R2.2 n.º 13
    id: 'L12',
    name: 'Zigzag',
    nameEn: 'Zigzag',
    board: ['AABB', '.ACC', '.DDC', 'EEFF'],
    target: ['....', '..##', '.##.', '##..'],
    solution: ['A', 'C', 'F'],
  },
  {
    // 4×4 · Piezas fijas · fijas ×1 · 4 piezas · conservar 2 · caen 1 · señuelo 3 · soluciones 1 · Mesa de R2.2 con una pieza fija (D; antes 11.8)
    id: 'L13',
    name: 'Mesita',
    nameEn: 'Side Table',
    board: ['AAA.', 'BCC.', 'BDC.', 'BDC.'],
    target: ['....', '###.', '.#..', '.#..'],
    fixed: ['D'],
    solution: ['B', 'C'],
  },
  {
    // 5×5 · Fijas y habilidades · clásico · 6 piezas · conservar 3 · caen 1 · señuelo 2 · soluciones 1 · R2.2 n.º 14
    id: 'L14',
    name: 'Casa',
    nameEn: 'House',
    board: ['.A.BB', '.ACBB', '.ACC.', 'DEFF.', 'DEEF.'],
    target: ['.....', '..#..', '.###.', '.###.', '.#.#.'],
    solution: ['B', 'D', 'E'],
  },
  {
    // 5×5 · Fijas y habilidades · fijas ×1 · 9 piezas · conservar 5 · caen 1 · señuelo 2 · soluciones 1 · R2.2 n.º 23
    id: 'L15',
    name: 'Balcón',
    nameEn: 'Balcony',
    board: ['AABBB', 'ACC.B', '.DDDE', 'FGGEE', 'FHGII'],
    target: ['.....', '.##..', '.###.', '#...#', '##.##'],
    fixed: ['D'],
    solution: ['A', 'B', 'G', 'I'],
  },
  {
    // 5×5 · Fijas y habilidades · clásico · 6 piezas · conservar 3 · caen 1 · señuelo 2 · soluciones 1 · R2.2 n.º 16
    id: 'L16',
    name: 'Vela',
    nameEn: 'Candle',
    board: ['.ABC.', '.ABCC', 'DABE.', 'DFBE.', 'DFEE.'],
    target: ['..#..', '..#..', '.###.', '.###.', '.###.'],
    solution: ['C', 'D', 'F'],
  },
  {
    // 5×5 · Fijas y habilidades · fijas ×1 · 8 piezas · conservar 5 · caen 1 · señuelo 1 · soluciones 1 · nuevo · semilla 17155
    id: 'L17',
    name: 'Muelle',
    nameEn: 'Pier',
    board: ['..A..', '.AABB', 'CDDDD', 'CEFFG', 'HEFFG'],
    target: ['.....', '...##', '.####', '##..#', '##..#'],
    fixed: ['D'],
    solution: ['A', 'F', 'H'],
  },
  {
    // 5×5 · Fijas y habilidades · clásico · 7 piezas · conservar 3 · caen 1 · señuelo 2 · soluciones 1 · R2.2 n.º 17
    id: 'L18',
    name: 'Martillo',
    nameEn: 'Hammer',
    board: ['AABBB', 'ACD..', 'EDD..', 'EFG..', 'EFG..'],
    target: ['.....', '###..', '###..', '.#...', '.#...'],
    solution: ['B', 'C', 'E', 'G'],
  },
  {
    // 5×5 · Fijas y habilidades · fijas ×1 · 9 piezas · conservar 4 · caen 2 · señuelo 3 · soluciones 1 · Puente de R2.2 con una pieza fija (I; antes 19.3)
    id: 'L19',
    name: 'Viaducto',
    nameEn: 'Viaduct',
    board: ['AAAAB', 'CCCBB', 'DEFGG', 'DEFFG', 'EEHHI'],
    target: ['.....', '.....', '#####', '#...#', '#...#'],
    fixed: ['I'],
    solution: ['A', 'B', 'E', 'F', 'H'],
  },
  {
    // 5×5 · Fijas y habilidades · clásico · 7 piezas · conservar 4 · caen 1 · señuelo 1 · soluciones 1 · R2.2 n.º 18
    id: 'L20',
    name: 'Escalera',
    nameEn: 'Staircase',
    board: ['..A.B', 'CAABB', 'CCAD.', 'EEEF.', 'EGGF.'],
    target: ['.....', '#....', '##...', '###..', '####.'],
    solution: ['A', 'B', 'F'],
  },
  {
    // 5×5 · Colores · colores ×2 · 4 piezas · conservar 2 · caen 2 · señuelo 4 · soluciones 1 · R2.2 n.º 31
    id: 'L21',
    name: 'Dos tonos',
    nameEn: 'Two Tones',
    board: ['.....', '.A.B.', '.A.B.', '.C.D.', '.C.D.'],
    target: ['.....', '.....', '.....', '.c.m.', '.c.m.'],
    colors: { A: 'c', B: 'm', C: 'm', D: 'c' },
    solution: ['C', 'D'],
  },
  {
    // 5×5 · Colores · clásico · 8 piezas · conservar 3 · caen 2 · señuelo 4 · soluciones 1 · R2.2 n.º 19
    id: 'L22',
    name: 'Cáliz',
    nameEn: 'Chalice',
    board: ['ABB.C', 'AABCC', 'DD.EE', 'FGGGE', 'FFGHH'],
    target: ['.....', '#...#', '##.##', '.###.', '..#..'],
    solution: ['B', 'D', 'E', 'F', 'H'],
  },
  {
    // 5×5 · Colores · colores ×3 · 8 piezas · conservar 5 · caen 1 · señuelo 1 · soluciones 1 · nuevo · semilla 23026
    id: 'L23',
    name: 'Bandera',
    nameEn: 'Flag',
    board: ['.AAAB', '.CABB', 'DE.FF', 'DD.FF', 'GGHHH'],
    target: ['.....', '.....', 'cc.mm', 'cc.mm', 'aaaaa'],
    colors: { A: 'm', B: 'a', C: 'c', D: 'c', E: 'm', F: 'm', G: 'a', H: 'a' },
    solution: ['A', 'B', 'E'],
  },
  {
    // 5×5 · Colores · clásico · 8 piezas · conservar 2 · caen 2 · señuelo 4 · soluciones 1 · R2.2 n.º 15
    id: 'L24',
    name: 'Señuelo',
    nameEn: 'Decoy',
    board: ['..AAA', '.BB..', '.BCD.', 'EFCD.', 'EFCGH'],
    target: ['.....', '.....', '.....', '.###.', '.#.#.'],
    solution: ['A', 'C', 'E', 'F', 'G', 'H'],
  },
  {
    // 5×5 · Colores · colores ×3 · 8 piezas · conservar 5 · caen 1 · señuelo 2 · soluciones 1 · nuevo · semilla 25012
    id: 'L25',
    name: 'Mosaico',
    nameEn: 'Mosaic',
    board: ['.A.BB', '.ACDD', '.ECFD', '.ECF.', 'GGGHH'],
    target: ['.....', '..m..', '.cmc.', '.cmc.', 'aaaaa'],
    colors: { A: 'c', B: 'c', C: 'm', D: 'c', E: 'a', F: 'c', G: 'a', H: 'a' },
    solution: ['B', 'D', 'E'],
  },
  {
    // 5×5 · Fijas y colores · fijas ×2 + colores ×4 · 11 piezas · conservar 7 · caen 1 · señuelo 2 · soluciones 1 · nuevo · semilla 26021
    id: 'L26',
    name: 'Vitrina',
    nameEn: 'Display Case',
    board: ['ABBCC', 'ADDEC', 'AFEE.', 'GGGHH', 'IIJKK'],
    target: ['.....', '.mmc.', '.mcc.', 'vvvvv', 'aa.aa'],
    fixed: ['G', 'H'],
    colors: { A: 'a', B: 'm', C: 'a', D: 'c', E: 'c', F: 'm', G: 'v', H: 'v', I: 'a', J: 'a', K: 'a' },
    solution: ['A', 'C', 'D', 'J'],
  },
  {
    // 5×5 · Fijas y colores · clásico · 8 piezas · conservar 3 · caen 2 · señuelo 4 · soluciones 1 · R2.2 n.º 20
    id: 'L27',
    name: 'Serpiente',
    nameEn: 'Snake',
    board: ['AABB.', 'CDDD.', 'CEED.', 'CCFFG', 'HHGGG'],
    target: ['.....', '##...', '.###.', '...##', '..###'],
    solution: ['B', 'C', 'E', 'F', 'H'],
  },
  {
    // 5×5 · Fijas y colores · fijas ×1 + colores ×4 · 10 piezas · conservar 6 · caen 1 · señuelo 2 · soluciones 1 · nuevo · semilla 28000
    id: 'L28',
    name: 'Jardinera',
    nameEn: 'Planter',
    board: ['AA.BB', 'CC.BB', 'DD.EE', 'FGGGE', 'HHIJJ'],
    target: ['.....', 'cc.mm', 'cc.mm', '.vvv.', 'aa.aa'],
    fixed: ['G'],
    colors: { A: 'm', B: 'm', C: 'c', D: 'c', E: 'v', F: 'v', G: 'v', H: 'a', I: 'a', J: 'a' },
    solution: ['A', 'E', 'F', 'I'],
  },
  {
    // 5×5 · Fijas y colores · clásico · 8 piezas · conservar 4 · caen 2 · señuelo 4 · soluciones 1 · R2.2 n.º 22
    id: 'L29',
    name: 'Robot',
    nameEn: 'Robot',
    board: ['.AAA.', '.BBCC', 'DDDCE', 'FDGCE', 'FHGEE'],
    target: ['.....', '.###.', '#####', '.#.#.', '.#.#.'],
    solution: ['B', 'E', 'F', 'G'],
  },
  {
    // 5×5 · Fijas y colores · fijas ×1 + colores ×3 · 8 piezas · conservar 6 · caen 1 · señuelo 2 · soluciones 1 · nuevo · semilla 30019
    id: 'L30',
    name: 'Mostrador',
    nameEn: 'Counter',
    board: ['.AABB', '.CCDB', '.EDD.', '.FFF.', 'GGGHH'],
    target: ['.....', '.mmc.', '.mcc.', '.ccc.', 'aaaaa'],
    fixed: ['F'],
    colors: { A: 'm', B: 'c', C: 'a', D: 'c', E: 'm', F: 'c', G: 'a', H: 'a' },
    solution: ['B', 'C'],
  },
  {
    // 5×5 · Vinculadas · parejas ×1 · 5 piezas · conservar 2 · caen 2 · señuelo 4 · soluciones 1 · R2.2 n.º 46
    id: 'L31',
    name: 'Gemelos',
    nameEn: 'Twins',
    board: ['.....', 'A...B', 'A...B', 'C.E.D', 'CCE.D'],
    target: ['.....', '.....', '.....', '#...#', '#...#'],
    links: [['C', 'D']],
    solution: ['C', 'E'],
  },
  {
    // 6×6 · Vinculadas · parejas ×1 · 8 piezas · conservar 4 · caen 2 · señuelo 2 · soluciones 1 · nuevo · semilla 33024
    id: 'L32',
    name: 'Columpio',
    nameEn: 'Swing',
    board: ['.AAAA.', '.BCCCC', '.B..D.', '.BDDD.', 'EEFFG.', 'HHFFGG'],
    target: ['......', '......', '.#..#.', '.####.', '.#..#.', '##..##'],
    links: [['C', 'H']],
    solution: ['A', 'C', 'F'],
  },
  {
    // 6×6 · Vinculadas · clásico · 11 piezas · conservar 6 · caen 3 · señuelo 3 · soluciones 1 · R2.2 n.º 26
    id: 'L33',
    name: 'Corazón',
    nameEn: 'Heart',
    board: ['.AA.B.', '.CADBB', 'ECCDDD', 'EEFGGH', 'IFFGHH', 'IJFKKK'],
    target: ['......', '.#..#.', '######', '######', '.####.', '..##..'],
    solution: ['A', 'H', 'I', 'J', 'K'],
  },
  {
    // 6×6 · Vinculadas · clásico · 13 piezas · conservar 5 · caen 2 · señuelo 4 · soluciones 2 · R2.2 n.º 30
    id: 'L34',
    name: 'Árbol',
    nameEn: 'Tree',
    board: ['AABBCC', 'ADDDDC', 'AEEEF.', 'GGGHHH', 'IJGKLM', 'IJKKLM'],
    target: ['......', '..##..', '.####.', '######', '..##..', '..##..'],
    solution: ['A', 'C', 'E', 'F', 'I', 'J', 'L', 'M'],
  },
  {
    // 6×6 · Vinculadas · colores ×3 · 6 piezas · conservar 3 · caen 2 · señuelo 4 · soluciones 1 · R2.2 n.º 33
    id: 'L35',
    name: 'Semáforo',
    nameEn: 'Traffic Light',
    board: ['.AAA..', '.ABB..', '..CC..', '..DDE.', '..DDEE', '..FFE.'],
    target: ['......', '......', '......', '..mm..', '..aa..', '..vv..'],
    colors: { A: 'a', B: 'm', C: 'a', D: 'm', E: 'v', F: 'v' },
    solution: ['A', 'D', 'E'],
  },
  {
    // 6×6 · Vinculadas · clásico · 12 piezas · conservar 6 · caen 2 · señuelo 5 · soluciones 1 · R2.2 n.º 32
    id: 'L36',
    name: 'Robot grande',
    nameEn: 'Big Robot',
    board: ['.AAABB', '.ACCDB', 'EEECDB', 'FGGHHH', 'FIGJHK', 'FIJJLK'],
    target: ['......', '.####.', '.#..#.', '######', '.#..#.', '.#..#.'],
    solution: ['B', 'C', 'F', 'G', 'J', 'K'],
  },
  {
    // 6×6 · Vinculadas · parejas ×1 · 10 piezas · conservar 5 · caen 2 · señuelo 5 · soluciones 1 · nuevo · semilla 37015
    id: 'L37',
    name: 'Cadena',
    nameEn: 'Chain',
    board: ['AB.C..', 'ABBCC.', 'A.DEFG', 'ADDEFG', 'HHEEIJ', 'HHIIIJ'],
    target: ['......', '......', '..##..', '.####.', '##..##', '######'],
    links: [['E', 'J']],
    solution: ['A', 'B', 'E', 'F'],
  },
  {
    // 6×6 · Vinculadas · clásico · 13 piezas · conservar 7 · caen 2 · señuelo 3 · soluciones 1 · R2.2 n.º 34
    id: 'L38',
    name: 'Taza',
    nameEn: 'Mug',
    board: ['AA.B..', 'CCCBDD', 'EFFFGD', 'EHFIGG', 'JHKIII', 'JJLLMM'],
    target: ['......', '####..', '#..###', '#..#.#', '#..###', '####..'],
    solution: ['A', 'F', 'G', 'H', 'K', 'M'],
  },
  {
    // 6×6 · Vinculadas · parejas ×1 · 13 piezas · conservar 7 · caen 3 · señuelo 4 · soluciones 1 · nuevo · semilla 39009
    id: 'L39',
    name: 'Tándem',
    nameEn: 'Tandem',
    board: ['..AAA.', 'BBBBAC', 'DE..CC', 'DEE.FC', 'GHHIIJ', 'GHKKLM'],
    target: ['......', '......', '#....#', '##..##', '######', '#.##.#'],
    links: [['H', 'M']],
    solution: ['A', 'B', 'F', 'H', 'L'],
  },
  {
    // 6×6 · Vinculadas · clásico · 12 piezas · conservar 5 · caen 3 · señuelo 4 · soluciones 1 · R2.2 n.º 36
    id: 'L40',
    name: 'Tridente',
    nameEn: 'Trident',
    board: ['A.B.CD', 'A.B.CD', 'BBB.EF', 'GHHIIF', 'GJJJKF', 'LLJKKF'],
    target: ['......', '#.#.#.', '#.#.#.', '#####.', '.###..', '..#...'],
    solution: ['D', 'E', 'F', 'G', 'H', 'K', 'L'],
  },
  {
    // 6×6 · Combinaciones · fijas ×2 + parejas ×1 · 12 piezas · conservar 6 · caen 2 · señuelo 4 · soluciones 1 · nuevo · semilla 41011
    id: 'L41',
    name: 'Grúa',
    nameEn: 'Crane',
    board: ['.AAABB', '.CCAB.', '.CDDB.', 'EEEEF.', 'GHIIJ.', 'KHLIJJ'],
    target: ['......', '.###..', '...#..', '#####.', '.#..#.', '##..##'],
    fixed: ['E', 'F'],
    links: [['D', 'K']],
    solution: ['B', 'C', 'D', 'I', 'L'],
  },
  {
    // 6×6 · Combinaciones · clásico · 10 piezas · conservar 5 · caen 2 · señuelo 4 · soluciones 1 · R2.2 n.º 28
    id: 'L42',
    name: 'Pirámide',
    nameEn: 'Pyramid',
    board: ['..AA..', 'BBCA.D', 'B.CE.D', 'F.CEDD', 'GHHEI.', 'GHIIIJ'],
    target: ['......', '......', '......', '..##..', '.####.', '######'],
    solution: ['B', 'C', 'D', 'E', 'G'],
  },
  {
    // 6×6 · Combinaciones · colores ×3 · 11 piezas · conservar 7 · caen 2 · señuelo 4 · soluciones 1 · R2.2 n.º 35
    id: 'L43',
    name: 'Órgano',
    nameEn: 'Organ',
    board: ['....AA', '.BCD.A', 'BBCD.E', 'FBCDGE', 'FHCIGJ', 'KHHIGJ'],
    target: ['......', '...m..', '..cm..', '.acmc.', 'aacmca', 'aacmca'],
    colors: { A: 'm', B: 'a', C: 'c', D: 'm', E: 'c', F: 'a', G: 'c', H: 'a', I: 'm', J: 'a', K: 'a' },
    solution: ['A', 'E', 'F', 'H'],
  },
  {
    // 6×6 · Combinaciones · fijas ×2 · 12 piezas · conservar 6 · caen 2 · señuelo 3 · soluciones 1 · R2.2 n.º 29
    id: 'L44',
    name: 'Estantería',
    nameEn: 'Bookshelf',
    board: ['AAAA..', 'BB.CCC', 'DDDEE.', 'FGGGG.', 'HHHIII', 'JJJKKL'],
    target: ['......', '##....', '###...', '...##.', '...###', '#....#'],
    fixed: ['D', 'I'],
    solution: ['A', 'C', 'G', 'H', 'J', 'K'],
  },
  {
    // 6×6 · Combinaciones · clásico · 13 piezas · conservar 6 · caen 2 · señuelo 5 · soluciones 1 · R2.2 n.º 38
    id: 'L45',
    name: 'Muralla',
    nameEn: 'Wall',
    board: ['ABBB.C', 'ABDDCC', 'E.FDGC', 'EHHGGI', 'EEJJKI', 'LLMMKK'],
    target: ['......', '......', '#.##.#', '######', '##..##', '##..##'],
    solution: ['A', 'B', 'F', 'G', 'I', 'J', 'M'],
  },
  {
    // 6×6 · Combinaciones · fijas ×2 + colores ×3 · 12 piezas · conservar 7 · caen 2 · señuelo 4 · soluciones 1 · R2.2 n.º 37
    id: 'L46',
    name: 'Farol',
    nameEn: 'Street Lamp',
    board: ['AABCCC', 'ABBB.C', '.DDD..', '.EEF.G', '.HHHIJ', 'KLLJJJ'],
    target: ['......', '..m...', '.mmm..', '.aaa..', '.mmmm.', 'c....c'],
    fixed: ['H', 'I'],
    colors: { A: 'a', B: 'm', C: 'c', D: 'm', E: 'a', F: 'a', G: 'c', H: 'm', I: 'm', J: 'c', K: 'c', L: 'm' },
    solution: ['A', 'C', 'D', 'J', 'L'],
  },
  {
    // 6×6 · Combinaciones · fijas ×2 + parejas ×1 · 13 piezas · conservar 7 · caen 3 · señuelo 4 · soluciones 1 · nuevo · semilla 47019
    id: 'L47',
    name: 'Balancín',
    nameEn: 'Seesaw',
    board: ['ABBBB.', 'AACCCD', 'EEC.DD', 'FFGGGG', 'HIJJKL', 'HMJJLL'],
    target: ['......', '#....#', '##..##', '######', '..##..', '.####.'],
    fixed: ['F', 'G'],
    links: [['L', 'M']],
    solution: ['B', 'C', 'E', 'H', 'L'],
  },
  {
    // 6×6 · Combinaciones · clásico · 12 piezas · conservar 8 · caen 2 · señuelo 3 · soluciones 1 · R2.2 n.º 40
    id: 'L48',
    name: 'Cohete',
    nameEn: 'Rocket',
    board: ['AABBC.', '.DBBC.', 'EDDFC.', 'EGGFH.', 'IGGJKK', 'IIJJLK'],
    target: ['..##..', '.####.', '.####.', '.####.', '######', '#.##.#'],
    solution: ['A', 'H', 'I', 'L'],
  },
  {
    // 6×6 · Combinaciones · colores ×3 · 12 piezas · conservar 8 · caen 1 · señuelo 4 · soluciones 1 · R2.2 n.º 39
    id: 'L49',
    name: 'Arcoíris',
    nameEn: 'Rainbow',
    board: ['AAAABB', 'CCDDB.', 'CEEEFF', 'GHIIIJ', 'KHLLIJ', 'KHLLIJ'],
    target: ['......', '......', 'mmmmmm', 'mccccm', 'mcaacm', 'mcaacm'],
    colors: { A: 'm', B: 'a', C: 'm', D: 'c', E: 'm', F: 'm', G: 'm', H: 'c', I: 'c', J: 'm', K: 'm', L: 'a' },
    solution: ['B', 'C', 'D', 'E'],
  },
  {
    // 6×6 · Combinaciones · colores ×3 + parejas ×1 · 12 piezas · conservar 7 · caen 2 · señuelo 6 · soluciones 1 · nuevo · semilla 50028
    id: 'L50',
    name: 'Abanico',
    nameEn: 'Fan',
    board: ['A.BBCC', 'AA.BC.', 'ADEECF', 'DDDEFF', 'GHIIJJ', 'KKKILL'],
    target: ['......', '......', 'm....c', 'mm..cc', 'mmaacc', 'aaaaaa'],
    links: [['B', 'G']],
    colors: { A: 'm', B: 'a', C: 'c', D: 'm', E: 'a', F: 'c', G: 'm', H: 'm', I: 'm', J: 'c', K: 'a', L: 'a' },
    solution: ['B', 'C', 'D', 'I'],
  },
  {
    // 7×7 · Experto · clásico · 13 piezas · conservar 5 · caen 3 · señuelo 4 · soluciones 1 · R2.2 n.º 41
    id: 'L51',
    name: 'Cactus',
    nameEn: 'Cactus',
    board: ['.AABBB.', '.CADBE.', '.F.D.E.', '.FFDEE.', '.GHDII.', 'JGKKKI.', 'JGLKMM.'],
    target: ['.......', '...#...', '.#.#.#.', '.#.#.#.', '.#####.', '..###..', '...#...'],
    solution: ['A', 'B', 'G', 'H', 'I', 'J', 'L', 'M'],
  },
  {
    // 7×7 · Experto · colores ×3 · 14 piezas · conservar 7 · caen 3 · señuelo 4 · soluciones 1 · R2.2 n.º 42
    id: 'L52',
    name: 'Vasija',
    nameEn: 'Vase',
    board: ['..A.BCC', 'DDAAA.C', 'DEEEE.C', '.FFFGHI', '.JKKKHI', '.JJJHHI', '.LMMMNI'],
    target: ['.......', '..m.m..', '..mmm..', '.ccccc.', '.caaac.', '.ccccc.', '..aaa..'],
    colors: { A: 'm', B: 'm', C: 'a', D: 'm', E: 'c', F: 'c', G: 'm', H: 'c', I: 'c', J: 'c', K: 'a', L: 'm', M: 'a', N: 'c' },
    solution: ['C', 'D', 'F', 'G', 'I', 'L', 'N'],
  },
  {
    // 7×7 · Experto · parejas ×1 · 12 piezas · conservar 7 · caen 3 · señuelo 5 · soluciones 1 · R2.2 n.º 48
    id: 'L53',
    name: 'Valle',
    nameEn: 'Valley',
    board: ['.AAABB.', '.C.A.B.', '.C.A.B.', '.D..EF.', '.DGEEFH', '.IGJJFK', 'IIGLLLK'],
    target: ['.......', '.......', '.......', '.#...#.', '.##.##.', '.#####.', '#######'],
    links: [['D', 'K']],
    solution: ['A', 'B', 'D', 'J'],
  },
  {
    // 7×7 · Experto · clásico · 16 piezas · conservar 7 · caen 5 · señuelo 7 · soluciones 1 · R2.2 n.º 51
    id: 'L54',
    name: 'Candado',
    nameEn: 'Padlock',
    board: ['.AA..BB', '.CDEEEB', '.CDFFE.', 'GCHHIJ.', 'GKLIIMN', 'GKLOPMN', 'GLLOPMN'],
    target: ['.......', '.......', '.#####.', '.#...#.', '.#####.', '.##.##.', '.#####.'],
    solution: ['B', 'D', 'G', 'H', 'J', 'K', 'N', 'O', 'P'],
  },
  {
    // 7×7 · Experto · colores ×3 · 14 piezas · conservar 10 · caen 2 · señuelo 2 · soluciones 1 · R2.2 n.º 44
    id: 'L55',
    name: 'Faro',
    nameEn: 'Lighthouse',
    board: ['..AB...', 'C.DBB..', 'C.EEE..', 'F.GGGH.', 'FFIIIJ.', '.KKLLJ.', 'MMMMNNN'],
    target: ['...a...', '..aaa..', '..mmm..', '..ccc..', '..mmm..', '.ccccc.', 'mmmmmmm'],
    colors: { A: 'a', B: 'a', C: 'a', D: 'm', E: 'm', F: 'a', G: 'c', H: 'c', I: 'm', J: 'c', K: 'c', L: 'c', M: 'm', N: 'm' },
    solution: ['C', 'D', 'F', 'J'],
  },
  {
    // 7×7 · Experto · clásico · 16 piezas · conservar 9 · caen 5 · señuelo 11 · soluciones 2 · R2.2 n.º 53
    id: 'L56',
    name: 'Cofre',
    nameEn: 'Chest',
    board: ['ABBCC..', 'ABDDC..', 'AEFFCG.', 'AEFHHII', 'JKKKLLI', 'JKMMNOI', 'JPNNNOO'],
    target: ['.......', '.......', '.#####.', '#######', '#.#.#.#', '#######', '#######'],
    solution: ['D', 'E', 'H', 'J', 'L', 'M', 'P'],
  },
  {
    // 7×7 · Experto · fijas ×1 · 15 piezas · conservar 8 · caen 4 · señuelo 10 · soluciones 1 · R2.2 n.º 52
    id: 'L57',
    name: 'Acantilado',
    nameEn: 'Cliff',
    board: ['AA..BCC', 'DDBBBEE', 'DFGGHHE', 'IIIGHHE', 'JKLGMMM', 'JKL.MMM', 'NNNNOOO'],
    target: ['.......', '.......', '##.....', '###..##', '#.#..##', '#.#.###', '#######'],
    fixed: ['I'],
    solution: ['B', 'D', 'F', 'G', 'K', 'M', 'O'],
  },
  {
    // 7×7 · Experto · fijas ×2 + parejas ×1 · 17 piezas · conservar 7 · caen 3 · señuelo 5 · soluciones 1 · R2.2 n.º 58
    id: 'L58',
    name: 'Puente levadizo',
    nameEn: 'Drawbridge',
    board: ['ABBC.D.', 'AABEFDD', 'GGBEFDH', 'IG.JFHH', 'IKKKKLM', 'IINNOOM', 'PPNQQMM'],
    target: ['.......', '.......', '#.....#', '##.#.##', '#######', '#.....#', '##...##'],
    fixed: ['K', 'L'],
    links: [['J', 'P']],
    solution: ['B', 'D', 'E', 'F', 'G', 'J', 'N', 'O', 'Q'],
  },
  {
    // 7×7 · Experto · clásico · 17 piezas · conservar 8 · caen 5 · señuelo 11 · soluciones 1 · R2.2 n.º 55
    id: 'L59',
    name: 'Ventana',
    nameEn: 'Window',
    board: ['.AABBB.', 'CCDDDDE', 'CFFFGGE', 'HHHIGEE', 'JJKIILM', 'NKKOPMM', 'NNNOOQQ'],
    target: ['.......', '.......', '#######', '#..#..#', '#######', '#..#..#', '#######'],
    solution: ['A', 'B', 'F', 'G', 'J', 'K', 'L', 'P', 'Q'],
  },
  {
    // 7×7 · Experto · fijas ×2 + parejas ×2 · 16 piezas · conservar 8 · caen 3 · señuelo 4 · soluciones 1 · R2.2 n.º 50
    id: 'L60',
    name: 'Balanza',
    nameEn: 'Scales',
    board: ['ABBCCC.', 'ADB..E.', 'AD...E.', 'FFFGGGG', 'HIJKLMM', 'HNOKLLM', 'HNKKPPM'],
    target: ['.......', '.#...#.', '.#...#.', '#######', '...#...', '..###..', '.#####.'],
    fixed: ['F', 'G'],
    links: [['O', 'P'], ['C', 'N']],
    solution: ['A', 'B', 'C', 'H', 'M', 'O'],
  },
  {
    // 7×7 · Experto · clásico · 16 piezas · conservar 9 · caen 5 · señuelo 10 · soluciones 1 · R2.2 n.º 57
    id: 'L61',
    name: 'Portal',
    nameEn: 'Gateway',
    board: ['ABBCDDD', 'AEBFGGG', 'AEEFFHG', 'IEJKKHH', 'ILJJKMN', 'OLLLPMN', 'OOPPPNN'],
    target: ['.......', '.......', '#######', '#.###.#', '#.#.#.#', '#.###.#', '#######'],
    solution: ['D', 'E', 'F', 'H', 'I', 'L', 'M'],
  },
  {
    // 7×7 · Experto · colores ×3 · 16 piezas · conservar 11 · caen 3 · señuelo 10 · soluciones 1 · R2.2 n.º 54
    id: 'L62',
    name: 'Vitral',
    nameEn: 'Stained Glass',
    board: ['AAA.BBB', 'ACC.DDB', 'EFFGDDH', 'EEFIJJH', 'KLFIMNO', 'KLLINNO', 'PPPPOOO'],
    target: ['.......', '.......', 'ccccccc', 'cmmammc', 'cm.a.mc', 'cmmammc', 'ccccccc'],
    colors: { A: 'c', B: 'c', C: 'm', D: 'c', E: 'c', F: 'c', G: 'c', H: 'c', I: 'a', J: 'm', K: 'c', L: 'm', M: 'a', N: 'm', O: 'c', P: 'c' },
    solution: ['D', 'E', 'F', 'H', 'M'],
  },
  {
    // 7×7 · Experto · clásico · 16 piezas · conservar 10 · caen 5 · señuelo 10 · soluciones 2 · R2.2 n.º 59
    id: 'L63',
    name: 'Catedral',
    nameEn: 'Cathedral',
    board: ['..A..B.', 'CAAD.EE', 'CFFGGHE', 'IJKLLHE', 'IJKLHHM', 'JJNLOOM', 'PPNNOOM'],
    target: ['.......', '...#...', '..###..', '.#####.', '##.#.##', '#######', '#######'],
    solution: ['F', 'H', 'I', 'K', 'M', 'P'],
  },
  {
    // 7×7 · Experto · parejas ×2 · 18 piezas · conservar 9 · caen 5 · señuelo 7 · soluciones 1 · R2.2 n.º 56
    id: 'L64',
    name: 'Engranaje',
    nameEn: 'Gear',
    board: ['.A.B.C.', '.DDDDC.', 'EEFGGCC', 'HHFFGII', 'JKFLMNI', 'KKLLMNN', 'OPPQQQR'],
    target: ['.......', '.#.#.#.', '.#####.', '##...##', '.#...#.', '##...##', '.#####.'],
    links: [['H', 'I'], ['A', 'N']],
    solution: ['F', 'G', 'H', 'J', 'L', 'M', 'O', 'R'],
  },
  {
    // 7×7 · Experto · clásico · 19 piezas · conservar 10 · caen 5 · señuelo 9 · soluciones 2 · R2.2 n.º 60
    id: 'L65',
    name: 'Fortín',
    nameEn: 'Fort',
    board: ['ABCCDDD', 'AAAEDFF', 'GGGG.HH', 'IIIJJJJ', 'KLIMNOP', 'KLQQNOP', 'RRRRSSS'],
    target: ['.......', '.......', '##.#.##', '#######', '#.....#', '#..#..#', '#######'],
    solution: ['C', 'D', 'G', 'H', 'I', 'L', 'N', 'O', 'Q'],
  },
  {
    // 8×8 · Experto avanzado · fijas ×2 · 20 piezas · conservar 10 · caen 5 · señuelo 8 · soluciones 1 · R2.2 n.º 64
    id: 'L66',
    name: 'Acueducto',
    nameEn: 'Aqueduct',
    board: ['AA.BCDEE', '.ABBBF.E', '.AGGFF.E', 'HHHHIIII', 'JKKKLMMN', 'OPKQLMRN', 'OPPQLRRN', 'OSSSLTTN'],
    target: ['........', '...##...', '..####..', '########', '#......#', '#......#', '##....##', '###..###'],
    fixed: ['H', 'I'],
    solution: ['A', 'E', 'F', 'G', 'K', 'L', 'M', 'Q', 'S', 'T'],
  },
  {
    // 6×6 · Experto avanzado · clásico · 13 piezas · conservar 6 · caen 5 · señuelo 8 · soluciones 1 · laboratorio (R6.3)
    id: 'L67',
    name: 'Herradura',
    nameEn: 'Horseshoe',
    board: ['.AAAB.', 'CCDEBB', 'CDDEFG', 'HHDEFG', 'IJKKGG', 'ILLKMM'],
    target: ['......', '.####.', '##..##', '#....#', '#....#', '##..##'],
    solution: ['D', 'E', 'F', 'H', 'K', 'L', 'M'],
  },
  {
    // 8×8 · Experto avanzado · colores ×3 · 20 piezas · conservar 12 · caen 4 · señuelo 8 · soluciones 1 · R2.2 n.º 62
    id: 'L68',
    name: 'Mariposa',
    nameEn: 'Butterfly',
    board: ['AA.BCCC.', 'ADEBB.C.', 'DDEFF.GG', 'HDIIJKKK', 'HHLIJMNK', 'OOPQQMNR', 'PPPQQMNS', 'TTTQQMNS'],
    target: ['........', '........', 'mm....cc', 'mmm..ccc', 'mmmaaccc', '.mmaacc.', 'mmmaaccc', 'mmmaaccc'],
    colors: { A: 'm', B: 'm', C: 'c', D: 'm', E: 'm', F: 'a', G: 'c', H: 'm', I: 'm', J: 'a', K: 'c', L: 'a', M: 'c', N: 'c', O: 'm', P: 'm', Q: 'a', R: 'a', S: 'c', T: 'm' },
    solution: ['B', 'C', 'H', 'I', 'J', 'L', 'O', 'R'],
  },
  {
    // 7×7 · Experto avanzado · fijas ×2 + colores ×4 · 20 piezas · conservar 11 · caen 3 · señuelo 4 · soluciones 1 · laboratorio (R6.3)
    id: 'L69',
    name: 'Carrusel',
    nameEn: 'Carousel',
    board: ['.A.BCC.', '.ADDDCE', 'AAFFG.E', 'HHHIIII', 'JKLMNOP', 'JKLMQOP', 'RRSSQTT'],
    target: ['.......', '...m...', '..mmm..', 'vvvvvvv', '.c.a.c.', '.c.a.c.', 'ccaaacc'],
    fixed: ['H', 'I'],
    colors: { A: 'a', B: 'm', C: 'a', D: 'm', E: 'c', F: 'm', G: 'c', H: 'v', I: 'v', J: 'v', K: 'c', L: 'm', M: 'a', N: 'a', O: 'c', P: 'v', Q: 'a', R: 'c', S: 'a', T: 'c' },
    solution: ['A', 'C', 'E', 'F', 'G', 'J', 'L', 'P', 'Q'],
  },
  {
    // 8×8 · Experto avanzado · parejas ×2 · 22 piezas · conservar 9 · caen 5 · señuelo 9 · soluciones 1 · R2.2 n.º 66
    id: 'L70',
    name: 'Molino',
    nameEn: 'Windmill',
    board: ['..AABBB.', 'CC.DD.EE', 'FF.GGHHI', 'FJJJJHKI', 'LLMNNNII', 'LOMPPPQQ', 'OOMRRSQT', 'UVVVVSST'],
    target: ['........', '........', '##.##.##', '.######.', '..#..#..', '..####..', '..#..#..', '.######.'],
    links: [['I', 'P'], ['G', 'Q']],
    solution: ['A', 'B', 'F', 'G', 'I', 'K', 'L', 'O', 'R', 'T', 'U'],
  },
  {
    // 6×6 · Experto avanzado · clásico · 13 piezas · conservar 7 · caen 5 · señuelo 6 · soluciones 1 · laboratorio (R6.3)
    id: 'L71',
    name: 'Cangrejo',
    nameEn: 'Crab',
    board: ['A.BBBC', 'AA.BDD', 'EFFFDG', 'EHIIGG', 'JJIIKK', 'JLLMMK'],
    target: ['......', '#....#', '##..##', '.####.', '######', '#.##.#'],
    solution: ['B', 'E', 'G', 'H', 'L', 'M'],
  },
  {
    // 7×7 · Experto avanzado · colores ×4 · 17 piezas · conservar 11 · caen 6 · señuelo 9 · soluciones 1 · laboratorio (R6.3)
    id: 'L72',
    name: 'Pavo real',
    nameEn: 'Peacock',
    board: ['..AB..C', 'D.EBFGC', 'DDBBFGG', 'HHIJJGK', 'LHIIJMK', 'LNNOOMM', 'PPPOOQQ'],
    target: ['.......', 'c.....m', 'cc.a.mm', 'ccaaamm', '.caaam.', '.vvvvv.', 'vvvvvvv'],
    colors: { A: 'a', B: 'a', C: 'm', D: 'c', E: 'm', F: 'a', G: 'm', H: 'c', I: 'a', J: 'a', K: 'm', L: 'v', M: 'v', N: 'v', O: 'v', P: 'v', Q: 'v' },
    solution: ['E', 'I', 'J', 'K', 'L', 'Q'],
  },
  {
    // 7×7 · Experto avanzado · fijas ×2 · 17 piezas · conservar 9 · caen 5 · señuelo 10 · soluciones 1 · laboratorio (R6.3)
    id: 'L73',
    name: 'Atalaya',
    nameEn: 'Watchtower',
    board: ['.ABBBB.', '.ACCCDE', '.FFCGGE', '.HHIIIE', 'JJKLMNE', 'OOPLMMM', 'OOPPQQQ'],
    target: ['.......', '.#####.', '.#...#.', '.#####.', '...#...', '..###..', '#######'],
    fixed: ['H', 'I'],
    solution: ['C', 'E', 'F', 'G', 'K', 'N', 'O', 'Q'],
  },
  {
    // 8×8 · Experto avanzado · colores ×3 + parejas ×1 · 21 piezas · conservar 9 · caen 6 · señuelo 11 · soluciones 1 · R2.2 n.º 70
    id: 'L74',
    name: 'Velero',
    nameEn: 'Sailboat',
    board: ['.A.BCCCD', 'AA.BB.CD', 'EEEBFFGG', 'EHHIIJGG', 'KKHLLMMM', 'NKOOLPPM', 'NNQQRSPT', 'NUUUUSST'],
    target: ['........', '........', '...c....', '...cc...', '...ccc..', 'mmmmmmmm', 'm.aaaa.m', '.aaaaaa.'],
    links: [['K', 'Q']],
    colors: { A: 'a', B: 'c', C: 'c', D: 'c', E: 'm', F: 'c', G: 'c', H: 'c', I: 'm', J: 'm', K: 'm', L: 'c', M: 'm', N: 'm', O: 'a', P: 'a', Q: 'a', R: 'a', S: 'a', T: 'm', U: 'a' },
    solution: ['A', 'C', 'D', 'G', 'H', 'J', 'K', 'L', 'N', 'P', 'T'],
  },
  {
    // 6×6 · Experto avanzado · fijas ×1 + parejas ×1 · 14 piezas · conservar 7 · caen 4 · señuelo 5 · soluciones 1 · laboratorio (R6.3)
    id: 'L75',
    name: 'Tobogán',
    nameEn: 'Slide',
    board: ['ABCDEE', 'AAFDDD', 'GGF..H', 'IIII.H', 'JKKLLM', 'JKNNLM'],
    target: ['......', '##....', '###...', '####..', '#..###', '#...##'],
    fixed: ['I'],
    links: [['F', 'M']],
    solution: ['D', 'E', 'F', 'G', 'K', 'N'],
  },
  {
    // 8×8 · Maestro · clásico · 20 piezas · conservar 10 · caen 6 · señuelo 14 · soluciones 1 · R2.2 n.º 69
    id: 'L76',
    name: 'Locomotora',
    nameEn: 'Locomotive',
    board: ['AB.CCDDD', 'AB..EDFG', 'AHIIEFFF', 'AHHIEJJJ', 'KKLLEMMM', 'KNLOPQQM', 'RNOOPPPM', 'RRSSSTTT'],
    target: ['........', '........', '.#...###', '.#...#.#', '########', '#..##..#', '#..##..#', '########'],
    solution: ['A', 'C', 'F', 'H', 'J', 'L', 'N', 'P', 'Q', 'S'],
  },
  {
    // 7×7 · Maestro · colores ×3 · 18 piezas · conservar 10 · caen 6 · señuelo 9 · soluciones 1 · laboratorio (R6.3)
    id: 'L77',
    name: 'Medusa',
    nameEn: 'Jellyfish',
    board: ['.ABBCD.', 'AACCCDD', 'EEEFFGH', 'IJKKKLH', 'IMNKOLH', 'IPNQOOH', 'IPNQORR'],
    target: ['.......', '..ccc..', '.ccccc.', 'ccmmmcc', '.m.m.m.', '.a.a.a.', '.a.a.a.'],
    colors: { A: 'c', B: 'c', C: 'c', D: 'c', E: 'c', F: 'c', G: 'm', H: 'c', I: 'a', J: 'c', K: 'm', L: 'a', M: 'm', N: 'a', O: 'a', P: 'a', Q: 'a', R: 'a' },
    solution: ['E', 'F', 'H', 'I', 'J', 'N', 'O', 'R'],
  },
  {
    // 8×8 · Maestro · parejas ×1 · 21 piezas · conservar 12 · caen 7 · señuelo 10 · soluciones 1 · nuevo · semilla 80012
    id: 'L78',
    name: 'Cremallera',
    nameEn: 'Zipper',
    board: ['..AAABCC', 'D.E.FFFG', 'HEEEIFJG', 'HKKKILJG', 'HMNKILJG', 'HONKPQRR', 'OONPPQQS', 'TTUUUUSS'],
    target: ['........', '........', '#.#..#.#', '########', '#.#..#.#', '#.#..#.#', '###..###', '########'],
    links: [['O', 'R']],
    solution: ['A', 'C', 'I', 'J', 'K', 'L', 'O', 'P'],
  },
  {
    // 6×6 · Maestro · clásico · 13 piezas · conservar 7 · caen 5 · señuelo 10 · soluciones 1 · laboratorio (R6.3)
    id: 'L79',
    name: 'Rana',
    nameEn: 'Frog',
    board: ['.ABBC.', 'AABBCC', 'DEEEFF', 'GEHIJK', 'GLHIJK', 'GLHHMK'],
    target: ['......', '.#..#.', '######', '#.##.#', '######', '##..##'],
    solution: ['D', 'F', 'H', 'I', 'L', 'M'],
  },
  {
    // 7×7 · Maestro · fijas ×3 + colores ×4 · 20 piezas · conservar 12 · caen 5 · señuelo 6 · soluciones 1 · laboratorio (R6.3)
    id: 'L80',
    name: 'Acuario',
    nameEn: 'Aquarium',
    board: ['ABB.CDE', 'AFFGDDE', 'AHHGIIE', 'JJKKKLL', 'MNOOOPQ', 'MNNORSQ', 'MTTSSSQ'],
    target: ['.......', '.cc.mm.', '.cc.mm.', 'vvvvvvv', 'a.mmm.a', 'aa.m.aa', 'aaaaaaa'],
    fixed: ['J', 'K', 'L'],
    colors: { A: 'a', B: 'c', C: 'm', D: 'm', E: 'a', F: 'c', G: 'm', H: 'v', I: 'm', J: 'v', K: 'v', L: 'v', M: 'a', N: 'a', O: 'm', P: 'a', Q: 'a', R: 'a', S: 'a', T: 'a' },
    solution: ['A', 'E', 'G', 'H', 'I', 'P', 'R', 'T'],
  },
  {
    // 8×8 · Maestro · fijas ×3 + colores ×3 + parejas ×2 · 23 piezas · conservar 16 · caen 7 · señuelo 9 · soluciones 1 · nuevo · semilla 99015
    id: 'L81',
    name: 'Relicario',
    nameEn: 'Reliquary',
    board: ['.ABC.DE.', '.AACCDE.', '.FFC.GG.', 'HHHHIIJJ', 'KLMMNNOO', 'KPQQRNST', 'KPUUUVST', 'KPWWVVST'],
    target: ['........', '.mm..cc.', '.mm..cc.', 'mmmmcccc', 'cc....mm', 'cc....mm', 'ccaaaamm', 'ccaaaamm'],
    fixed: ['H', 'I', 'J'],
    links: [['G', 'Q'], ['F', 'V']],
    colors: { A: 'm', B: 'm', C: 'a', D: 'c', E: 'c', F: 'm', G: 'c', H: 'm', I: 'c', J: 'c', K: 'c', L: 'c', M: 'a', N: 'a', O: 'm', P: 'c', Q: 'a', R: 'c', S: 'm', T: 'm', U: 'a', V: 'a', W: 'c' },
    solution: ['C', 'F', 'G', 'R', 'W'],
  },
  {
    // 8×8 · Maestro · clásico · 22 piezas · conservar 11 · caen 8 · señuelo 16 · soluciones 1 · R2.2 n.º 74
    id: 'L82',
    name: 'Pirámide hueca',
    nameEn: 'Hollow Pyramid',
    board: ['A.BCCDDD', 'AEBFFFGG', 'ABBHHIIG', 'AJJKLIMG', 'NNJKLMM.', 'NOPKKQR.', 'OOOSQQRR', 'TUUSSVVV'],
    target: ['........', '........', '...##...', '..####..', '.##..##.', '.######.', '##.##.##', '########'],
    solution: ['A', 'D', 'G', 'H', 'J', 'M', 'O', 'P', 'Q', 'S', 'T'],
  },
  {
    // 6×6 · Maestro · colores ×3 + parejas ×1 · 14 piezas · conservar 8 · caen 5 · señuelo 8 · soluciones 1 · laboratorio (R6.3)
    id: 'L83',
    name: 'Clepsidra',
    nameEn: 'Water Clock',
    board: ['AAABBB', 'CADDBE', 'CFGGHE', 'CIGGJJ', 'CIKKLL', 'MMMMNN'],
    target: ['......', 'cccccc', '.cmmc.', '..mm..', '.maam.', 'aaaaaa'],
    links: [['C', 'N']],
    colors: { A: 'c', B: 'c', C: 'c', D: 'c', E: 'c', F: 'm', G: 'm', H: 'm', I: 'm', J: 'a', K: 'a', L: 'm', M: 'a', N: 'a' },
    solution: ['C', 'D', 'E', 'I', 'L'],
  },
  {
    // 7×7 · Maestro · clásico · 19 piezas · conservar 9 · caen 7 · señuelo 12 · soluciones 1 · laboratorio (R6.3)
    id: 'L84',
    name: 'Caracol',
    nameEn: 'Snail',
    board: ['AAABB..', 'ACCDEE.', 'FFGDHII', 'JKGGHLM', 'JKNOHLM', 'PQNNMMM', 'PPRRRSS'],
    target: ['.......', '#####..', '#...##.', '#.#..##', '#.##..#', '#.#...#', '#######'],
    solution: ['C', 'D', 'F', 'H', 'K', 'L', 'O', 'Q', 'R', 'S'],
  },
  {
    // 8×8 · Maestro · fijas ×2 · 22 piezas · conservar 13 · caen 7 · señuelo 15 · soluciones 1 · nuevo · semilla 76022
    id: 'L85',
    name: 'Terrazas',
    nameEn: 'Terraces',
    board: ['ABBCCCDE', 'AAA..FDD', 'GGGFFFHI', 'JGKKKHHI', 'LLLMMNNN', 'OOPQQRST', 'OOPPQRST', 'UUUUVSST'],
    target: ['........', '........', '###..###', '########', '###..###', '##.##.##', '##.##.##', '########'],
    fixed: ['L', 'N'],
    solution: ['C', 'G', 'H', 'I', 'J', 'K', 'P', 'R', 'V'],
  },
  {
    // 8×8 · Maestro · clásico · 21 piezas · conservar 11 · caen 8 · señuelo 17 · soluciones 1 · nuevo · semilla 88005
    id: 'L86',
    name: 'Anfiteatro',
    nameEn: 'Amphitheatre',
    board: ['ABCCCCDE', 'ABB..DDE', 'FBGGHHHI', 'FJJJJHII', 'FKLLLLMN', 'FKOPPPMN', 'QQRSSTMN', 'QRRSSTUU'],
    target: ['........', '........', '#......#', '##....##', '###..###', '########', '#.#..#.#', '########'],
    solution: ['C', 'I', 'J', 'K', 'L', 'M', 'O', 'Q', 'S', 'T'],
  },
  {
    // 6×6 · Maestro · colores ×4 + parejas ×1 · 14 piezas · conservar 9 · caen 7 · señuelo 8 · soluciones 1 · laboratorio (R6.3)
    id: 'L87',
    name: 'Brújula',
    nameEn: 'Compass',
    board: ['AABBCC', 'DDEEFF', 'GGHHFI', 'JGKKFI', 'JGLLII', 'JJLMNN'],
    target: ['......', '..cc..', 'mmccaa', 'mmvvaa', '.mvva.', '.mvva.'],
    links: [['G', 'H']],
    colors: { A: 'a', B: 'c', C: 'a', D: 'm', E: 'c', F: 'a', G: 'm', H: 'v', I: 'a', J: 'm', K: 'v', L: 'v', M: 'v', N: 'a' },
    solution: ['A', 'I', 'J', 'K', 'N'],
  },
  {
    // 7×7 · Maestro · parejas ×1 · 20 piezas · conservar 7 · caen 7 · señuelo 10 · soluciones 1 · laboratorio (R6.3)
    id: 'L88',
    name: 'Noria',
    nameEn: 'Ferris Wheel',
    board: ['ABCCCDD', 'ABEFGHI', 'ABFFHHI', 'JKKFLMI', 'JNNNMMI', 'OONPPQR', '.SSTTQR'],
    target: ['.......', '..###..', '.#.#.#.', '.#####.', '.#.#.#.', '.#####.', '..###..'],
    links: [['D', 'T']],
    solution: ['A', 'D', 'E', 'G', 'I', 'J', 'K', 'L', 'O', 'Q', 'R', 'S'],
  },
  {
    // 8×8 · Maestro · colores ×4 · 22 piezas · conservar 13 · caen 7 · señuelo 12 · soluciones 1 · R2.2 n.º 73
    id: 'L89',
    name: 'Partenón',
    nameEn: 'Parthenon',
    board: ['A.BCDD..', 'ACCCEEEF', 'AGGGHHHH', 'AIIIJJJK', 'LLLLMMMK', 'NOPQMRSS', 'NOPQQRST', 'UUUUVVVV'],
    target: ['........', '........', '..aaaa..', '.aaaaaa.', 'mmmmmmmm', 'c.c..c.c', 'c.c..c.c', 'vvvvvvvv'],
    colors: { A: 'm', B: 'a', C: 'a', D: 'a', E: 'a', F: 'm', G: 'm', H: 'a', I: 'v', J: 'm', K: 'c', L: 'm', M: 'v', N: 'c', O: 'v', P: 'c', Q: 'm', R: 'c', S: 'c', T: 'c', U: 'v', V: 'v' },
    solution: ['A', 'G', 'H', 'I', 'M', 'O', 'Q', 'S', 'T'],
  },
  {
    // 8×8 · Maestro · clásico · 22 piezas · conservar 8 · caen 8 · señuelo 19 · soluciones 1 · R2.2 n.º 72
    id: 'L90',
    name: 'Nave',
    nameEn: 'Spaceship',
    board: ['ABCDD.E.', 'ABCDFFE.', 'ACCGGFH.', 'IIJGGKLL', 'IJJMNNOL', 'PPPMNQOO', 'RSPMMQTT', 'RRRUUUVV'],
    target: ['........', '........', '...##...', '..####..', '..#..#..', '.######.', '##.##.##', '#..##..#'],
    solution: ['A', 'B', 'E', 'G', 'J', 'K', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V'],
  },
  {
    // 7×7 · Maestro · fijas ×2 + colores ×4 · 19 piezas · conservar 12 · caen 7 · señuelo 7 · soluciones 1 · laboratorio (R6.3)
    id: 'L91',
    name: 'Satélite',
    nameEn: 'Satellite',
    board: ['AA.B.CC', 'DDEEEFF', '.GHHIII', 'JJJJKKK', 'LMNOPQR', 'LMNOSQR', 'MMOOSQQ'],
    target: ['.......', 'mm.c.mm', 'mmcccmm', 'vvvvvvv', '.a.m.a.', '.a.m.a.', 'aammmaa'],
    fixed: ['J', 'K'],
    colors: { A: 'm', B: 'c', C: 'm', D: 'm', E: 'c', F: 'm', G: 'm', H: 'c', I: 'm', J: 'v', K: 'v', L: 'm', M: 'a', N: 'v', O: 'm', P: 'm', Q: 'a', R: 'a', S: 'm' },
    solution: ['G', 'H', 'I', 'L', 'N', 'R', 'S'],
  },
  {
    // 8×8 · Maestro · colores ×3 + parejas ×1 · 24 piezas · conservar 17 · caen 8 · señuelo 13 · soluciones 1 · nuevo · semilla 92048
    id: 'L92',
    name: 'Observatorio',
    nameEn: 'Observatory',
    board: ['AAB..C..', 'DDEFGCHH', 'IIEFJKHH', 'LLFFJKMN', 'LLOOOOMN', 'PPPQQRSN', 'TPUUUVSW', 'TTXXXSSW'],
    target: ['........', '...cc...', '..cccc..', 'mmccccmm', 'mmaaaamm', 'aa.mm.aa', 'aammmmaa', 'aaaaaaaa'],
    links: [['K', 'P']],
    colors: { A: 'm', B: 'c', C: 'c', D: 'm', E: 'a', F: 'c', G: 'c', H: 'm', I: 'a', J: 'c', K: 'c', L: 'a', M: 'a', N: 'a', O: 'a', P: 'a', Q: 'm', R: 'a', S: 'a', T: 'a', U: 'm', V: 'm', W: 'a', X: 'a' },
    solution: ['E', 'K', 'M', 'R', 'T', 'W'],
  },
  {
    // 7×7 · Maestro · parejas ×2 · 19 piezas · conservar 10 · caen 7 · señuelo 10 · soluciones 1 · laboratorio (R6.3)
    id: 'L93',
    name: 'Nudo',
    nameEn: 'Knot',
    board: ['AABBBCC', 'DEE.FFG', 'DDHHHIG', 'JKKLMIN', 'JJJLOON', 'PPLLQOR', 'PSQQQOR'],
    target: ['.......', '##...##', '.##.##.', '..###..', '.##.##.', '##...##', '##...##'],
    links: [['A', 'N'], ['J', 'R']],
    solution: ['B', 'D', 'G', 'I', 'J', 'L', 'M', 'Q'],
  },
  {
    // 8×8 · Maestro · clásico · 22 piezas · conservar 12 · caen 9 · señuelo 14 · soluciones 1 · nuevo · semilla 94031
    id: 'L94',
    name: 'Zigurat',
    nameEn: 'Ziggurat',
    board: ['AA.BBCDD', 'AE.FFCGD', '.EHIFJGD', 'KKHHFJG.', 'LLMMNNN.', 'OLMPPPQR', 'OOMSPRRR', 'TTTTUUVV'],
    target: ['........', '...##...', '..####..', '..####..', '.######.', '.##..##.', '########', '########'],
    solution: ['A', 'D', 'I', 'L', 'N', 'O', 'Q', 'S', 'U', 'V'],
  },
  {
    // 8×8 · Cierre · clásico · 26 piezas · conservar 11 · caen 9 · señuelo 10 · soluciones 1 · laboratorio (R6.3)
    id: 'L95',
    name: 'Umbral',
    nameEn: 'Threshold',
    board: ['AABBBCDD', 'AEEEFFFG', 'HHHIIFJG', 'HKLMNOPG', 'QKRMNOPS', 'QQRTUUPS', 'QVVTW.PX', 'YYZZWXXX'],
    target: ['........', '..####..', '.######.', '###..###', '##....##', '##....##', '##....##', '###..###'],
    solution: ['A', 'D', 'I', 'J', 'L', 'M', 'N', 'O', 'R', 'S', 'T', 'U', 'W', 'Y', 'Z'],
  },
  {
    // 8×8 · Cierre · fijas ×4 · 26 piezas · conservar 17 · caen 10 · señuelo 10 · soluciones 1 · laboratorio (R6.3)
    id: 'L96',
    name: 'Dominio',
    nameEn: 'Mastery',
    board: ['.AABBCCD', 'EEEFFDDD', 'GGHIIJJJ', 'KKHLL.MM', 'NNOOPPQQ', '.RRSSTTU', '.VWWXXYU', 'VV.ZZZYY'],
    target: ['........', '.##..##.', '########', '##.##.##', '...##...', '.######.', '.#.##.#.', '########'],
    fixed: ['K', 'M', 'R', 'T'],
    solution: ['D', 'G', 'H', 'N', 'O', 'P', 'Q', 'U', 'Z'],
  },
  {
    // 8×8 · Cierre · colores ×3 · 23 piezas · conservar 14 · caen 14 · señuelo 15 · soluciones 1 · laboratorio (R6.3)
    id: 'L97',
    name: 'Espectro',
    nameEn: 'Spectrum',
    board: ['AB.CCDEF', 'ABGGGDEF', 'HBGIIJEK', 'HBLLLJEK', 'MNLOOJPP', 'MNQRRSSP', 'MQQRRTTP', 'UUUUVVWW'],
    target: ['........', '...cc...', '..cccc..', '.ccmmcc.', '.cmmmmc.', '.cmaamc.', 'ccmaamcc', 'cmmaammc'],
    colors: { A: 'm', B: 'c', C: 'c', D: 'c', E: 'c', F: 'c', G: 'c', H: 'c', I: 'm', J: 'm', K: 'a', L: 'm', M: 'a', N: 'c', O: 'a', P: 'c', Q: 'm', R: 'a', S: 'm', T: 'c', U: 'm', V: 'm', W: 'c' },
    solution: ['A', 'K', 'M', 'N', 'P', 'T', 'U', 'V', 'W'],
  },
  {
    // 8×8 · Cierre · parejas ×2 · 25 piezas · conservar 12 · caen 11 · señuelo 14 · soluciones 1 · laboratorio (R6.3)
    id: 'L98',
    name: 'Conexión',
    nameEn: 'Connection',
    board: ['ABBCCDDD', 'AAEEFFGG', 'HHHIIJJG', 'KHLLLMJN', 'KKLOPQNN', 'KRROPQSN', 'TTUVVQSS', 'WWXXXQYY'],
    target: ['........', '###..###', '##....##', '###..###', '.######.', '..#..#..', '.##..##.', '###..###'],
    links: [['B', 'T'], ['X', 'Y']],
    solution: ['C', 'E', 'F', 'I', 'K', 'M', 'N', 'O', 'P', 'V', 'W', 'X'],
  },
  {
    // 8×8 · Cierre · fijas ×2 + colores ×4 + parejas ×2 · 28 piezas · conservar 14 · caen 8 · señuelo 11 · soluciones 1 · laboratorio (R6.3)
    id: 'L99',
    name: 'Convergencia',
    nameEn: 'Convergence',
    board: ['AABBCCDD', 'EFFGGHHI', 'EJFKLLMN', 'JJOOPPMQ', 'RSSSSTTQ', 'RUVVVVWW', 'UUXYYZZa', 'bbXYYZZa'],
    target: ['........', 'cc....mm', '.cc..mm.', '..ccmm..', '.vvvvvv.', '..aaaa..', '.mmaacc.', 'mmmaaccc'],
    fixed: ['S', 'T'],
    links: [['C', 'P'], ['O', 'a']],
    colors: { A: 'c', B: 'a', C: 'a', D: 'm', E: 'c', F: 'c', G: 'a', H: 'm', I: 'm', J: 'm', K: 'c', L: 'm', M: 'm', N: 'c', O: 'c', P: 'm', Q: 'a', R: 'm', S: 'v', T: 'v', U: 'm', V: 'a', W: 'c', X: 'm', Y: 'a', Z: 'c', a: 'c', b: 'm' },
    solution: ['B', 'C', 'E', 'G', 'I', 'J', 'M', 'O', 'Q', 'R', 'W', 'b'],
  },
  {
    // 8×8 · Cierre · fijas ×2 + colores ×4 + parejas ×2 · 28 piezas · conservar 13 · caen 9 · señuelo 13 · soluciones 1 · laboratorio (R6.3)
    id: 'L100',
    name: 'Prisma',
    nameEn: 'Prism',
    board: ['AABCCDE.', 'AFBGGGEH', 'IFBJJKKH', 'ILMNNOOP', 'ILMQRSSP', 'ITTQRUUU', 'VWWXXYZ.', 'VVaaXbbb'],
    target: ['........', '........', '...cc...', '..cccc..', '.ccvvmm.', '.ccvvmm.', '.aammmm.', '..aamm..'],
    fixed: ['Q', 'R'],
    links: [['B', 'F'], ['E', 'W']],
    colors: { A: 'a', B: 'c', C: 'c', D: 'm', E: 'm', F: 'c', G: 'c', H: 'm', I: 'c', J: 'c', K: 'm', L: 'c', M: 'c', N: 'c', O: 'm', P: 'v', Q: 'v', R: 'v', S: 'm', T: 'a', U: 'm', V: 'v', W: 'a', X: 'm', Y: 'm', Z: 'm', a: 'a', b: 'c' },
    solution: ['A', 'D', 'E', 'H', 'I', 'J', 'L', 'M', 'N', 'P', 'U', 'V', 'Z', 'b'],
  },
];

export const LEVELS = LEVEL_DEFS.map(parseLevel);
