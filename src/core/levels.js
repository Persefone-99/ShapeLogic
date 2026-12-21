// Campaña de Shape Logic: 75 niveles prediseñados (datos estáticos).
// Generado con tools/level-lab a partir de las siluetas de tools/level-lab/specs.js
// (pwsh -File tools/build-levels.ps1). Para cambiar un nivel, editar specs.js y regenerar.
// 'solution' lista las piezas a eliminar; sirven en cualquier orden.
import { parseLevel } from './level.js?v=a95e376';

export const LEVEL_DEFS = [
  {
    // 4×4 · Aprendizaje · 2 piezas · conservar 1 · caen 0 · señuelo 0 · soluciones 1 · diseño fijo
    id: 'L01',
    name: 'Primer toque',
    board: ['....', 'AA..', 'BB..', 'BB..'],
    target: ['....', '....', '##..', '##..'],
    solution: ['A'],
  },
  {
    // 4×4 · Aprendizaje · 4 piezas · conservar 1 · caen 0 · señuelo 0 · soluciones 1 · diseño fijo
    id: 'L02',
    name: 'Recorte',
    board: ['AA..', 'BC..', 'BCDD', 'BBBD'],
    target: ['....', '#...', '#...', '###.'],
    solution: ['A', 'C', 'D'],
  },
  {
    // 4×4 · Aprendizaje · 4 piezas · conservar 2 · caen 0 · señuelo 0 · soluciones 1 · semilla 3002
    id: 'L03',
    name: 'Escalón',
    board: ['AAAA', 'BCCC', 'BB.C', 'BDD.'],
    target: ['....', '#...', '##..', '###.'],
    solution: ['A', 'C'],
  },
  {
    // 4×4 · Aprendizaje · 5 piezas · conservar 1 · caen 1 · señuelo 4 · soluciones 1 · diseño fijo
    id: 'L04',
    name: 'Caída',
    board: ['AAAB', 'CADB', 'CEDB', 'CEEB'],
    target: ['....', '....', '###.', '.#..'],
    solution: ['B', 'C', 'D', 'E'],
  },
  {
    // 4×4 · Aprendizaje · 5 piezas · conservar 2 · caen 2 · señuelo 5 · soluciones 2 · semilla 5010
    id: 'L05',
    name: 'Banco',
    board: ['...A', 'BBBA', 'BCDE', 'CCDE'],
    target: ['....', '....', '####', '#..#'],
    solution: ['C', 'D', 'E'],
  },
  {
    // 4×4 · Fácil · 4 piezas · conservar 2 · caen 0 · señuelo 0 · soluciones 1 · semilla 10000
    id: 'L06',
    name: 'Gancho',
    board: ['AAB.', 'CABB', 'CAB.', 'CDD.'],
    target: ['##..', '.#..', '.#..', '.##.'],
    solution: ['B', 'C'],
  },
  {
    // 4×4 · Fácil · 4 piezas · conservar 3 · caen 0 · señuelo 0 · soluciones 1 · semilla 13000
    id: 'L07',
    name: 'Torres',
    board: ['A..B', 'ACCB', 'A.CB', 'ADDB'],
    target: ['#..#', '#..#', '#..#', '####'],
    solution: ['C'],
  },
  {
    // 4×4 · Fácil · 5 piezas · conservar 2 · caen 0 · señuelo 0 · soluciones 1 · semilla 8000
    id: 'L08',
    name: 'Flecha',
    board: ['.A..', 'AAAB', 'CDEB', 'CDEB'],
    target: ['.#..', '###.', '.#..', '.#..'],
    solution: ['B', 'C', 'E'],
  },
  {
    // 4×4 · Fácil · 5 piezas · conservar 2 · caen 1 · señuelo 1 · soluciones 2 · semilla 6000
    id: 'L09',
    name: 'Columna',
    board: ['.A.B', 'CABB', 'CAD.', 'CAE.'],
    target: ['.#..', '.#..', '.#..', '.##.'],
    solution: ['B', 'C', 'E'],
  },
  {
    // 4×4 · Fácil · 5 piezas · conservar 3 · caen 1 · señuelo 1 · soluciones 1 · semilla 7005
    id: 'L10',
    name: 'Puerta',
    board: ['ABBB', 'ACCB', 'ADE.', 'DDE.'],
    target: ['....', '###.', '#.#.', '#.#.'],
    solution: ['B', 'D'],
  },
  {
    // 4×4 · Fácil · 5 piezas · conservar 3 · caen 1 · señuelo 1 · soluciones 1 · semilla 14004
    id: 'L11',
    name: 'Silla',
    board: ['A.BB', 'A.CB', 'DDCB', 'DEE.'],
    target: ['#...', '#...', '###.', '#.#.'],
    solution: ['B', 'E'],
  },
  {
    // 4×4 · Fácil · 4 piezas · conservar 2 · caen 2 · señuelo 3 · soluciones 1 · semilla 15006
    id: 'L12',
    name: 'Corona',
    board: ['A.BC', 'ABBC', 'AABC', 'DDDC'],
    target: ['....', '#.#.', '###.', '###.'],
    solution: ['C', 'D'],
  },
  {
    // 4×4 · Fácil · 6 piezas · conservar 3 · caen 1 · señuelo 2 · soluciones 1 · semilla 9001
    id: 'L13',
    name: 'Copa',
    board: ['ABBB', 'AA.C', 'DDCC', 'DEEF'],
    target: ['....', '#..#', '####', '.##.'],
    solution: ['B', 'D', 'F'],
  },
  {
    // 4×4 · Fácil · 4 piezas · conservar 2 · caen 1 · señuelo 3 · soluciones 1 · semilla 11004
    id: 'L14',
    name: 'Mesa',
    board: ['AAA.', 'BCC.', 'BDC.', 'BDC.'],
    target: ['....', '###.', '.#..', '.#..'],
    solution: ['B', 'C'],
  },
  {
    // 4×4 · Fácil · 6 piezas · conservar 3 · caen 1 · señuelo 2 · soluciones 1 · semilla 12006
    id: 'L15',
    name: 'Zigzag',
    board: ['AABB', '.ACC', '.DDC', 'EEFF'],
    target: ['....', '..##', '.##.', '##..'],
    solution: ['A', 'C', 'F'],
  },
  {
    // 5×5 · Gravedad · 6 piezas · conservar 3 · caen 1 · señuelo 2 · soluciones 1 · semilla 16006
    id: 'L16',
    name: 'Casa',
    board: ['.A.BB', '.ACBB', '.ACC.', 'DEFF.', 'DEEF.'],
    target: ['.....', '..#..', '.###.', '.###.', '.#.#.'],
    solution: ['B', 'D', 'E'],
  },
  {
    // 5×5 · Gravedad · 6 piezas · conservar 3 · caen 1 · señuelo 2 · soluciones 1 · semilla 19002
    id: 'L17',
    name: 'Vela',
    board: ['.ABC.', '.ABCC', 'DABE.', 'DFBE.', 'DFEE.'],
    target: ['..#..', '..#..', '.###.', '.###.', '.###.'],
    solution: ['C', 'D', 'F'],
  },
  {
    // 5×5 · Gravedad · 7 piezas · conservar 3 · caen 1 · señuelo 2 · soluciones 1 · semilla 18010
    id: 'L18',
    name: 'Martillo',
    board: ['AABBB', 'ACD..', 'EDD..', 'EFG..', 'EFG..'],
    target: ['.....', '###..', '###..', '.#...', '.#...'],
    solution: ['B', 'C', 'E', 'G'],
  },
  {
    // 5×5 · Gravedad · 7 piezas · conservar 4 · caen 1 · señuelo 1 · soluciones 1 · semilla 17003
    id: 'L19',
    name: 'Escalera',
    board: ['..A.B', 'CAABB', 'CCAD.', 'EEEF.', 'EGGF.'],
    target: ['.....', '#....', '##...', '###..', '####.'],
    solution: ['A', 'B', 'F'],
  },
  {
    // 5×5 · Gravedad · 8 piezas · conservar 3 · caen 2 · señuelo 4 · soluciones 1 · semilla 24003
    id: 'L20',
    name: 'Cáliz',
    board: ['ABB.C', 'AABCC', 'DD.EE', 'FGGGE', 'FFGHH'],
    target: ['.....', '#...#', '##.##', '.###.', '..#..'],
    solution: ['B', 'D', 'E', 'F', 'H'],
  },
  {
    // 5×5 · Gravedad · 8 piezas · conservar 2 · caen 2 · señuelo 4 · soluciones 1 · diseño fijo
    id: 'L21',
    name: 'Señuelo',
    board: ['..AAA', '.BB..', '.BCD.', 'EFCD.', 'EFCGH'],
    target: ['.....', '.....', '.....', '.###.', '.#.#.'],
    solution: ['A', 'C', 'E', 'F', 'G', 'H'],
  },
  {
    // 5×5 · Gravedad · 8 piezas · conservar 3 · caen 2 · señuelo 4 · soluciones 1 · semilla 22000
    id: 'L22',
    name: 'Serpiente',
    board: ['AABB.', 'CDDD.', 'CEED.', 'CCFFG', 'HHGGG'],
    target: ['.....', '##...', '.###.', '...##', '..###'],
    solution: ['B', 'C', 'E', 'F', 'H'],
  },
  {
    // 5×5 · Gravedad · 8 piezas · conservar 4 · caen 2 · señuelo 4 · soluciones 1 · semilla 25002
    id: 'L23',
    name: 'Robot',
    board: ['.AAA.', '.BBCC', 'DDDCE', 'FDGCE', 'FHGEE'],
    target: ['.....', '.###.', '#####', '.#.#.', '.#.#.'],
    solution: ['B', 'E', 'F', 'G'],
  },
  {
    // 5×5 · Gravedad · 9 piezas · conservar 4 · caen 2 · señuelo 3 · soluciones 1 · semilla 23004
    id: 'L24',
    name: 'Puente',
    board: ['AAAAB', 'CCCBB', 'DEFGG', 'DEFFG', 'EEHHI'],
    target: ['.....', '.....', '#####', '#...#', '#...#'],
    solution: ['A', 'B', 'E', 'F', 'H'],
  },
  {
    // 5×5 · Gravedad · 9 piezas · conservar 4 · caen 2 · señuelo 5 · soluciones 2 · semilla 21001
    id: 'L25',
    name: 'Ancla',
    board: ['AAB..', 'CBBBD', 'CEFDD', 'GEFHH', 'GFFIH'],
    target: ['..#..', '.###.', '..#..', '#.#.#', '#####'],
    solution: ['A', 'E', 'G', 'H', 'I'],
  },
  {
    // 6×6 · Avanzado · 11 piezas · conservar 6 · caen 3 · señuelo 3 · soluciones 1 · semilla 36002
    id: 'L26',
    name: 'Corazón',
    board: ['.AA.B.', '.CADBB', 'ECCDDD', 'EEFGGH', 'IFFGHH', 'IJFKKK'],
    target: ['......', '.#..#.', '######', '######', '.####.', '..##..'],
    solution: ['A', 'H', 'I', 'J', 'K'],
  },
  {
    // 6×6 · Avanzado · 13 piezas · conservar 5 · caen 2 · señuelo 4 · soluciones 2 · semilla 28002
    id: 'L27',
    name: 'Árbol',
    board: ['AABBCC', 'ADDDDC', 'AEEEF.', 'GGGHHH', 'IJGKLM', 'IJKKLM'],
    target: ['......', '..##..', '.####.', '######', '..##..', '..##..'],
    solution: ['A', 'C', 'E', 'F', 'I', 'J', 'L', 'M'],
  },
  {
    // 6×6 · Avanzado · 12 piezas · conservar 6 · caen 2 · señuelo 5 · soluciones 1 · semilla 39001
    id: 'L28',
    name: 'Robot grande',
    board: ['.AAABB', '.ACCDB', 'EEECDB', 'FGGHHH', 'FIGJHK', 'FIJJLK'],
    target: ['......', '.####.', '.#..#.', '######', '.#..#.', '.#..#.'],
    solution: ['B', 'C', 'F', 'G', 'J', 'K'],
  },
  {
    // 6×6 · Avanzado · 13 piezas · conservar 7 · caen 2 · señuelo 3 · soluciones 1 · semilla 31000
    id: 'L29',
    name: 'Taza',
    board: ['AA.B..', 'CCCBDD', 'EFFFGD', 'EHFIGG', 'JHKIII', 'JJLLMM'],
    target: ['......', '####..', '#..###', '#..#.#', '#..###', '####..'],
    solution: ['A', 'F', 'G', 'H', 'K', 'M'],
  },
  {
    // 6×6 · Avanzado · 12 piezas · conservar 5 · caen 3 · señuelo 4 · soluciones 1 · semilla 38002
    id: 'L30',
    name: 'Tridente',
    board: ['A.B.CD', 'A.B.CD', 'BBB.EF', 'GHHIIF', 'GJJJKF', 'LLJKKF'],
    target: ['......', '#.#.#.', '#.#.#.', '#####.', '.###..', '..#...'],
    solution: ['D', 'E', 'F', 'G', 'H', 'K', 'L'],
  },
  {
    // 6×6 · Avanzado · 11 piezas · conservar 7 · caen 3 · señuelo 4 · soluciones 2 · semilla 35008
    id: 'L31',
    name: 'Puente colgante',
    board: ['ABBBBC', 'ADDDDC', 'AEFFGC', 'HEFFGC', 'HEIIGJ', 'HKKKGJ'],
    target: ['#....#', '#....#', '######', '#.##.#', '#.##.#', '#.##.#'],
    solution: ['D', 'E', 'G', 'K'],
  },
  {
    // 6×6 · Avanzado · 10 piezas · conservar 5 · caen 2 · señuelo 4 · soluciones 1 · semilla 26008
    id: 'L32',
    name: 'Pirámide',
    board: ['..AA..', 'BBCA.D', 'B.CE.D', 'F.CEDD', 'GHHEI.', 'GHIIIJ'],
    target: ['......', '......', '......', '..##..', '.####.', '######'],
    solution: ['B', 'C', 'D', 'E', 'G'],
  },
  {
    // 6×6 · Avanzado · 13 piezas · conservar 6 · caen 2 · señuelo 5 · soluciones 1 · semilla 27000
    id: 'L33',
    name: 'Muralla',
    board: ['ABBB.C', 'ABDDCC', 'E.FDGC', 'EHHGGI', 'EEJJKI', 'LLMMKK'],
    target: ['......', '......', '#.##.#', '######', '##..##', '##..##'],
    solution: ['A', 'B', 'F', 'G', 'I', 'J', 'M'],
  },
  {
    // 6×6 · Avanzado · 12 piezas · conservar 8 · caen 2 · señuelo 3 · soluciones 1 · semilla 32021
    id: 'L34',
    name: 'Cohete',
    board: ['AABBC.', '.DBBC.', 'EDDFC.', 'EGGFH.', 'IGGJKK', 'IIJJLK'],
    target: ['..##..', '.####.', '.####.', '.####.', '######', '#.##.#'],
    solution: ['A', 'H', 'I', 'L'],
  },
  {
    // 6×6 · Avanzado · 14 piezas · conservar 8 · caen 3 · señuelo 5 · soluciones 2 · semilla 30001
    id: 'L35',
    name: 'Gato',
    board: ['A.BBCC', 'AA.BDE', 'FFDDDE', 'GGHHIE', 'GJKKIE', 'GLLMMN'],
    target: ['......', '#....#', '##..##', '######', '#.##.#', '######'],
    solution: ['B', 'C', 'F', 'I', 'J', 'K'],
  },
  {
    // 6×6 · Avanzado · 13 piezas · conservar 5 · caen 2 · señuelo 5 · soluciones 1 · semilla 29003
    id: 'L36',
    name: 'Barco',
    board: ['..AABC', 'DDDEFC', 'GDHEFC', 'GGHEEI', 'JHHIII', 'JKLLLM'],
    target: ['......', '...#..', '...##.', '...###', '######', '.####.'],
    solution: ['A', 'C', 'F', 'G', 'H', 'J', 'K', 'M'],
  },
  {
    // 6×6 · Avanzado · 13 piezas · conservar 6 · caen 3 · señuelo 5 · soluciones 1 · semilla 40004
    id: 'L37',
    name: 'Copa grande',
    board: ['ABBCCD', 'AABCDD', 'EFB.GG', 'EHHIIG', 'EEHIJG', 'KLLIMM'],
    target: ['......', '#....#', '##..##', '.####.', '..##..', '.####.'],
    solution: ['B', 'C', 'E', 'F', 'G', 'K', 'M'],
  },
  {
    // 6×6 · Avanzado · 13 piezas · conservar 8 · caen 3 · señuelo 4 · soluciones 1 · semilla 37011
    id: 'L38',
    name: 'Ancla grande',
    board: ['AABB.C', 'A.BBCC', 'DDDEEE', 'FGDHIJ', 'FFKHLJ', 'MMKHLL'],
    target: ['..##..', '..##..', '######', '..##..', '#.##.#', '######'],
    solution: ['A', 'C', 'G', 'L', 'M'],
  },
  {
    // 6×6 · Avanzado · 11 piezas · conservar 7 · caen 3 · señuelo 6 · soluciones 2 · semilla 33178
    id: 'L39',
    name: 'Faro',
    board: ['AABC..', 'ABBCC.', 'ADBCEF', 'DDGGEH', 'IIJGKH', 'IIJGKH'],
    target: ['..##..', '.####.', '..##..', '..##..', '.####.', '######'],
    solution: ['A', 'H', 'I', 'K'],
  },
  {
    // 6×6 · Avanzado · 11 piezas · conservar 6 · caen 3 · señuelo 7 · soluciones 2 · semilla 34005
    id: 'L40',
    name: 'Escalones',
    board: ['AAB..C', '.DB.EF', 'DDBGEE', 'HHHGEI', 'HJJGGI', 'KKJIII'],
    target: ['......', '....##', '...###', '..####', '.#####', '######'],
    solution: ['A', 'F', 'H', 'J', 'K'],
  },
  {
    // 7×7 · Experto · 13 piezas · conservar 5 · caen 3 · señuelo 4 · soluciones 1 · semilla 47321
    id: 'L41',
    name: 'Cactus',
    board: ['.AABBB.', '.CADBE.', '.F.D.E.', '.FFDEE.', '.GHDII.', 'JGKKKI.', 'JGLKMM.'],
    target: ['.......', '...#...', '.#.#.#.', '.#.#.#.', '.#####.', '..###..', '...#...'],
    solution: ['A', 'B', 'G', 'H', 'I', 'J', 'L', 'M'],
  },
  {
    // 7×7 · Experto · 17 piezas · conservar 10 · caen 3 · señuelo 4 · soluciones 2 · semilla 44078
    id: 'L42',
    name: 'Templo',
    board: ['AAABCC.', '.BBBCDD', 'EEFFGGG', 'HEIFGJK', 'HLIFMJN', 'HLIOMJN', 'PPOOOJQ'],
    target: ['...#...', '.#####.', '#######', '.#.#.#.', '.#.#.#.', '.#.#.#.', '#######'],
    solution: ['A', 'G', 'H', 'I', 'M', 'N', 'Q'],
  },
  {
    // 7×7 · Experto · 14 piezas · conservar 7 · caen 3 · señuelo 5 · soluciones 1 · semilla 45013
    id: 'L43',
    name: 'Pez',
    board: ['ABB.C..', 'DBECCF.', 'DBGHHFF', 'D.GHHII', 'JJJHHII', 'JKLLLLM', 'KKKNNMM'],
    target: ['.......', '.......', '...##..', '#.####.', '#######', '#.####.', '...##..'],
    solution: ['B', 'C', 'D', 'G', 'I', 'K', 'M'],
  },
  {
    // 7×7 · Experto · 15 piezas · conservar 10 · caen 3 · señuelo 5 · soluciones 1 · semilla 42001
    id: 'L44',
    name: 'Montaña',
    board: ['.AB.CC.', 'AABD.CE', 'F.BDGCH', 'F.IDGJH', 'KLIGGJH', 'KLLMMJJ', 'KLNMMOO'],
    target: ['.......', '...#...', '..###..', '..####.', '.######', '#######', '#######'],
    solution: ['A', 'C', 'H', 'I', 'K'],
  },
  {
    // 7×7 · Experto · 18 piezas · conservar 10 · caen 4 · señuelo 5 · soluciones 2 · semilla 41076
    id: 'L45',
    name: 'Pagoda',
    board: ['..ABCCC', 'DAABB.C', 'DEABFFC', 'DGHIFJ.', 'GGGIIK.', 'LMMNNNN', 'LOMPPQR'],
    target: ['...#...', '..###..', '.#####.', '..###..', '.#####.', '#######', '.#...#.'],
    solution: ['C', 'D', 'E', 'K', 'L', 'M', 'P', 'R'],
  },
  {
    // 7×7 · Experto · 15 piezas · conservar 8 · caen 4 · señuelo 9 · soluciones 2 · semilla 43042
    id: 'L46',
    name: 'Reloj de arena',
    board: ['AAABBBB', 'CADDDDE', 'CCFFFFE', 'GGHHHEE', 'IIIHJJK', 'ILMNNKK', 'LLMMOOO'],
    target: ['.......', '#######', '.#####.', '..###..', '...#...', '..###..', '#######'],
    solution: ['C', 'E', 'F', 'I', 'J', 'K', 'L'],
  },
  {
    // 7×7 · Experto · 17 piezas · conservar 9 · caen 4 · señuelo 6 · soluciones 1 · semilla 49024
    id: 'L47',
    name: 'Escudo',
    board: ['AAA.BBB', 'CCADEEE', 'FCGDHHI', 'FFJDDKI', 'FJJJKKI', 'LLMMMNI', 'OLPQNNN'],
    target: ['.......', '#######', '#######', '.#####.', '.#####.', '..###..', '...#...'],
    solution: ['F', 'G', 'H', 'I', 'L', 'N', 'O', 'P'],
  },
  {
    // 7×7 · Experto · 16 piezas · conservar 11 · caen 4 · señuelo 7 · soluciones 1 · semilla 50002
    id: 'L48',
    name: 'Corona real',
    board: ['.A.B..C', 'DAAB.CC', 'DEEBBBC', 'DFEGGHI', 'JKLGMHN', 'JKLOMPN', 'JJLLMMM'],
    target: ['.......', '#..#..#', '##.#.##', '#######', '#.#.#.#', '#######', '#######'],
    solution: ['E', 'G', 'H', 'I', 'K'],
  },
  {
    // 7×7 · Experto · 18 piezas · conservar 10 · caen 4 · señuelo 5 · soluciones 2 · semilla 48362
    id: 'L49',
    name: 'Árbol grande',
    board: ['.ABCCD.', 'AABECF.', 'GGBBHHH', 'GIIIIHJ', 'KLMNOJJ', 'KLPNQQJ', 'KLPNQQR'],
    target: ['..###..', '.#####.', '#######', '.#####.', '...#...', '...#...', '..###..'],
    solution: ['F', 'G', 'J', 'K', 'L', 'P', 'Q', 'R'],
  },
  {
    // 7×7 · Experto · 16 piezas · conservar 11 · caen 4 · señuelo 8 · soluciones 1 · semilla 46004
    id: 'L50',
    name: 'Castillo',
    board: ['A.B.C..', 'AAACCCD', 'EEEFFFD', 'GHEIJKD', 'GHLIJKM', 'GGJJJKK', 'NNNOPPP'],
    target: ['.......', '#.#.#.#', '#######', '##...##', '##...##', '##.#.##', '#######'],
    solution: ['E', 'F', 'J', 'L', 'O'],
  },
  {
    // 7×7 · Maestra I · 16 piezas · conservar 7 · caen 5 · señuelo 7 · soluciones 1 · semilla 57188
    id: 'L51',
    name: 'Candado',
    board: ['.AA..BB', '.CDEEEB', '.CDFFE.', 'GCHHIJ.', 'GKLIIMN', 'GKLOPMN', 'GLLOPMN'],
    target: ['.......', '.......', '.#####.', '.#...#.', '.#####.', '.##.##.', '.#####.'],
    solution: ['B', 'D', 'G', 'H', 'J', 'K', 'N', 'O', 'P'],
  },
  {
    // 7×7 · Maestra I · 16 piezas · conservar 9 · caen 5 · señuelo 11 · soluciones 2 · semilla 59030
    id: 'L52',
    name: 'Cofre',
    board: ['ABBCC..', 'ABDDC..', 'AEFFCG.', 'AEFHHII', 'JKKKLLI', 'JKMMNOI', 'JPNNNOO'],
    target: ['.......', '.......', '.#####.', '#######', '#.#.#.#', '#######', '#######'],
    solution: ['D', 'E', 'H', 'J', 'L', 'M', 'P'],
  },
  {
    // 7×7 · Maestra I · 17 piezas · conservar 8 · caen 5 · señuelo 11 · soluciones 1 · semilla 51007
    id: 'L53',
    name: 'Ventana',
    board: ['.AABBB.', 'CCDDDDE', 'CFFFGGE', 'HHHIGEE', 'JJKIILM', 'NKKOPMM', 'NNNOOQQ'],
    target: ['.......', '.......', '#######', '#..#..#', '#######', '#..#..#', '#######'],
    solution: ['A', 'B', 'F', 'G', 'J', 'K', 'L', 'P', 'Q'],
  },
  {
    // 7×7 · Maestra I · 16 piezas · conservar 9 · caen 5 · señuelo 10 · soluciones 1 · semilla 56005
    id: 'L54',
    name: 'Portal',
    board: ['ABBCDDD', 'AEBFGGG', 'AEEFFHG', 'IEJKKHH', 'ILJJKMN', 'OLLLPMN', 'OOPPPNN'],
    target: ['.......', '.......', '#######', '#.###.#', '#.#.#.#', '#.###.#', '#######'],
    solution: ['D', 'E', 'F', 'H', 'I', 'L', 'M'],
  },
  {
    // 7×7 · Maestra I · 16 piezas · conservar 6 · caen 5 · señuelo 10 · soluciones 1 · semilla 53014
    id: 'L55',
    name: 'Rueda',
    board: ['..AAABB', 'CDAEFF.', 'CDGEHH.', 'CIGEHJ.', 'KLLMJJ.', 'KNLMOO.', 'KNNPPO.'],
    target: ['.......', '.......', '..###..', '.##.##.', '.#...#.', '.##.##.', '..###..'],
    solution: ['B', 'C', 'E', 'G', 'H', 'I', 'K', 'M', 'N', 'O'],
  },
  {
    // 7×7 · Maestra I · 16 piezas · conservar 6 · caen 5 · señuelo 13 · soluciones 1 · semilla 54205
    id: 'L56',
    name: 'Linterna',
    board: ['..AAABB', 'CDAEEEB', 'CDFGHEB', 'CIFGGG.', 'JKKKLL.', 'JMKNNN.', 'JMOPPN.'],
    target: ['.......', '.......', '..###..', '.#####.', '.#...#.', '.#####.', '..###..'],
    solution: ['B', 'C', 'F', 'G', 'H', 'I', 'J', 'M', 'N', 'O'],
  },
  {
    // 7×7 · Maestra I · 16 piezas · conservar 9 · caen 5 · señuelo 11 · soluciones 1 · semilla 52000
    id: 'L57',
    name: 'Llave',
    board: ['ABBCCCC', 'ADEEEFF', 'ADDDGHI', 'JKKKGHI', 'JLLGGHM', 'NLOPPHM', 'NNNPPMM'],
    target: ['.......', '.......', '###....', '#.#####', '###.#.#', '###.#.#', '#######'],
    solution: ['C', 'D', 'H', 'I', 'J', 'K', 'P'],
  },
  {
    // 7×7 · Maestra I · 16 piezas · conservar 10 · caen 5 · señuelo 10 · soluciones 2 · semilla 60030
    id: 'L58',
    name: 'Catedral',
    board: ['..A..B.', 'CAAD.EE', 'CFFGGHE', 'IJKLLHE', 'IJKLHHM', 'JJNLOOM', 'PPNNOOM'],
    target: ['.......', '...#...', '..###..', '.#####.', '##.#.##', '#######', '#######'],
    solution: ['F', 'H', 'I', 'K', 'M', 'P'],
  },
  {
    // 7×7 · Maestra I · 17 piezas · conservar 7 · caen 5 · señuelo 12 · soluciones 1 · semilla 55009
    id: 'L59',
    name: 'Tortuga',
    board: ['AABBC..', '.DBECC.', 'DDFEGHH', 'IJFEGGK', 'IIIELKK', 'MNNOPPQ', 'MNOOOPQ'],
    target: ['.......', '.......', '..###..', '.#####.', '##.#.##', '.#####.', '.#.#.#.'],
    solution: ['A', 'F', 'G', 'I', 'J', 'K', 'L', 'M', 'O', 'Q'],
  },
  {
    // 7×7 · Maestra I · 19 piezas · conservar 10 · caen 5 · señuelo 9 · soluciones 2 · semilla 58025
    id: 'L60',
    name: 'Fortín',
    board: ['ABCCDDD', 'AAAEDFF', 'GGGG.HH', 'IIIJJJJ', 'KLIMNOP', 'KLQQNOP', 'RRRRSSS'],
    target: ['.......', '.......', '##.#.##', '#######', '#.....#', '#..#..#', '#######'],
    solution: ['C', 'D', 'G', 'H', 'I', 'L', 'N', 'O', 'Q'],
  },
  {
    // 8×8 · Maestra II · 20 piezas · conservar 11 · caen 6 · señuelo 13 · soluciones 2 · semilla 68017
    id: 'L61',
    name: 'Escarabajo',
    board: ['.AA..BB.', '.CCDDEEE', 'FFFDGGHE', 'FIIDGHHE', 'FIJKKLLL', 'MNNKOPPL', 'MNQKOPRS', 'MQQTTPRS'],
    target: ['........', '........', '.##..##.', '########', '#.####.#', '########', '.##..##.', '.##..##.'],
    solution: ['C', 'H', 'I', 'K', 'L', 'M', 'O', 'S', 'T'],
  },
  {
    // 8×8 · Maestra II · 20 piezas · conservar 11 · caen 6 · señuelo 10 · soluciones 1 · semilla 75049
    id: 'L62',
    name: 'Diadema',
    board: ['A.BB..C.', 'DD.EECCF', 'GD.EE.FF', 'GGHHH.II', 'JKHLLMMM', 'JKKNNMOP', 'JQQQRMOP', 'JQSRRTTP'],
    target: ['........', '........', '#..##..#', '##.##.##', '########', '#.#..#.#', '########', '##.##.##'],
    solution: ['B', 'C', 'G', 'I', 'K', 'L', 'N', 'S', 'T'],
  },
  {
    // 8×8 · Maestra II · 20 piezas · conservar 10 · caen 6 · señuelo 11 · soluciones 1 · semilla 61067
    id: 'L63',
    name: 'Torre',
    board: ['..AAABC.', 'DDAEEBC.', 'DFGGHHHI', '.FJGHKKI', '.FJGLKKM', '.NJLLOPM', '.NQRRSTM', 'QQQRRSTT'],
    target: ['........', '........', '..####..', '..#..#..', '.######.', '.#.##.#.', '.######.', '########'],
    solution: ['C', 'D', 'E', 'I', 'J', 'K', 'M', 'N', 'O', 'R'],
  },
  {
    // 8×8 · Maestra II · 20 piezas · conservar 8 · caen 6 · señuelo 10 · soluciones 1 · semilla 72307
    id: 'L64',
    name: 'Lámpara',
    board: ['AA..BBB.', 'ACCCDDB.', 'AEFFGGGH', '.EEEIIJH', '.KKLLJJH', '.MKLNNOH', '.MPQRRST', '.PPPRRST'],
    target: ['........', '........', '.######.', '.#....#.', '.######.', '...##...', '..####..', '.######.'],
    solution: ['A', 'D', 'F', 'H', 'I', 'J', 'K', 'M', 'N', 'Q', 'S', 'T'],
  },
  {
    // 8×8 · Maestra II · 21 piezas · conservar 10 · caen 7 · señuelo 13 · soluciones 2 · semilla 73003
    id: 'L65',
    name: 'Fortaleza',
    board: ['AABBCCCC', 'DDDDEEEF', 'GHIIIJEF', 'GHIKLMNO', 'HHKKLMNO', 'PQRRRRNS', 'PQQQTTTS', 'PPPUUUUS'],
    target: ['........', '........', '########', '#......#', '#.####.#', '#.#..#.#', '#.####.#', '########'],
    solution: ['A', 'B', 'E', 'H', 'J', 'K', 'L', 'N', 'O', 'Q', 'T'],
  },
  {
    // 8×8 · Maestra II · 20 piezas · conservar 12 · caen 6 · señuelo 8 · soluciones 1 · semilla 64028
    id: 'L66',
    name: 'Mariposa',
    board: ['..AAAABC', 'DDEFF.BC', 'GGG.FHII', 'JJG.FHHH', 'JKKKKLLM', 'NOPQQLMM', 'OOPPPLRR', 'SSSTTTRR'],
    target: ['........', '........', '##....##', '###..###', '########', '.##..##.', '########', '###..###'],
    solution: ['A', 'F', 'G', 'I', 'M', 'N', 'Q', 'T'],
  },
  {
    // 8×8 · Maestra II · 21 piezas · conservar 12 · caen 6 · señuelo 10 · soluciones 1 · semilla 63373
    id: 'L67',
    name: 'Ciudadela',
    board: ['A.B.CDDD', 'AEEECCDF', 'GGGECH.F', 'IIGJKKKL', 'MMJJKNOL', 'PMQRRNOL', 'PMQRRNSL', 'PPPTTSSU'],
    target: ['........', '........', '#.#..#.#', '########', '##.##.##', '##....##', '##.##.##', '########'],
    solution: ['C', 'D', 'G', 'I', 'J', 'N', 'Q', 'T', 'U'],
  },
  {
    // 8×8 · Maestra II · 20 piezas · conservar 10 · caen 6 · señuelo 15 · soluciones 1 · semilla 67017
    id: 'L68',
    name: 'Tractor',
    board: ['.AABB.CC', '.ADDBE.C', 'FFFDGEHH', 'FIGGGEJJ', 'IIKLLEJM', 'NOPPPQJM', 'NOORQQSM', 'NOTRRRSM'],
    target: ['........', '........', '.####...', '.#..#...', '########', '########', '.##..##.', '.##..##.'],
    solution: ['C', 'D', 'G', 'I', 'K', 'M', 'N', 'Q', 'R', 'S'],
  },
  {
    // 8×8 · Maestra II · 20 piezas · conservar 10 · caen 6 · señuelo 14 · soluciones 1 · semilla 62001
    id: 'L69',
    name: 'Locomotora',
    board: ['AB.CCDDD', 'AB..EDFG', 'AHIIEFFF', 'AHHIEJJJ', 'KKLLEMMM', 'KNLOPQQM', 'RNOOPPPM', 'RRSSSTTT'],
    target: ['........', '........', '.#...###', '.#...#.#', '########', '#..##..#', '#..##..#', '########'],
    solution: ['A', 'C', 'F', 'H', 'J', 'L', 'N', 'P', 'Q', 'S'],
  },
  {
    // 8×8 · Maestra II · 21 piezas · conservar 9 · caen 6 · señuelo 13 · soluciones 2 · semilla 66029
    id: 'L70',
    name: 'Velero',
    board: ['..AB.CD.', '.AAEECD.', 'FFFEGCH.', 'FIJEGCH.', 'KJJLMMH.', 'KKKLMNNN', 'OOOPPQRN', 'SSOTTQUU'],
    target: ['........', '........', '...#....', '...##...', '...###..', '########', '#.#..#.#', '.######.'],
    solution: ['A', 'C', 'D', 'G', 'H', 'I', 'K', 'L', 'O', 'S', 'T', 'U'],
  },
  {
    // 8×8 · Maestra II · 20 piezas · conservar 10 · caen 6 · señuelo 18 · soluciones 1 · semilla 70015
    id: 'L71',
    name: 'Partenón',
    board: ['..AAAAB.', 'CDDEEEBB', 'CDFEGHHI', 'CFFFGGHI', 'CJKLMMNI', 'JJKLOMNN', 'PQKLLMNR', 'PSSSTTTR'],
    target: ['........', '........', '..####..', '.######.', '########', '#.#..#.#', '#.#..#.#', '########'],
    solution: ['F', 'G', 'H', 'J', 'L', 'N', 'O', 'P', 'Q', 'R'],
  },
  {
    // 8×8 · Maestra II · 22 piezas · conservar 11 · caen 6 · señuelo 14 · soluciones 2 · semilla 74006
    id: 'L72',
    name: 'Acueducto',
    board: ['AABCCCDD', 'AEBFFCGD', 'HHHFFIGJ', 'HKLLIIIJ', 'MKLNOPPP', 'MKKNNNQR', 'STTUUQQR', 'SSSUVVVV'],
    target: ['........', '........', '########', '#.#..#.#', '########', '#..##..#', '#..##..#', '########'],
    solution: ['E', 'G', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'Q', 'T'],
  },
  {
    // 8×8 · Maestra II · 20 piezas · conservar 9 · caen 6 · señuelo 13 · soluciones 1 · semilla 69010
    id: 'L73',
    name: 'Molino',
    board: ['.AABB.CC', 'DDAEFFFG', 'HIAEEFJG', 'HKKKJJJG', 'HHKLLLMG', 'NNOPPLQQ', 'NROPSSQQ', 'NOOTTTQQ'],
    target: ['........', '........', '##.##.##', '.######.', '..#..#..', '..####..', '..#..#..', '.######.'],
    solution: ['A', 'E', 'G', 'H', 'I', 'J', 'N', 'P', 'Q', 'R', 'S'],
  },
  {
    // 8×8 · Maestra II · 20 piezas · conservar 8 · caen 6 · señuelo 14 · soluciones 1 · semilla 71007
    id: 'L74',
    name: 'Nave',
    board: ['A.BCCDDD', 'A.BCEEF.', 'A.GGGEFF', 'HIIIGJ.K', 'HILJJJ.K', 'MNLOPPPQ', 'MMLRRSPQ', 'TTLRRSQQ'],
    target: ['........', '........', '...##...', '..####..', '..#..#..', '.######.', '##.##.##', '#..##..#'],
    solution: ['A', 'D', 'F', 'G', 'J', 'L', 'M', 'N', 'O', 'Q', 'S', 'T'],
  },
  {
    // 8×8 · Maestra II · 22 piezas · conservar 10 · caen 6 · señuelo 14 · soluciones 1 · semilla 65066
    id: 'L75',
    name: 'Pirámide hueca',
    board: ['AABCCDDD', 'AEBCF..D', 'AEGGFHHD', 'EEIGJJ.K', 'LLLLMNNK', 'OOOPQQQR', 'SSOPQTUR', 'VVOPUUUR'],
    target: ['........', '........', '...##...', '..####..', '.##..##.', '.######.', '##.##.##', '########'],
    solution: ['A', 'D', 'F', 'H', 'I', 'M', 'O', 'P', 'R', 'S', 'T', 'V'],
  },
];

export const LEVELS = LEVEL_DEFS.map(parseLevel);
