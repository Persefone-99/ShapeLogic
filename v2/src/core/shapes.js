// Catálogo de formas permitidas (GDD §3): cuadrados, rectángulos, L y T,
// en todas sus orientaciones. Cada orientación es una forma distinta: en juego no giran.

const BASE = [
  { name: 'cuadrado 1×1', cells: [[0, 0]] },
  { name: 'barra 2', cells: [[0, 0], [1, 0]] },
  { name: 'barra 3', cells: [[0, 0], [1, 0], [2, 0]] },
  { name: 'barra 4', cells: [[0, 0], [1, 0], [2, 0], [3, 0]] },
  { name: 'cuadrado 2×2', cells: [[0, 0], [1, 0], [0, 1], [1, 1]] },
  { name: 'rectángulo 2×3', cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]] },
  { name: 'L 3', cells: [[0, 0], [0, 1], [1, 1]] },
  { name: 'L 4', cells: [[0, 0], [0, 1], [0, 2], [1, 2]] },
  { name: 'L 5', cells: [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]] },
  { name: 'T', cells: [[0, 0], [1, 0], [2, 0], [1, 1]] },
];

/** Coloca la forma en el origen y ordena sus casillas en orden de lectura. */
export function normalize(cells) {
  const minX = Math.min(...cells.map(([x]) => x));
  const minY = Math.min(...cells.map(([, y]) => y));
  return cells
    .map(([x, y]) => [x - minX, y - minY])
    .sort((a, b) => a[1] - b[1] || a[0] - b[0]);
}

const signature = (cells) => normalize(cells).map(([x, y]) => `${x},${y}`).join(' ');

function variants(cells) {
  const out = [];
  let current = cells;
  for (let r = 0; r < 4; r++) {
    current = current.map(([x, y]) => [-y, x]); // giro de 90°
    out.push(current, current.map(([x, y]) => [-x, y])); // y su reflejo
  }
  return out;
}

export const SHAPES = (() => {
  const seen = new Set();
  const list = [];
  for (const { name, cells } of BASE) {
    for (const v of variants(cells)) {
      const sig = signature(v);
      if (seen.has(sig)) continue;
      seen.add(sig);
      list.push({ name, cells: normalize(v) });
    }
  }
  return list;
})();

const BY_SIGNATURE = new Map(SHAPES.map((s) => [signature(s.cells), s.name]));

/** Nombre de la forma de unas casillas, o null si no es una forma permitida. */
export function shapeName(cells) {
  return BY_SIGNATURE.get(signature(cells)) ?? null;
}
