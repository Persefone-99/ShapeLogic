// Campaña de Shape Logic: 100 niveles prediseñados (datos estáticos).
// Generado con tools/level-lab a partir de tools/level-lab/specs.js
// (pwsh -File tools/build-levels.ps1). Para cambiar un nivel, editar specs.js y regenerar.
// 'solution' lista los toques de la solución, en cualquier orden (una pieza vinculada se
// lleva a su pareja: un toque por pareja). Mecánicas especiales (R2): fixed, links y colors
// (ver level.js).
import { parseLevel } from './level.js?v=4802ebb';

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
    // 6×6 · Vinculadas · clásico · 11 piezas · conservar 6 · caen 3 · señuelo 3 · soluciones 1 · R2.2 n.º 26
    id: 'L32',
    name: 'Corazón',
    nameEn: 'Heart',
    board: ['.AA.B.', '.CADBB', 'ECCDDD', 'EEFGGH', 'IFFGHH', 'IJFKKK'],
    target: ['......', '.#..#.', '######', '######', '.####.', '..##..'],
    solution: ['A', 'H', 'I', 'J', 'K'],
  },
  {
    // 6×6 · Vinculadas · parejas ×1 · 8 piezas · conservar 4 · caen 2 · señuelo 2 · soluciones 1 · nuevo · semilla 33024
    id: 'L33',
    name: 'Columpio',
    nameEn: 'Swing',
    board: ['.AAAA.', '.BCCCC', '.B..D.', '.BDDD.', 'EEFFG.', 'HHFFGG'],
    target: ['......', '......', '.#..#.', '.####.', '.#..#.', '##..##'],
    links: [['C', 'H']],
    solution: ['A', 'C', 'F'],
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
    // 8×8 · Experto avanzado · clásico · 20 piezas · conservar 11 · caen 6 · señuelo 13 · soluciones 2 · R2.2 n.º 61
    id: 'L67',
    name: 'Escarabajo',
    nameEn: 'Beetle',
    board: ['.AA..BB.', '.CCDDEEE', 'FFFDGGHE', 'FIIDGHHE', 'FIJKKLLL', 'MNNKOPPL', 'MNQKOPRS', 'MQQTTPRS'],
    target: ['........', '........', '.##..##.', '########', '#.####.#', '########', '.##..##.', '.##..##.'],
    solution: ['C', 'H', 'I', 'K', 'L', 'M', 'O', 'S', 'T'],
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
    // 8×8 · Experto avanzado · clásico · 20 piezas · conservar 10 · caen 6 · señuelo 11 · soluciones 1 · R2.2 n.º 63
    id: 'L69',
    name: 'Torre',
    nameEn: 'Tower',
    board: ['..AAABC.', 'DDAEEBC.', 'DFGGHHHI', '.FJGHKKI', '.FJGLKKM', '.NJLLOPM', '.NQRRSTM', 'QQQRRSTT'],
    target: ['........', '........', '..####..', '..#..#..', '.######.', '.#.##.#.', '.######.', '########'],
    solution: ['C', 'D', 'E', 'I', 'J', 'K', 'M', 'N', 'O', 'R'],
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
    // 8×8 · Experto avanzado · clásico · 20 piezas · conservar 8 · caen 6 · señuelo 10 · soluciones 1 · R2.2 n.º 65
    id: 'L71',
    name: 'Lámpara',
    nameEn: 'Lamp',
    board: ['AA..BBB.', 'ACCCDDB.', 'AEFFGGGH', '.EEEIIJH', '.KKLLJJH', '.MKLNNOH', '.MPQRRST', '.PPPRRST'],
    target: ['........', '........', '.######.', '.#....#.', '.######.', '...##...', '..####..', '.######.'],
    solution: ['A', 'D', 'F', 'H', 'I', 'J', 'K', 'M', 'N', 'Q', 'S', 'T'],
  },
  {
    // 8×8 · Experto avanzado · fijas ×3 + colores ×4 · 22 piezas · conservar 14 · caen 6 · señuelo 9 · soluciones 1 · R2.2 n.º 68
    id: 'L72',
    name: 'Pasarela',
    nameEn: 'Walkway',
    board: ['.AABBCD.', '.AAEECC.', '.FFFFGG.', 'HHHHIIIJ', 'KLMNNNOP', 'KLMQQROP', 'KSMQQRTU', 'SSVVVTTT'],
    target: ['........', '.mm..cc.', '.mmaacc.', 'vvvvvvvv', '.c....m.', '.cc..mm.', '.ccaamm.', 'cccaammm'],
    fixed: ['H', 'I', 'J'],
    colors: { A: 'm', B: 'a', C: 'c', D: 'c', E: 'c', F: 'a', G: 'c', H: 'v', I: 'v', J: 'v', K: 'c', L: 'c', M: 'c', N: 'v', O: 'm', P: 'c', Q: 'a', R: 'm', S: 'c', T: 'm', U: 'c', V: 'v' },
    solution: ['E', 'F', 'G', 'K', 'N', 'P', 'U', 'V'],
  },
  {
    // 8×8 · Experto avanzado · clásico · 21 piezas · conservar 12 · caen 6 · señuelo 10 · soluciones 1 · R2.2 n.º 67
    id: 'L73',
    name: 'Ciudadela',
    nameEn: 'Citadel',
    board: ['A.B.CDDD', 'AEEECCDF', 'GGGECH.F', 'IIGJKKKL', 'MMJJKNOL', 'PMQRRNOL', 'PMQRRNSL', 'PPPTTSSU'],
    target: ['........', '........', '#.#..#.#', '########', '##.##.##', '##....##', '##.##.##', '########'],
    solution: ['C', 'D', 'G', 'I', 'J', 'N', 'Q', 'T', 'U'],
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
    // 8×8 · Experto avanzado · clásico · 20 piezas · conservar 10 · caen 6 · señuelo 14 · soluciones 1 · R2.2 n.º 69
    id: 'L75',
    name: 'Locomotora',
    nameEn: 'Locomotive',
    board: ['AB.CCDDD', 'AB..EDFG', 'AHIIEFFF', 'AHHIEJJJ', 'KKLLEMMM', 'KNLOPQQM', 'RNOOPPPM', 'RRSSSTTT'],
    target: ['........', '........', '.#...###', '.#...#.#', '########', '#..##..#', '#..##..#', '########'],
    solution: ['A', 'C', 'F', 'H', 'J', 'L', 'N', 'P', 'Q', 'S'],
  },
  {
    // 8×8 · Maestro · fijas ×2 + colores ×4 · 21 piezas · conservar 16 · caen 5 · señuelo 8 · soluciones 1 · nuevo · semilla 81022
    id: 'L76',
    name: 'Invernadero',
    nameEn: 'Greenhouse',
    board: ['.ABBCDEE', 'AACCCDEE', '.AFFFFEE', 'GGGGHHHH', 'IIJKKLMN', 'OOJPPLMQ', 'ROSTPUMQ', 'RRSTTUQQ'],
    target: ['........', '..vvvv..', '..vvvv..', 'vvvvvvvv', 'mm.cc.aa', 'mm.cc.aa', 'mmmccaaa', 'mmmccaaa'],
    fixed: ['G', 'H'],
    colors: { A: 'm', B: 'v', C: 'v', D: 'v', E: 'v', F: 'a', G: 'v', H: 'v', I: 'm', J: 'm', K: 'c', L: 'a', M: 'a', N: 'a', O: 'm', P: 'c', Q: 'a', R: 'm', S: 'v', T: 'c', U: 'v' },
    solution: ['A', 'E', 'F', 'S', 'U'],
  },
  {
    // 8×8 · Maestro · colores ×3 · 21 piezas · conservar 12 · caen 7 · señuelo 9 · soluciones 1 · nuevo · semilla 87057
    id: 'L77',
    name: 'Cometa',
    nameEn: 'Kite',
    board: ['AABBBCDD', 'AEFFFF.D', 'EEGHHIII', 'JGGKKKLI', 'JMMNNNNO', 'JMPPQRSO', 'TMUPQRSO', 'TTUUQQSS'],
    target: ['........', '..cccc..', '..cccc..', 'mmmmmmmm', 'mmmmmmmm', '..aaaa..', '..aaaa..', '..aaaa..'],
    colors: { A: 'm', B: 'c', C: 'c', D: 'a', E: 'm', F: 'c', G: 'm', H: 'm', I: 'm', J: 'm', K: 'c', L: 'a', M: 'm', N: 'm', O: 'm', P: 'a', Q: 'a', R: 'a', S: 'a', T: 'm', U: 'a' },
    solution: ['D', 'E', 'J', 'K', 'L', 'M', 'O', 'S', 'T'],
  },
  {
    // 8×8 · Maestro · clásico · 22 piezas · conservar 11 · caen 8 · señuelo 13 · soluciones 1 · nuevo · semilla 85053
    id: 'L78',
    name: 'Laberinto',
    nameEn: 'Maze',
    board: ['AAAABBBB', 'CCCDDEEF', 'GCHHHIEF', 'JKLMNIEO', 'JKLMNPQO', 'JKLMNPQO', 'RSLMTPPO', 'RRUUTTVV'],
    target: ['........', '########', '#......#', '#.####.#', '#.#..#.#', '#.#..#.#', '#.#..#.#', '###..###'],
    solution: ['C', 'D', 'E', 'K', 'M', 'N', 'Q', 'S', 'T', 'U', 'V'],
  },
  {
    // 8×8 · Maestro · parejas ×1 · 21 piezas · conservar 12 · caen 7 · señuelo 10 · soluciones 1 · nuevo · semilla 80012
    id: 'L79',
    name: 'Cremallera',
    nameEn: 'Zipper',
    board: ['..AAABCC', 'D.E.FFFG', 'HEEEIFJG', 'HKKKILJG', 'HMNKILJG', 'HONKPQRR', 'OONPPQQS', 'TTUUUUSS'],
    target: ['........', '........', '#.#..#.#', '########', '#.#..#.#', '#.#..#.#', '###..###', '########'],
    links: [['O', 'R']],
    solution: ['A', 'C', 'I', 'J', 'K', 'L', 'O', 'P'],
  },
  {
    // 8×8 · Maestro · fijas ×4 + parejas ×1 · 25 piezas · conservar 18 · caen 6 · señuelo 7 · soluciones 1 · nuevo · semilla 86536
    id: 'L80',
    name: 'Esclusa',
    nameEn: 'Lock Gate',
    board: ['ABCCC.DE', 'AACFFFDE', 'GGHHF.II', 'JJKKLLLM', 'NOPQRSTT', 'NUPQRVTW', 'NUXRRVWW', 'UUXYYYYW'],
    target: ['........', '##....##', '##....##', '########', '##.##.##', '##.##.##', '########', '########'],
    fixed: ['J', 'K', 'L', 'M'],
    links: [['G', 'X']],
    solution: ['C', 'F', 'G', 'H', 'I', 'V'],
  },
  {
    // 8×8 · Maestro · parejas ×2 · 20 piezas · conservar 12 · caen 7 · señuelo 9 · soluciones 1 · nuevo · semilla 90003
    id: 'L81',
    name: 'Telar',
    nameEn: 'Loom',
    board: ['AA.BBCCD', 'EE.BFCGD', 'EHHFFCGD', 'IIIJGGGK', 'LLIMMNOO', 'PLIQQNOR', 'PLSQQNOR', 'PPPTTRRR'],
    target: ['........', '##....##', '##.##.##', '########', '##....##', '##.##.##', '##.##.##', '########'],
    links: [['K', 'T'], ['F', 'I']],
    solution: ['C', 'F', 'J', 'K', 'N', 'S'],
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
    // 8×8 · Maestro · fijas ×2 + colores ×4 · 24 piezas · conservar 19 · caen 6 · señuelo 7 · soluciones 1 · nuevo · semilla 89079
    id: 'L83',
    name: 'Biblioteca',
    nameEn: 'Library',
    board: ['AABB.CCC', 'DDEEFCGG', 'HHHIFJJJ', 'KKKKLLLL', 'MMNOPPQR', 'SMTOUPQQ', 'SSTOUVWW', 'STTVVVWX'],
    target: ['........', 'mmcc.aaa', 'mmcc.aaa', 'vvvvvvvv', 'aaa.mmcc', 'aaa.mmcc', 'aaa.mmcc', 'aaammmcc'],
    fixed: ['K', 'L'],
    colors: { A: 'm', B: 'c', C: 'a', D: 'm', E: 'c', F: 'm', G: 'a', H: 'c', I: 'c', J: 'a', K: 'v', L: 'v', M: 'a', N: 'a', O: 'a', P: 'm', Q: 'c', R: 'c', S: 'a', T: 'a', U: 'm', V: 'm', W: 'c', X: 'c' },
    solution: ['F', 'H', 'I', 'J', 'O'],
  },
  {
    // 8×8 · Maestro · fijas ×2 + parejas ×2 · 23 piezas · conservar 14 · caen 7 · señuelo 10 · soluciones 1 · R2.2 n.º 71
    id: 'L84',
    name: 'Fortaleza',
    nameEn: 'Fortress',
    board: ['..A..B.C', 'DEEEFFFC', 'DGHEFIIC', 'JGGKKIIC', 'JGLLLMNO', 'PQRSSTNO', 'PQRUUTOO', 'PPPVVTWW'],
    target: ['........', '#.#..#.#', '########', '#..##..#', '#.####.#', '#.#..#.#', '#.#..#.#', '########'],
    fixed: ['L', 'M'],
    links: [['A', 'S'], ['G', 'W']],
    solution: ['G', 'H', 'I', 'K', 'N', 'Q', 'U', 'V'],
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
    // 8×8 · Maestro · colores ×3 · 22 piezas · conservar 15 · caen 7 · señuelo 12 · soluciones 1 · nuevo · semilla 78055
    id: 'L87',
    name: 'Tapiz',
    nameEn: 'Tapestry',
    board: ['AABBBCCC', 'AAB...DD', 'EEFGH.DI', 'JJFGH.KK', 'JJLLLMMN', 'OOPPLQQQ', 'RRRSSSTU', 'RVVVTTTU'],
    target: ['........', '........', 'mm....cc', 'mm....cc', 'aaaccaaa', 'aaaccaaa', 'mmmmmmmm', 'mmmmmmmm'],
    colors: { A: 'm', B: 'a', C: 'a', D: 'c', E: 'm', F: 'a', G: 'c', H: 'c', I: 'c', J: 'a', K: 'm', L: 'c', M: 'a', N: 'a', O: 'a', P: 'a', Q: 'a', R: 'm', S: 'm', T: 'm', U: 'm', V: 'm' },
    solution: ['B', 'C', 'E', 'K', 'L', 'O', 'P'],
  },
  {
    // 8×8 · Maestro · colores ×3 + parejas ×1 · 20 piezas · conservar 10 · caen 7 · señuelo 13 · soluciones 1 · nuevo · semilla 83010
    id: 'L88',
    name: 'Arpa',
    nameEn: 'Harp',
    board: ['A.B..C.D', 'E.BB.CFD', 'GGHH.CFD', 'GIJHKFFL', 'GIJJKK.L', 'MMNOPPQQ', 'MMNORRRS', 'MMNOTTTS'],
    target: ['........', 'm.......', 'mm......', 'mmc.....', 'mmcc....', 'mmcca...', 'mmccaa..', 'mmccaaaa'],
    links: [['E', 'R']],
    colors: { A: 'm', B: 'c', C: 'a', D: 'c', E: 'm', F: 'm', G: 'm', H: 'c', I: 'm', J: 'c', K: 'a', L: 'c', M: 'm', N: 'm', O: 'c', P: 'a', Q: 'a', R: 'a', S: 'a', T: 'c' },
    solution: ['C', 'D', 'E', 'F', 'L', 'N', 'O', 'S', 'T'],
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
    // 8×8 · Gran maestro · clásico · 23 piezas · conservar 14 · caen 9 · señuelo 14 · soluciones 1 · nuevo · semilla 93034
    id: 'L91',
    name: 'Colmena',
    nameEn: 'Hive',
    board: ['..AABBC.', 'DDEEEBFF', 'DGGGGBFF', 'HHHIIIJJ', 'HKLMNOOO', 'KKLMMPPQ', 'RKSSTPUQ', 'VVVSTTWW'],
    target: ['........', '..####..', '.######.', '###..###', '##....##', '###..###', '.######.', '########'],
    solution: ['D', 'E', 'I', 'J', 'Q', 'R', 'S', 'T', 'U'],
  },
  {
    // 8×8 · Gran maestro · fijas ×3 + parejas ×2 · 25 piezas · conservar 16 · caen 5 · señuelo 8 · soluciones 1 · nuevo · semilla 96243
    id: 'L92',
    name: 'Andamio',
    nameEn: 'Scaffold',
    board: ['AA.BBBCD', 'EE.FFBGG', 'HHHIIJJK', 'LLMINOPP', 'LQMMNORS', 'LQQTRRRS', 'UUVTTWSS', 'UXXXYYYY'],
    target: ['........', '##....##', '###..###', '##.##.##', '##.##.##', '########', '##....##', '########'],
    fixed: ['H', 'J', 'K'],
    links: [['G', 'M'], ['E', 'N']],
    solution: ['B', 'E', 'G', 'O', 'T', 'V', 'W'],
  },
  {
    // 8×8 · Gran maestro · fijas ×3 + colores ×3 + parejas ×2 · 23 piezas · conservar 16 · caen 7 · señuelo 9 · soluciones 1 · nuevo · semilla 99015
    id: 'L93',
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
    // 8×8 · Gran maestro · clásico · 22 piezas · conservar 12 · caen 9 · señuelo 14 · soluciones 1 · nuevo · semilla 94031
    id: 'L94',
    name: 'Zigurat',
    nameEn: 'Ziggurat',
    board: ['AA.BBCDD', 'AE.FFCGD', '.EHIFJGD', 'KKHHFJG.', 'LLMMNNN.', 'OLMPPPQR', 'OOMSPRRR', 'TTTTUUVV'],
    target: ['........', '...##...', '..####..', '..####..', '.######.', '.##..##.', '########', '########'],
    solution: ['A', 'D', 'I', 'L', 'N', 'O', 'Q', 'S', 'U', 'V'],
  },
  {
    // 8×8 · Gran maestro · fijas ×2 + colores ×4 + parejas ×2 · 25 piezas · conservar 15 · caen 7 · señuelo 8 · soluciones 1 · R2.2 n.º 75
    id: 'L95',
    name: 'Prisma',
    nameEn: 'Prism',
    board: ['.AA..BCC', '.ADEEFGC', '.HHE.IG.', 'JJJJKKKK', 'LMNOOPQR', 'LMNSSTQR', 'LMUVVTTR', 'WWWXXTYY'],
    target: ['........', '.cc..mm.', '.ca..am.', 'aaaavvvv', '.m....c.', '.mm..cc.', '.mmaacc.', 'mmmaaccc'],
    fixed: ['J', 'K'],
    links: [['B', 'S'], ['O', 'Y']],
    colors: { A: 'c', B: 'm', C: 'c', D: 'a', E: 'v', F: 'a', G: 'm', H: 'a', I: 'v', J: 'a', K: 'v', L: 'm', M: 'm', N: 'm', O: 'a', P: 'v', Q: 'c', R: 'v', S: 'a', T: 'c', U: 'm', V: 'a', W: 'm', X: 'a', Y: 'c' },
    solution: ['C', 'E', 'H', 'I', 'L', 'P', 'R', 'U', 'V', 'X'],
  },
  {
    // 8×8 · Gran maestro · colores ×3 + parejas ×2 · 24 piezas · conservar 18 · caen 8 · señuelo 12 · soluciones 1 · nuevo · semilla 98063
    id: 'L96',
    name: 'Caleidoscopio',
    nameEn: 'Kaleidoscope',
    board: ['AABBCDEF', 'GGBCCDEE', 'HHBIIIJJ', 'KKLMMMNO', 'KKLPPQNN', 'RSTTTTUU', 'RRVVVVUU', 'WWWWXXXX'],
    target: ['........', 'cc....cc', 'ccmmmmcc', 'aammmmaa', 'aammmmaa', 'ccaaaacc', 'ccaaaacc', 'mmmmmmmm'],
    links: [['H', 'J'], ['I', 'L']],
    colors: { A: 'c', B: 'm', C: 'm', D: 'm', E: 'c', F: 'c', G: 'c', H: 'c', I: 'm', J: 'c', K: 'a', L: 'm', M: 'm', N: 'a', O: 'a', P: 'm', Q: 'c', R: 'c', S: 'c', T: 'a', U: 'c', V: 'a', W: 'm', X: 'm' },
    solution: ['H', 'I', 'P', 'Q'],
  },
  {
    // 8×8 · Gran maestro · clásico · 23 piezas · conservar 15 · caen 9 · señuelo 13 · soluciones 1 · nuevo · semilla 99158
    id: 'L97',
    name: 'Bastión',
    nameEn: 'Bastion',
    board: ['AA.BB.CC', 'DDEEEFFF', 'DGGHHFII', 'DGJHKKLM', 'NNNOOKLP', 'QQNOOPPP', 'RRSSTUUV', 'RRSSTWUV'],
    target: ['........', '##.##.##', '########', '###..###', '##....##', '###..###', '########', '##.##.##'],
    solution: ['H', 'I', 'J', 'K', 'Q', 'S', 'T', 'W'],
  },
  {
    // 8×8 · Gran maestro · colores ×3 + parejas ×2 · 23 piezas · conservar 15 · caen 8 · señuelo 10 · soluciones 1 · nuevo · semilla 93013
    id: 'L98',
    name: 'Corriente',
    nameEn: 'Current',
    board: ['AA.BBC..', 'DDDBCCEE', 'FFFG.HHH', 'IFJJKHLL', 'MMNOKKLP', 'MQNNRRPP', 'QQSSSSTT', 'UUVVVWWW'],
    target: ['........', '........', 'cc....mm', 'ccc..mmm', 'aaccmmaa', 'aaccmmaa', 'aaaaaaaa', 'mmmmmmmm'],
    links: [['O', 'T'], ['F', 'R']],
    colors: { A: 'c', B: 'c', C: 'a', D: 'c', E: 'm', F: 'a', G: 'c', H: 'm', I: 'a', J: 'c', K: 'm', L: 'a', M: 'a', N: 'c', O: 'c', P: 'a', Q: 'a', R: 'm', S: 'a', T: 'a', U: 'm', V: 'm', W: 'm' },
    solution: ['B', 'C', 'F', 'I', 'J', 'O'],
  },
  {
    // 8×8 · Gran maestro · colores ×3 + parejas ×1 · 24 piezas · conservar 17 · caen 8 · señuelo 13 · soluciones 1 · nuevo · semilla 92048
    id: 'L99',
    name: 'Observatorio',
    nameEn: 'Observatory',
    board: ['AAB..C..', 'DDEFGCHH', 'IIEFJKHH', 'LLFFJKMN', 'LLOOOOMN', 'PPPQQRSN', 'TPUUUVSW', 'TTXXXSSW'],
    target: ['........', '...cc...', '..cccc..', 'mmccccmm', 'mmaaaamm', 'aa.mm.aa', 'aammmmaa', 'aaaaaaaa'],
    links: [['K', 'P']],
    colors: { A: 'm', B: 'c', C: 'c', D: 'm', E: 'a', F: 'c', G: 'c', H: 'm', I: 'a', J: 'c', K: 'c', L: 'a', M: 'a', N: 'a', O: 'a', P: 'a', Q: 'm', R: 'a', S: 'a', T: 'a', U: 'm', V: 'm', W: 'a', X: 'a' },
    solution: ['E', 'K', 'M', 'R', 'T', 'W'],
  },
  {
    // 8×8 · Gran maestro · fijas ×3 + colores ×4 + parejas ×2 · 26 piezas · conservar 21 · caen 9 · señuelo 11 · soluciones 1 · nuevo · semilla 100351
    id: 'L100',
    name: 'Culminación',
    nameEn: 'Culmination',
    board: ['AA...BCC', 'DDDEFBGG', 'HIJEBBKK', 'HILMNNOP', 'QQLMMNOP', 'RRRSSSST', 'UUVVVWXX', 'YYYYWWWZ'],
    target: ['........', 'cc....mm', 'ccc..mmm', 'aaccmmaa', 'aaccmmaa', 'vvvvvvvv', 'aammmmaa', 'mmmmmmmm'],
    fixed: ['R', 'S', 'T'],
    links: [['K', 'Q'], ['A', 'C']],
    colors: { A: 'c', B: 'm', C: 'm', D: 'c', E: 'c', F: 'm', G: 'm', H: 'a', I: 'a', J: 'c', K: 'm', L: 'c', M: 'c', N: 'm', O: 'a', P: 'a', Q: 'c', R: 'v', S: 'v', T: 'v', U: 'a', V: 'm', W: 'm', X: 'a', Y: 'm', Z: 'm' },
    solution: ['J', 'K', 'M', 'N'],
  },
];

export const LEVELS = LEVEL_DEFS.map(parseLevel);
