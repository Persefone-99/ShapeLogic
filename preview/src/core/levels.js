// Campaña de Shape Logic: 75 niveles prediseñados (datos estáticos).
// Generado con tools/level-lab a partir de tools/level-lab/specs.js
// (pwsh -File tools/build-levels.ps1). Para cambiar un nivel, editar specs.js y regenerar.
// 'solution' lista los toques de la solución, en cualquier orden (una pieza vinculada se
// lleva a su pareja: un toque por pareja). Mecánicas especiales (R2): fixed, links y colors
// (ver level.js).
import { parseLevel } from './level.js?v=7a68873';

export const LEVEL_DEFS = [
  {
    // 4×4 · Básico · clásico · 2 piezas · conservar 1 · caen 0 · señuelo 0 · soluciones 1 · reutilizado (antes 1)
    id: 'L01',
    name: 'Primer toque',
    nameEn: 'First Touch',
    board: ['....', 'AA..', 'BB..', 'BB..'],
    target: ['....', '....', '##..', '##..'],
    solution: ['A'],
  },
  {
    // 4×4 · Básico · clásico · 4 piezas · conservar 1 · caen 0 · señuelo 0 · soluciones 1 · reutilizado (antes 2)
    id: 'L02',
    name: 'Recorte',
    nameEn: 'Cutout',
    board: ['AA..', 'BC..', 'BCDD', 'BBBD'],
    target: ['....', '#...', '#...', '###.'],
    solution: ['A', 'C', 'D'],
  },
  {
    // 4×4 · Básico · clásico · 4 piezas · conservar 2 · caen 0 · señuelo 0 · soluciones 1 · reutilizado (antes 3)
    id: 'L03',
    name: 'Escalón',
    nameEn: 'Step',
    board: ['AAAA', 'BCCC', 'BB.C', 'BDD.'],
    target: ['....', '#...', '##..', '###.'],
    solution: ['A', 'C'],
  },
  {
    // 4×4 · Básico · clásico · 4 piezas · conservar 3 · caen 0 · señuelo 0 · soluciones 1 · reutilizado (antes 7)
    id: 'L04',
    name: 'Torres',
    nameEn: 'Towers',
    board: ['A..B', 'ACCB', 'A.CB', 'ADDB'],
    target: ['#..#', '#..#', '#..#', '####'],
    solution: ['C'],
  },
  {
    // 4×4 · Básico · clásico · 5 piezas · conservar 2 · caen 0 · señuelo 0 · soluciones 1 · reutilizado (antes 8)
    id: 'L05',
    name: 'Flecha',
    nameEn: 'Arrow',
    board: ['.A..', 'AAAB', 'CDEB', 'CDEB'],
    target: ['.#..', '###.', '.#..', '.#..'],
    solution: ['B', 'C', 'E'],
  },
  {
    // 4×4 · Gravedad · clásico · 5 piezas · conservar 3 · caen 1 · señuelo 1 · soluciones 1 · reutilizado (antes 10)
    id: 'L06',
    name: 'Puerta',
    nameEn: 'Door',
    board: ['ABBB', 'ACCB', 'ADE.', 'DDE.'],
    target: ['....', '###.', '#.#.', '#.#.'],
    solution: ['B', 'D'],
  },
  {
    // 4×4 · Gravedad · clásico · 5 piezas · conservar 3 · caen 1 · señuelo 1 · soluciones 1 · reutilizado (antes 11)
    id: 'L07',
    name: 'Silla',
    nameEn: 'Chair',
    board: ['A.BB', 'A.CB', 'DDCB', 'DEE.'],
    target: ['#...', '#...', '###.', '#.#.'],
    solution: ['B', 'E'],
  },
  {
    // 4×4 · Gravedad · clásico · 4 piezas · conservar 2 · caen 2 · señuelo 3 · soluciones 1 · reutilizado (antes 12)
    id: 'L08',
    name: 'Corona',
    nameEn: 'Crown',
    board: ['A.BC', 'ABBC', 'AABC', 'DDDC'],
    target: ['....', '#.#.', '###.', '###.'],
    solution: ['C', 'D'],
  },
  {
    // 4×4 · Gravedad · clásico · 5 piezas · conservar 1 · caen 1 · señuelo 4 · soluciones 1 · reutilizado (antes 4)
    id: 'L09',
    name: 'Caída',
    nameEn: 'Drop',
    board: ['AAAB', 'CADB', 'CEDB', 'CEEB'],
    target: ['....', '....', '###.', '.#..'],
    solution: ['B', 'C', 'D', 'E'],
  },
  {
    // 4×4 · Gravedad · clásico · 5 piezas · conservar 2 · caen 2 · señuelo 5 · soluciones 2 · reutilizado (antes 5)
    id: 'L10',
    name: 'Banco',
    nameEn: 'Bench',
    board: ['...A', 'BBBA', 'BCDE', 'CCDE'],
    target: ['....', '....', '####', '#..#'],
    solution: ['C', 'D', 'E'],
  },
  {
    // 4×4 · Señuelos · clásico · 4 piezas · conservar 2 · caen 1 · señuelo 3 · soluciones 1 · reutilizado (antes 14)
    id: 'L11',
    name: 'Mesa',
    nameEn: 'Table',
    board: ['AAA.', 'BCC.', 'BDC.', 'BDC.'],
    target: ['....', '###.', '.#..', '.#..'],
    solution: ['B', 'C'],
  },
  {
    // 4×4 · Señuelos · clásico · 6 piezas · conservar 3 · caen 1 · señuelo 2 · soluciones 1 · reutilizado (antes 13)
    id: 'L12',
    name: 'Copa',
    nameEn: 'Cup',
    board: ['ABBB', 'AA.C', 'DDCC', 'DEEF'],
    target: ['....', '#..#', '####', '.##.'],
    solution: ['B', 'D', 'F'],
  },
  {
    // 4×4 · Señuelos · clásico · 6 piezas · conservar 3 · caen 1 · señuelo 2 · soluciones 1 · reutilizado (antes 15)
    id: 'L13',
    name: 'Zigzag',
    nameEn: 'Zigzag',
    board: ['AABB', '.ACC', '.DDC', 'EEFF'],
    target: ['....', '..##', '.##.', '##..'],
    solution: ['A', 'C', 'F'],
  },
  {
    // 5×5 · Señuelos · clásico · 6 piezas · conservar 3 · caen 1 · señuelo 2 · soluciones 1 · reutilizado (antes 16)
    id: 'L14',
    name: 'Casa',
    nameEn: 'House',
    board: ['.A.BB', '.ACBB', '.ACC.', 'DEFF.', 'DEEF.'],
    target: ['.....', '..#..', '.###.', '.###.', '.#.#.'],
    solution: ['B', 'D', 'E'],
  },
  {
    // 5×5 · Señuelos · clásico · 8 piezas · conservar 2 · caen 2 · señuelo 4 · soluciones 1 · reutilizado (antes 21)
    id: 'L15',
    name: 'Señuelo',
    nameEn: 'Decoy',
    board: ['..AAA', '.BB..', '.BCD.', 'EFCD.', 'EFCGH'],
    target: ['.....', '.....', '.....', '.###.', '.#.#.'],
    solution: ['A', 'C', 'E', 'F', 'G', 'H'],
  },
  {
    // 5×5 · Habilidades · clásico · 6 piezas · conservar 3 · caen 1 · señuelo 2 · soluciones 1 · reutilizado (antes 17)
    id: 'L16',
    name: 'Vela',
    nameEn: 'Candle',
    board: ['.ABC.', '.ABCC', 'DABE.', 'DFBE.', 'DFEE.'],
    target: ['..#..', '..#..', '.###.', '.###.', '.###.'],
    solution: ['C', 'D', 'F'],
  },
  {
    // 5×5 · Habilidades · clásico · 7 piezas · conservar 3 · caen 1 · señuelo 2 · soluciones 1 · reutilizado (antes 18)
    id: 'L17',
    name: 'Martillo',
    nameEn: 'Hammer',
    board: ['AABBB', 'ACD..', 'EDD..', 'EFG..', 'EFG..'],
    target: ['.....', '###..', '###..', '.#...', '.#...'],
    solution: ['B', 'C', 'E', 'G'],
  },
  {
    // 5×5 · Habilidades · clásico · 7 piezas · conservar 4 · caen 1 · señuelo 1 · soluciones 1 · reutilizado (antes 19)
    id: 'L18',
    name: 'Escalera',
    nameEn: 'Staircase',
    board: ['..A.B', 'CAABB', 'CCAD.', 'EEEF.', 'EGGF.'],
    target: ['.....', '#....', '##...', '###..', '####.'],
    solution: ['A', 'B', 'F'],
  },
  {
    // 5×5 · Habilidades · clásico · 8 piezas · conservar 3 · caen 2 · señuelo 4 · soluciones 1 · reutilizado (antes 20)
    id: 'L19',
    name: 'Cáliz',
    nameEn: 'Chalice',
    board: ['ABB.C', 'AABCC', 'DD.EE', 'FGGGE', 'FFGHH'],
    target: ['.....', '#...#', '##.##', '.###.', '..#..'],
    solution: ['B', 'D', 'E', 'F', 'H'],
  },
  {
    // 5×5 · Habilidades · clásico · 8 piezas · conservar 3 · caen 2 · señuelo 4 · soluciones 1 · reutilizado (antes 22)
    id: 'L20',
    name: 'Serpiente',
    nameEn: 'Snake',
    board: ['AABB.', 'CDDD.', 'CEED.', 'CCFFG', 'HHGGG'],
    target: ['.....', '##...', '.###.', '...##', '..###'],
    solution: ['B', 'C', 'E', 'F', 'H'],
  },
  {
    // 5×5 · Piezas fijas · fijas ×1 · 4 piezas · conservar 2 · caen 0 · señuelo 0 · soluciones 1 · diseño a mano
    id: 'L21',
    name: 'Plataforma',
    nameEn: 'Platform',
    board: ['.....', '..A..', '.XXX.', '.B.C.', '.B.C.'],
    target: ['.....', '..#..', '.###.', '.....', '.....'],
    fixed: ['X'],
    solution: ['B', 'C'],
  },
  {
    // 5×5 · Piezas fijas · clásico · 8 piezas · conservar 4 · caen 2 · señuelo 4 · soluciones 1 · reutilizado (antes 23)
    id: 'L22',
    name: 'Robot',
    nameEn: 'Robot',
    board: ['.AAA.', '.BBCC', 'DDDCE', 'FDGCE', 'FHGEE'],
    target: ['.....', '.###.', '#####', '.#.#.', '.#.#.'],
    solution: ['B', 'E', 'F', 'G'],
  },
  {
    // 5×5 · Piezas fijas · fijas ×1 · 9 piezas · conservar 5 · caen 1 · señuelo 2 · soluciones 1 · nuevo · semilla 23002
    id: 'L23',
    name: 'Balcón',
    nameEn: 'Balcony',
    board: ['AABBB', 'ACC.B', '.DDDE', 'FGGEE', 'FHGII'],
    target: ['.....', '.##..', '.###.', '#...#', '##.##'],
    fixed: ['D'],
    solution: ['A', 'B', 'G', 'I'],
  },
  {
    // 5×5 · Piezas fijas · clásico · 9 piezas · conservar 4 · caen 2 · señuelo 3 · soluciones 1 · reutilizado (antes 24)
    id: 'L24',
    name: 'Puente',
    nameEn: 'Bridge',
    board: ['AAAAB', 'CCCBB', 'DEFGG', 'DEFFG', 'EEHHI'],
    target: ['.....', '.....', '#####', '#...#', '#...#'],
    solution: ['A', 'B', 'E', 'F', 'H'],
  },
  {
    // 5×5 · Piezas fijas · clásico · 9 piezas · conservar 4 · caen 2 · señuelo 5 · soluciones 2 · reutilizado (antes 25)
    id: 'L25',
    name: 'Ancla',
    nameEn: 'Anchor',
    board: ['AAB..', 'CBBBD', 'CEFDD', 'GEFHH', 'GFFIH'],
    target: ['..#..', '.###.', '..#..', '#.#.#', '#####'],
    solution: ['A', 'E', 'G', 'H', 'I'],
  },
  {
    // 6×6 · Piezas fijas · clásico · 11 piezas · conservar 6 · caen 3 · señuelo 3 · soluciones 1 · reutilizado (antes 26)
    id: 'L26',
    name: 'Corazón',
    nameEn: 'Heart',
    board: ['.AA.B.', '.CADBB', 'ECCDDD', 'EEFGGH', 'IFFGHH', 'IJFKKK'],
    target: ['......', '.#..#.', '######', '######', '.####.', '..##..'],
    solution: ['A', 'H', 'I', 'J', 'K'],
  },
  {
    // 6×6 · Piezas fijas · fijas ×1 · 10 piezas · conservar 5 · caen 2 · señuelo 2 · soluciones 1 · nuevo · semilla 27019
    id: 'L27',
    name: 'Mirador',
    nameEn: 'Lookout',
    board: ['.AAA..', '.A.BB.', 'C.DDD.', 'CEFGH.', 'CEFGH.', 'CIFJJ.'],
    target: ['......', '...##.', '..###.', '..#...', '.###..', '.###..'],
    fixed: ['D'],
    solution: ['A', 'C', 'H', 'I', 'J'],
  },
  {
    // 6×6 · Piezas fijas · clásico · 10 piezas · conservar 5 · caen 2 · señuelo 4 · soluciones 1 · reutilizado (antes 32)
    id: 'L28',
    name: 'Pirámide',
    nameEn: 'Pyramid',
    board: ['..AA..', 'BBCA.D', 'B.CE.D', 'F.CEDD', 'GHHEI.', 'GHIIIJ'],
    target: ['......', '......', '......', '..##..', '.####.', '######'],
    solution: ['B', 'C', 'D', 'E', 'G'],
  },
  {
    // 6×6 · Piezas fijas · fijas ×2 · 12 piezas · conservar 6 · caen 2 · señuelo 3 · soluciones 1 · nuevo · semilla 29079
    id: 'L29',
    name: 'Estantería',
    nameEn: 'Bookshelf',
    board: ['AAAA..', 'BB.CCC', 'DDDEE.', 'FGGGG.', 'HHHIII', 'JJJKKL'],
    target: ['......', '##....', '###...', '...##.', '...###', '#....#'],
    fixed: ['D', 'I'],
    solution: ['A', 'C', 'G', 'H', 'J', 'K'],
  },
  {
    // 6×6 · Piezas fijas · clásico · 13 piezas · conservar 5 · caen 2 · señuelo 4 · soluciones 2 · reutilizado (antes 27)
    id: 'L30',
    name: 'Árbol',
    nameEn: 'Tree',
    board: ['AABBCC', 'ADDDDC', 'AEEEF.', 'GGGHHH', 'IJGKLM', 'IJKKLM'],
    target: ['......', '..##..', '.####.', '######', '..##..', '..##..'],
    solution: ['A', 'C', 'E', 'F', 'I', 'J', 'L', 'M'],
  },
  {
    // 5×5 · Colores · colores ×2 · 4 piezas · conservar 2 · caen 2 · señuelo 4 · soluciones 1 · diseño a mano
    id: 'L31',
    name: 'Dos tonos',
    nameEn: 'Two Tones',
    board: ['.....', '.A.B.', '.A.B.', '.C.D.', '.C.D.'],
    target: ['.....', '.....', '.....', '.c.m.', '.c.m.'],
    colors: { A: 'c', B: 'm', C: 'm', D: 'c' },
    solution: ['C', 'D'],
  },
  {
    // 6×6 · Colores · clásico · 12 piezas · conservar 6 · caen 2 · señuelo 5 · soluciones 1 · reutilizado (antes 28)
    id: 'L32',
    name: 'Robot grande',
    nameEn: 'Big Robot',
    board: ['.AAABB', '.ACCDB', 'EEECDB', 'FGGHHH', 'FIGJHK', 'FIJJLK'],
    target: ['......', '.####.', '.#..#.', '######', '.#..#.', '.#..#.'],
    solution: ['B', 'C', 'F', 'G', 'J', 'K'],
  },
  {
    // 6×6 · Colores · colores ×3 · 6 piezas · conservar 3 · caen 2 · señuelo 4 · soluciones 1 · nuevo · semilla 33014
    id: 'L33',
    name: 'Semáforo',
    nameEn: 'Traffic Light',
    board: ['.AAA..', '.ABB..', '..CC..', '..DDE.', '..DDEE', '..FFE.'],
    target: ['......', '......', '......', '..mm..', '..aa..', '..vv..'],
    colors: { A: 'a', B: 'm', C: 'a', D: 'm', E: 'v', F: 'v' },
    solution: ['A', 'D', 'E'],
  },
  {
    // 6×6 · Colores · clásico · 13 piezas · conservar 7 · caen 2 · señuelo 3 · soluciones 1 · reutilizado (antes 29)
    id: 'L34',
    name: 'Taza',
    nameEn: 'Mug',
    board: ['AA.B..', 'CCCBDD', 'EFFFGD', 'EHFIGG', 'JHKIII', 'JJLLMM'],
    target: ['......', '####..', '#..###', '#..#.#', '#..###', '####..'],
    solution: ['A', 'F', 'G', 'H', 'K', 'M'],
  },
  {
    // 6×6 · Colores · colores ×3 · 11 piezas · conservar 7 · caen 2 · señuelo 4 · soluciones 1 · nuevo · semilla 35008
    id: 'L35',
    name: 'Órgano',
    nameEn: 'Organ',
    board: ['....AA', '.BCD.A', 'BBCD.E', 'FBCDGE', 'FHCIGJ', 'KHHIGJ'],
    target: ['......', '...m..', '..cm..', '.acmc.', 'aacmca', 'aacmca'],
    colors: { A: 'm', B: 'a', C: 'c', D: 'm', E: 'c', F: 'a', G: 'c', H: 'a', I: 'm', J: 'a', K: 'a' },
    solution: ['A', 'E', 'F', 'H'],
  },
  {
    // 6×6 · Colores · clásico · 12 piezas · conservar 5 · caen 3 · señuelo 4 · soluciones 1 · reutilizado (antes 30)
    id: 'L36',
    name: 'Tridente',
    nameEn: 'Trident',
    board: ['A.B.CD', 'A.B.CD', 'BBB.EF', 'GHHIIF', 'GJJJKF', 'LLJKKF'],
    target: ['......', '#.#.#.', '#.#.#.', '#####.', '.###..', '..#...'],
    solution: ['D', 'E', 'F', 'G', 'H', 'K', 'L'],
  },
  {
    // 6×6 · Colores · fijas ×2 + colores ×3 · 12 piezas · conservar 7 · caen 2 · señuelo 4 · soluciones 1 · nuevo · semilla 37004
    id: 'L37',
    name: 'Farol',
    nameEn: 'Street Lamp',
    board: ['AABCCC', 'ABBB.C', '.DDD..', '.EEF.G', '.HHHIJ', 'KLLJJJ'],
    target: ['......', '..m...', '.mmm..', '.aaa..', '.mmmm.', 'c....c'],
    fixed: ['H', 'I'],
    colors: { A: 'a', B: 'm', C: 'c', D: 'm', E: 'a', F: 'a', G: 'c', H: 'm', I: 'm', J: 'c', K: 'c', L: 'm' },
    solution: ['A', 'C', 'D', 'J', 'L'],
  },
  {
    // 6×6 · Colores · clásico · 13 piezas · conservar 6 · caen 2 · señuelo 5 · soluciones 1 · reutilizado (antes 33)
    id: 'L38',
    name: 'Muralla',
    nameEn: 'Wall',
    board: ['ABBB.C', 'ABDDCC', 'E.FDGC', 'EHHGGI', 'EEJJKI', 'LLMMKK'],
    target: ['......', '......', '#.##.#', '######', '##..##', '##..##'],
    solution: ['A', 'B', 'F', 'G', 'I', 'J', 'M'],
  },
  {
    // 6×6 · Colores · colores ×3 · 12 piezas · conservar 8 · caen 1 · señuelo 4 · soluciones 1 · nuevo · semilla 39006
    id: 'L39',
    name: 'Arcoíris',
    nameEn: 'Rainbow',
    board: ['AAAABB', 'CCDDB.', 'CEEEFF', 'GHIIIJ', 'KHLLIJ', 'KHLLIJ'],
    target: ['......', '......', 'mmmmmm', 'mccccm', 'mcaacm', 'mcaacm'],
    colors: { A: 'm', B: 'a', C: 'm', D: 'c', E: 'm', F: 'm', G: 'm', H: 'c', I: 'c', J: 'm', K: 'm', L: 'a' },
    solution: ['B', 'C', 'D', 'E'],
  },
  {
    // 6×6 · Colores · clásico · 12 piezas · conservar 8 · caen 2 · señuelo 3 · soluciones 1 · reutilizado (antes 34)
    id: 'L40',
    name: 'Cohete',
    nameEn: 'Rocket',
    board: ['AABBC.', '.DBBC.', 'EDDFC.', 'EGGFH.', 'IGGJKK', 'IIJJLK'],
    target: ['..##..', '.####.', '.####.', '.####.', '######', '#.##.#'],
    solution: ['A', 'H', 'I', 'L'],
  },
  {
    // 7×7 · Colores · clásico · 13 piezas · conservar 5 · caen 3 · señuelo 4 · soluciones 1 · reutilizado (antes 41)
    id: 'L41',
    name: 'Cactus',
    nameEn: 'Cactus',
    board: ['.AABBB.', '.CADBE.', '.F.D.E.', '.FFDEE.', '.GHDII.', 'JGKKKI.', 'JGLKMM.'],
    target: ['.......', '...#...', '.#.#.#.', '.#.#.#.', '.#####.', '..###..', '...#...'],
    solution: ['A', 'B', 'G', 'H', 'I', 'J', 'L', 'M'],
  },
  {
    // 7×7 · Colores · colores ×3 · 14 piezas · conservar 7 · caen 3 · señuelo 4 · soluciones 1 · nuevo · semilla 42017
    id: 'L42',
    name: 'Vasija',
    nameEn: 'Vase',
    board: ['..A.BCC', 'DDAAA.C', 'DEEEE.C', '.FFFGHI', '.JKKKHI', '.JJJHHI', '.LMMMNI'],
    target: ['.......', '..m.m..', '..mmm..', '.ccccc.', '.caaac.', '.ccccc.', '..aaa..'],
    colors: { A: 'm', B: 'm', C: 'a', D: 'm', E: 'c', F: 'c', G: 'm', H: 'c', I: 'c', J: 'c', K: 'a', L: 'm', M: 'a', N: 'c' },
    solution: ['C', 'D', 'F', 'G', 'I', 'L', 'N'],
  },
  {
    // 7×7 · Colores · clásico · 17 piezas · conservar 10 · caen 3 · señuelo 4 · soluciones 2 · reutilizado (antes 42)
    id: 'L43',
    name: 'Templo',
    nameEn: 'Temple',
    board: ['AAABCC.', '.BBBCDD', 'EEFFGGG', 'HEIFGJK', 'HLIFMJN', 'HLIOMJN', 'PPOOOJQ'],
    target: ['...#...', '.#####.', '#######', '.#.#.#.', '.#.#.#.', '.#.#.#.', '#######'],
    solution: ['A', 'G', 'H', 'I', 'M', 'N', 'Q'],
  },
  {
    // 7×7 · Colores · colores ×3 · 14 piezas · conservar 10 · caen 2 · señuelo 2 · soluciones 1 · nuevo · semilla 44007
    id: 'L44',
    name: 'Faro',
    nameEn: 'Lighthouse',
    board: ['..AB...', 'C.DBB..', 'C.EEE..', 'F.GGGH.', 'FFIIIJ.', '.KKLLJ.', 'MMMMNNN'],
    target: ['...a...', '..aaa..', '..mmm..', '..ccc..', '..mmm..', '.ccccc.', 'mmmmmmm'],
    colors: { A: 'a', B: 'a', C: 'a', D: 'm', E: 'm', F: 'a', G: 'c', H: 'c', I: 'm', J: 'c', K: 'c', L: 'c', M: 'm', N: 'm' },
    solution: ['C', 'D', 'F', 'J'],
  },
  {
    // 7×7 · Colores · clásico · 14 piezas · conservar 7 · caen 3 · señuelo 5 · soluciones 1 · reutilizado (antes 43)
    id: 'L45',
    name: 'Pez',
    nameEn: 'Fish',
    board: ['ABB.C..', 'DBECCF.', 'DBGHHFF', 'D.GHHII', 'JJJHHII', 'JKLLLLM', 'KKKNNMM'],
    target: ['.......', '.......', '...##..', '#.####.', '#######', '#.####.', '...##..'],
    solution: ['B', 'C', 'D', 'G', 'I', 'K', 'M'],
  },
  {
    // 5×5 · Vinculadas · parejas ×1 · 5 piezas · conservar 2 · caen 2 · señuelo 4 · soluciones 1 · diseño a mano
    id: 'L46',
    name: 'Gemelos',
    nameEn: 'Twins',
    board: ['.....', 'A...B', 'A...B', 'C.E.D', 'CCE.D'],
    target: ['.....', '.....', '.....', '#...#', '#...#'],
    links: [['C', 'D']],
    solution: ['C', 'E'],
  },
  {
    // 7×7 · Vinculadas · clásico · 15 piezas · conservar 10 · caen 3 · señuelo 5 · soluciones 1 · reutilizado (antes 44)
    id: 'L47',
    name: 'Montaña',
    nameEn: 'Mountain',
    board: ['.AB.CC.', 'AABD.CE', 'F.BDGCH', 'F.IDGJH', 'KLIGGJH', 'KLLMMJJ', 'KLNMMOO'],
    target: ['.......', '...#...', '..###..', '..####.', '.######', '#######', '#######'],
    solution: ['A', 'C', 'H', 'I', 'K'],
  },
  {
    // 7×7 · Vinculadas · parejas ×1 · 12 piezas · conservar 7 · caen 3 · señuelo 5 · soluciones 1 · nuevo · semilla 48013
    id: 'L48',
    name: 'Valle',
    nameEn: 'Valley',
    board: ['.AAABB.', '.C.A.B.', '.C.A.B.', '.D..EF.', '.DGEEFH', '.IGJJFK', 'IIGLLLK'],
    target: ['.......', '.......', '.......', '.#...#.', '.##.##.', '.#####.', '#######'],
    links: [['D', 'K']],
    solution: ['A', 'B', 'D', 'J'],
  },
  {
    // 7×7 · Vinculadas · clásico · 18 piezas · conservar 10 · caen 4 · señuelo 5 · soluciones 2 · reutilizado (antes 45)
    id: 'L49',
    name: 'Pagoda',
    nameEn: 'Pagoda',
    board: ['..ABCCC', 'DAABB.C', 'DEABFFC', 'DGHIFJ.', 'GGGIIK.', 'LMMNNNN', 'LOMPPQR'],
    target: ['...#...', '..###..', '.#####.', '..###..', '.#####.', '#######', '.#...#.'],
    solution: ['C', 'D', 'E', 'K', 'L', 'M', 'P', 'R'],
  },
  {
    // 7×7 · Vinculadas · fijas ×2 + parejas ×2 · 16 piezas · conservar 8 · caen 3 · señuelo 4 · soluciones 1 · nuevo · semilla 50012
    id: 'L50',
    name: 'Balanza',
    nameEn: 'Scales',
    board: ['ABBCCC.', 'ADB..E.', 'AD...E.', 'FFFGGGG', 'HIJKLMM', 'HNOKLLM', 'HNKKPPM'],
    target: ['.......', '.#...#.', '.#...#.', '#######', '...#...', '..###..', '.#####.'],
    fixed: ['F', 'G'],
    links: [['O', 'P'], ['C', 'N']],
    solution: ['A', 'B', 'C', 'H', 'M', 'O'],
  },
  {
    // 7×7 · Maestro I · clásico · 16 piezas · conservar 7 · caen 5 · señuelo 7 · soluciones 1 · reutilizado (antes 51)
    id: 'L51',
    name: 'Candado',
    nameEn: 'Padlock',
    board: ['.AA..BB', '.CDEEEB', '.CDFFE.', 'GCHHIJ.', 'GKLIIMN', 'GKLOPMN', 'GLLOPMN'],
    target: ['.......', '.......', '.#####.', '.#...#.', '.#####.', '.##.##.', '.#####.'],
    solution: ['B', 'D', 'G', 'H', 'J', 'K', 'N', 'O', 'P'],
  },
  {
    // 7×7 · Maestro I · fijas ×1 · 15 piezas · conservar 8 · caen 4 · señuelo 10 · soluciones 1 · nuevo · semilla 52020
    id: 'L52',
    name: 'Acantilado',
    nameEn: 'Cliff',
    board: ['AA..BCC', 'DDBBBEE', 'DFGGHHE', 'IIIGHHE', 'JKLGMMM', 'JKL.MMM', 'NNNNOOO'],
    target: ['.......', '.......', '##.....', '###..##', '#.#..##', '#.#.###', '#######'],
    fixed: ['I'],
    solution: ['B', 'D', 'F', 'G', 'K', 'M', 'O'],
  },
  {
    // 7×7 · Maestro I · clásico · 16 piezas · conservar 9 · caen 5 · señuelo 11 · soluciones 2 · reutilizado (antes 52)
    id: 'L53',
    name: 'Cofre',
    nameEn: 'Chest',
    board: ['ABBCC..', 'ABDDC..', 'AEFFCG.', 'AEFHHII', 'JKKKLLI', 'JKMMNOI', 'JPNNNOO'],
    target: ['.......', '.......', '.#####.', '#######', '#.#.#.#', '#######', '#######'],
    solution: ['D', 'E', 'H', 'J', 'L', 'M', 'P'],
  },
  {
    // 7×7 · Maestro I · colores ×3 · 16 piezas · conservar 11 · caen 3 · señuelo 10 · soluciones 1 · nuevo · semilla 54042
    id: 'L54',
    name: 'Vitral',
    nameEn: 'Stained Glass',
    board: ['AAA.BBB', 'ACC.DDB', 'EFFGDDH', 'EEFIJJH', 'KLFIMNO', 'KLLINNO', 'PPPPOOO'],
    target: ['.......', '.......', 'ccccccc', 'cmmammc', 'cm.a.mc', 'cmmammc', 'ccccccc'],
    colors: { A: 'c', B: 'c', C: 'm', D: 'c', E: 'c', F: 'c', G: 'c', H: 'c', I: 'a', J: 'm', K: 'c', L: 'm', M: 'a', N: 'm', O: 'c', P: 'c' },
    solution: ['D', 'E', 'F', 'H', 'M'],
  },
  {
    // 7×7 · Maestro I · clásico · 17 piezas · conservar 8 · caen 5 · señuelo 11 · soluciones 1 · reutilizado (antes 53)
    id: 'L55',
    name: 'Ventana',
    nameEn: 'Window',
    board: ['.AABBB.', 'CCDDDDE', 'CFFFGGE', 'HHHIGEE', 'JJKIILM', 'NKKOPMM', 'NNNOOQQ'],
    target: ['.......', '.......', '#######', '#..#..#', '#######', '#..#..#', '#######'],
    solution: ['A', 'B', 'F', 'G', 'J', 'K', 'L', 'P', 'Q'],
  },
  {
    // 7×7 · Maestro I · parejas ×2 · 18 piezas · conservar 9 · caen 5 · señuelo 7 · soluciones 1 · nuevo · semilla 56257
    id: 'L56',
    name: 'Engranaje',
    nameEn: 'Gear',
    board: ['.A.B.C.', '.DDDDC.', 'EEFGGCC', 'HHFFGII', 'JKFLMNI', 'KKLLMNN', 'OPPQQQR'],
    target: ['.......', '.#.#.#.', '.#####.', '##...##', '.#...#.', '##...##', '.#####.'],
    links: [['H', 'I'], ['A', 'N']],
    solution: ['F', 'G', 'H', 'J', 'L', 'M', 'O', 'R'],
  },
  {
    // 7×7 · Maestro I · clásico · 16 piezas · conservar 9 · caen 5 · señuelo 10 · soluciones 1 · reutilizado (antes 54)
    id: 'L57',
    name: 'Portal',
    nameEn: 'Gateway',
    board: ['ABBCDDD', 'AEBFGGG', 'AEEFFHG', 'IEJKKHH', 'ILJJKMN', 'OLLLPMN', 'OOPPPNN'],
    target: ['.......', '.......', '#######', '#.###.#', '#.#.#.#', '#.###.#', '#######'],
    solution: ['D', 'E', 'F', 'H', 'I', 'L', 'M'],
  },
  {
    // 7×7 · Maestro I · fijas ×2 + parejas ×1 · 17 piezas · conservar 7 · caen 3 · señuelo 5 · soluciones 1 · nuevo · semilla 58233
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
    // 7×7 · Maestro I · clásico · 16 piezas · conservar 10 · caen 5 · señuelo 10 · soluciones 2 · reutilizado (antes 58)
    id: 'L59',
    name: 'Catedral',
    nameEn: 'Cathedral',
    board: ['..A..B.', 'CAAD.EE', 'CFFGGHE', 'IJKLLHE', 'IJKLHHM', 'JJNLOOM', 'PPNNOOM'],
    target: ['.......', '...#...', '..###..', '.#####.', '##.#.##', '#######', '#######'],
    solution: ['F', 'H', 'I', 'K', 'M', 'P'],
  },
  {
    // 7×7 · Maestro I · clásico · 19 piezas · conservar 10 · caen 5 · señuelo 9 · soluciones 2 · reutilizado (antes 60)
    id: 'L60',
    name: 'Fortín',
    nameEn: 'Fort',
    board: ['ABCCDDD', 'AAAEDFF', 'GGGG.HH', 'IIIJJJJ', 'KLIMNOP', 'KLQQNOP', 'RRRRSSS'],
    target: ['.......', '.......', '##.#.##', '#######', '#.....#', '#..#..#', '#######'],
    solution: ['C', 'D', 'G', 'H', 'I', 'L', 'N', 'O', 'Q'],
  },
  {
    // 8×8 · Maestro II · clásico · 20 piezas · conservar 11 · caen 6 · señuelo 13 · soluciones 2 · reutilizado (antes 61)
    id: 'L61',
    name: 'Escarabajo',
    nameEn: 'Beetle',
    board: ['.AA..BB.', '.CCDDEEE', 'FFFDGGHE', 'FIIDGHHE', 'FIJKKLLL', 'MNNKOPPL', 'MNQKOPRS', 'MQQTTPRS'],
    target: ['........', '........', '.##..##.', '########', '#.####.#', '########', '.##..##.', '.##..##.'],
    solution: ['C', 'H', 'I', 'K', 'L', 'M', 'O', 'S', 'T'],
  },
  {
    // 8×8 · Maestro II · colores ×3 · 20 piezas · conservar 12 · caen 4 · señuelo 8 · soluciones 1 · nuevo (silueta de 'Mariposa') · semilla 62092
    id: 'L62',
    name: 'Mariposa',
    nameEn: 'Butterfly',
    board: ['AA.BCCC.', 'ADEBB.C.', 'DDEFF.GG', 'HDIIJKKK', 'HHLIJMNK', 'OOPQQMNR', 'PPPQQMNS', 'TTTQQMNS'],
    target: ['........', '........', 'mm....cc', 'mmm..ccc', 'mmmaaccc', '.mmaacc.', 'mmmaaccc', 'mmmaaccc'],
    colors: { A: 'm', B: 'm', C: 'c', D: 'm', E: 'm', F: 'a', G: 'c', H: 'm', I: 'm', J: 'a', K: 'c', L: 'a', M: 'c', N: 'c', O: 'm', P: 'm', Q: 'a', R: 'a', S: 'c', T: 'm' },
    solution: ['B', 'C', 'H', 'I', 'J', 'L', 'O', 'R'],
  },
  {
    // 8×8 · Maestro II · clásico · 20 piezas · conservar 10 · caen 6 · señuelo 11 · soluciones 1 · reutilizado (antes 63)
    id: 'L63',
    name: 'Torre',
    nameEn: 'Tower',
    board: ['..AAABC.', 'DDAEEBC.', 'DFGGHHHI', '.FJGHKKI', '.FJGLKKM', '.NJLLOPM', '.NQRRSTM', 'QQQRRSTT'],
    target: ['........', '........', '..####..', '..#..#..', '.######.', '.#.##.#.', '.######.', '########'],
    solution: ['C', 'D', 'E', 'I', 'J', 'K', 'M', 'N', 'O', 'R'],
  },
  {
    // 8×8 · Maestro II · fijas ×2 · 20 piezas · conservar 10 · caen 5 · señuelo 8 · soluciones 1 · nuevo · semilla 64278
    id: 'L64',
    name: 'Acueducto',
    nameEn: 'Aqueduct',
    board: ['AA.BCDEE', '.ABBBF.E', '.AGGFF.E', 'HHHHIIII', 'JKKKLMMN', 'OPKQLMRN', 'OPPQLRRN', 'OSSSLTTN'],
    target: ['........', '...##...', '..####..', '########', '#......#', '#......#', '##....##', '###..###'],
    fixed: ['H', 'I'],
    solution: ['A', 'E', 'F', 'G', 'K', 'L', 'M', 'Q', 'S', 'T'],
  },
  {
    // 8×8 · Maestro II · clásico · 20 piezas · conservar 8 · caen 6 · señuelo 10 · soluciones 1 · reutilizado (antes 64)
    id: 'L65',
    name: 'Lámpara',
    nameEn: 'Lamp',
    board: ['AA..BBB.', 'ACCCDDB.', 'AEFFGGGH', '.EEEIIJH', '.KKLLJJH', '.MKLNNOH', '.MPQRRST', '.PPPRRST'],
    target: ['........', '........', '.######.', '.#....#.', '.######.', '...##...', '..####..', '.######.'],
    solution: ['A', 'D', 'F', 'H', 'I', 'J', 'K', 'M', 'N', 'Q', 'S', 'T'],
  },
  {
    // 8×8 · Maestro II · parejas ×2 · 22 piezas · conservar 9 · caen 5 · señuelo 9 · soluciones 1 · nuevo (silueta de 'Molino') · semilla 66026
    id: 'L66',
    name: 'Molino',
    nameEn: 'Windmill',
    board: ['..AABBB.', 'CC.DD.EE', 'FF.GGHHI', 'FJJJJHKI', 'LLMNNNII', 'LOMPPPQQ', 'OOMRRSQT', 'UVVVVSST'],
    target: ['........', '........', '##.##.##', '.######.', '..#..#..', '..####..', '..#..#..', '.######.'],
    links: [['I', 'P'], ['G', 'Q']],
    solution: ['A', 'B', 'F', 'G', 'I', 'K', 'L', 'O', 'R', 'T', 'U'],
  },
  {
    // 8×8 · Maestro II · clásico · 21 piezas · conservar 12 · caen 6 · señuelo 10 · soluciones 1 · reutilizado (antes 67)
    id: 'L67',
    name: 'Ciudadela',
    nameEn: 'Citadel',
    board: ['A.B.CDDD', 'AEEECCDF', 'GGGECH.F', 'IIGJKKKL', 'MMJJKNOL', 'PMQRRNOL', 'PMQRRNSL', 'PPPTTSSU'],
    target: ['........', '........', '#.#..#.#', '########', '##.##.##', '##....##', '##.##.##', '########'],
    solution: ['C', 'D', 'G', 'I', 'J', 'N', 'Q', 'T', 'U'],
  },
  {
    // 8×8 · Maestro II · fijas ×3 + colores ×4 · 22 piezas · conservar 14 · caen 6 · señuelo 9 · soluciones 1 · nuevo · semilla 68141
    id: 'L68',
    name: 'Pasarela',
    nameEn: 'Walkway',
    board: ['.AABBCD.', '.AAEECC.', '.FFFFGG.', 'HHHHIIIJ', 'KLMNNNOP', 'KLMQQROP', 'KSMQQRTU', 'SSVVVTTT'],
    target: ['........', '.mm..cc.', '.mmaacc.', 'vvvvvvvv', '.c....m.', '.cc..mm.', '.ccaamm.', 'cccaammm'],
    fixed: ['H', 'I', 'J'],
    colors: { A: 'm', B: 'a', C: 'c', D: 'c', E: 'c', F: 'a', G: 'c', H: 'v', I: 'v', J: 'v', K: 'c', L: 'c', M: 'c', N: 'v', O: 'm', P: 'c', Q: 'a', R: 'm', S: 'c', T: 'm', U: 'c', V: 'v' },
    solution: ['E', 'F', 'G', 'K', 'N', 'P', 'U', 'V'],
  },
  {
    // 8×8 · Maestro II · clásico · 20 piezas · conservar 10 · caen 6 · señuelo 14 · soluciones 1 · reutilizado (antes 69)
    id: 'L69',
    name: 'Locomotora',
    nameEn: 'Locomotive',
    board: ['AB.CCDDD', 'AB..EDFG', 'AHIIEFFF', 'AHHIEJJJ', 'KKLLEMMM', 'KNLOPQQM', 'RNOOPPPM', 'RRSSSTTT'],
    target: ['........', '........', '.#...###', '.#...#.#', '########', '#..##..#', '#..##..#', '########'],
    solution: ['A', 'C', 'F', 'H', 'J', 'L', 'N', 'P', 'Q', 'S'],
  },
  {
    // 8×8 · Maestro II · colores ×3 + parejas ×1 · 21 piezas · conservar 9 · caen 6 · señuelo 11 · soluciones 1 · nuevo (silueta de 'Velero') · semilla 70311
    id: 'L70',
    name: 'Velero',
    nameEn: 'Sailboat',
    board: ['.A.BCCCD', 'AA.BB.CD', 'EEEBFFGG', 'EHHIIJGG', 'KKHLLMMM', 'NKOOLPPM', 'NNQQRSPT', 'NUUUUSST'],
    target: ['........', '........', '...c....', '...cc...', '...ccc..', 'mmmmmmmm', 'm.aaaa.m', '.aaaaaa.'],
    links: [['K', 'Q']],
    colors: { A: 'a', B: 'c', C: 'c', D: 'c', E: 'm', F: 'c', G: 'c', H: 'c', I: 'm', J: 'm', K: 'm', L: 'c', M: 'm', N: 'm', O: 'a', P: 'a', Q: 'a', R: 'a', S: 'a', T: 'm', U: 'a' },
    solution: ['A', 'C', 'D', 'G', 'H', 'J', 'K', 'L', 'N', 'P', 'T'],
  },
  {
    // 8×8 · Desafío final · fijas ×2 + parejas ×2 · 23 piezas · conservar 14 · caen 7 · señuelo 10 · soluciones 1 · nuevo (silueta de 'Fortaleza') · semilla 71103
    id: 'L71',
    name: 'Fortaleza',
    nameEn: 'Fortress',
    board: ['..A..B.C', 'DEEEFFFC', 'DGHEFIIC', 'JGGKKIIC', 'JGLLLMNO', 'PQRSSTNO', 'PQRUUTOO', 'PPPVVTWW'],
    target: ['........', '#.#..#.#', '########', '#..##..#', '#.####.#', '#.#..#.#', '#.#..#.#', '########'],
    fixed: ['L', 'M'],
    links: [['A', 'S'], ['G', 'W']],
    solution: ['G', 'H', 'I', 'K', 'N', 'Q', 'U', 'V'],
  },
  {
    // 8×8 · Desafío final · clásico · 22 piezas · conservar 8 · caen 8 · señuelo 19 · soluciones 1 · nuevo (silueta de 'Nave') · semilla 72352
    id: 'L72',
    name: 'Nave',
    nameEn: 'Spaceship',
    board: ['ABCDD.E.', 'ABCDFFE.', 'ACCGGFH.', 'IIJGGKLL', 'IJJMNNOL', 'PPPMNQOO', 'RSPMMQTT', 'RRRUUUVV'],
    target: ['........', '........', '...##...', '..####..', '..#..#..', '.######.', '##.##.##', '#..##..#'],
    solution: ['A', 'B', 'E', 'G', 'J', 'K', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V'],
  },
  {
    // 8×8 · Desafío final · colores ×4 · 22 piezas · conservar 13 · caen 7 · señuelo 12 · soluciones 1 · nuevo (silueta de 'Partenón') · semilla 73062
    id: 'L73',
    name: 'Partenón',
    nameEn: 'Parthenon',
    board: ['A.BCDD..', 'ACCCEEEF', 'AGGGHHHH', 'AIIIJJJK', 'LLLLMMMK', 'NOPQMRSS', 'NOPQQRST', 'UUUUVVVV'],
    target: ['........', '........', '..aaaa..', '.aaaaaa.', 'mmmmmmmm', 'c.c..c.c', 'c.c..c.c', 'vvvvvvvv'],
    colors: { A: 'm', B: 'a', C: 'a', D: 'a', E: 'a', F: 'm', G: 'm', H: 'a', I: 'v', J: 'm', K: 'c', L: 'm', M: 'v', N: 'c', O: 'v', P: 'c', Q: 'm', R: 'c', S: 'c', T: 'c', U: 'v', V: 'v' },
    solution: ['A', 'G', 'H', 'I', 'M', 'O', 'Q', 'S', 'T'],
  },
  {
    // 8×8 · Desafío final · clásico · 22 piezas · conservar 11 · caen 8 · señuelo 16 · soluciones 1 · nuevo (silueta de 'Pirámide hueca') · semilla 74199
    id: 'L74',
    name: 'Pirámide hueca',
    nameEn: 'Hollow Pyramid',
    board: ['A.BCCDDD', 'AEBFFFGG', 'ABBHHIIG', 'AJJKLIMG', 'NNJKLMM.', 'NOPKKQR.', 'OOOSQQRR', 'TUUSSVVV'],
    target: ['........', '........', '...##...', '..####..', '.##..##.', '.######.', '##.##.##', '########'],
    solution: ['A', 'D', 'G', 'H', 'J', 'M', 'O', 'P', 'Q', 'S', 'T'],
  },
  {
    // 8×8 · Desafío final · fijas ×2 + colores ×4 + parejas ×2 · 25 piezas · conservar 15 · caen 7 · señuelo 8 · soluciones 1 · nuevo · semilla 75046
    id: 'L75',
    name: 'Prisma',
    nameEn: 'Prism',
    board: ['.AA..BCC', '.ADEEFGC', '.HHE.IG.', 'JJJJKKKK', 'LMNOOPQR', 'LMNSSTQR', 'LMUVVTTR', 'WWWXXTYY'],
    target: ['........', '.cc..mm.', '.ca..am.', 'aaaavvvv', '.m....c.', '.mm..cc.', '.mmaacc.', 'mmmaaccc'],
    fixed: ['J', 'K'],
    links: [['B', 'S'], ['O', 'Y']],
    colors: { A: 'c', B: 'm', C: 'c', D: 'a', E: 'v', F: 'a', G: 'm', H: 'a', I: 'v', J: 'a', K: 'v', L: 'm', M: 'm', N: 'm', O: 'a', P: 'v', Q: 'c', R: 'v', S: 'a', T: 'c', U: 'm', V: 'a', W: 'm', X: 'a', Y: 'c' },
    solution: ['C', 'E', 'H', 'I', 'L', 'P', 'R', 'U', 'V', 'X'],
  },
];

export const LEVELS = LEVEL_DEFS.map(parseLevel);
