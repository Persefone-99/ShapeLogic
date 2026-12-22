// Formato de nivel legible (letras A-Z y a-z para tableros con muchas piezas):
//   board:  filas de texto; '.' vacío, cada letra es una pieza.
//   target: filas de texto; '#' casilla de la figura objetivo, '.' vacío.
// El orden de las piezas es el de aparición en lectura (la interfaz lo usa como color preferido).
//
// Mecánicas especiales (R2), opcionales; los niveles clásicos no las usan:
//   fixed:  ['X', ...]        piezas fijas: ancladas, no se eliminan ni caen y sostienen a otras.
//   links:  [['A', 'B'], ...] piezas vinculadas por parejas: al eliminar una, desaparecen las dos.
//                             Una pieza fija no puede estar vinculada.
//   colors: { A: 'c', ... }   patrón de colores: cada pieza tiene un color FUNCIONAL y el objetivo
//                             usa esas letras en lugar de '#' (silueta y distribución de colores).
//                             Es independiente del color decorativo de las piezas clásicas.
//   nameEn: nombre en inglés (lo usa la interfaz; todos los niveles de la campaña lo tienen).

/** Colores funcionales de los patrones (letra -> nombre). Su aspecto lo decide la interfaz. */
export const FUNCTIONAL_COLORS = Object.freeze({ c: 'cian', m: 'magenta', a: 'ámbar', v: 'verde' });

function isConnected(cells) {
  const keys = new Set(cells.map(([x, y]) => `${x},${y}`));
  const seen = new Set([`${cells[0][0]},${cells[0][1]}`]);
  const stack = [cells[0]];
  while (stack.length) {
    const [x, y] = stack.pop();
    for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
      const k = `${nx},${ny}`;
      if (keys.has(k) && !seen.has(k)) {
        seen.add(k);
        stack.push([nx, ny]);
      }
    }
  }
  return seen.size === cells.length;
}

export function parseLevel(def) {
  const { id, name, board, target } = def;
  if (!Array.isArray(board) || board.length === 0) throw new Error(`Nivel ${id}: tablero vacío`);
  const height = board.length;
  const width = board[0].length;
  if (board.some((row) => row.length !== width)) throw new Error(`Nivel ${id}: filas de distinto ancho`);
  if (!Array.isArray(target) || target.length !== height || target.some((row) => row.length !== width)) {
    throw new Error(`Nivel ${id}: el objetivo no tiene las dimensiones del tablero`);
  }

  const byId = new Map();
  board.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === '.') return;
      if (!/^[A-Za-z]$/.test(ch)) throw new Error(`Nivel ${id}: carácter no válido '${ch}' en el tablero`);
      if (!byId.has(ch)) byId.set(ch, []);
      byId.get(ch).push([x, y]);
    });
  });

  const pieces = [...byId.entries()].map(([pieceId, cells], index) => {
    if (!isConnected(cells)) throw new Error(`Nivel ${id}: la pieza ${pieceId} no es continua`);
    return { id: pieceId, index, cells };
  });

  const targetCells = [];
  const targetColors = [];
  target.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === '.') return;
      if (ch !== '#' && !Object.hasOwn(FUNCTIONAL_COLORS, ch)) {
        throw new Error(`Nivel ${id}: carácter no válido '${ch}' en el objetivo`);
      }
      targetCells.push([x, y]);
      targetColors.push(ch);
    });
  });
  if (targetCells.length === 0) throw new Error(`Nivel ${id}: objetivo vacío`);

  const ids = new Set(pieces.map((p) => p.id));
  const byPiece = new Map(pieces.map((p) => [p.id, p]));
  const known = (pid) => {
    if (!ids.has(pid)) throw new Error(`Nivel ${id}: la pieza ${pid} no existe`);
    return byPiece.get(pid);
  };

  for (const pid of def.fixed ?? []) known(pid).fixed = true;

  for (const pair of def.links ?? []) {
    if (!Array.isArray(pair) || pair.length !== 2 || pair[0] === pair[1]) {
      throw new Error(`Nivel ${id}: los vínculos son parejas de dos piezas distintas`);
    }
    const [a, b] = pair.map(known);
    if (a.link || b.link) throw new Error(`Nivel ${id}: una pieza solo puede tener un vínculo`);
    if (a.fixed || b.fixed) throw new Error(`Nivel ${id}: una pieza fija no puede estar vinculada`);
    a.link = b.id;
    b.link = a.id;
  }

  // Patrón de colores: el objetivo usa letras de color (nunca '#') y todas las piezas tienen color.
  const pattern = targetColors.some((ch) => ch !== '#');
  if (pattern && targetColors.includes('#')) throw new Error(`Nivel ${id}: el objetivo mezcla '#' y colores`);
  if (pattern !== Boolean(def.colors)) throw new Error(`Nivel ${id}: un patrón necesita colores en las piezas y viceversa`);
  if (pattern) {
    for (const p of pieces) {
      const color = def.colors[p.id];
      if (!Object.hasOwn(FUNCTIONAL_COLORS, color ?? '')) throw new Error(`Nivel ${id}: la pieza ${p.id} no tiene un color válido`);
      p.color = color;
    }
    for (const pid of Object.keys(def.colors)) known(pid);
  }

  return {
    id,
    name,
    ...(def.nameEn ? { nameEn: def.nameEn } : {}),
    width,
    height,
    pieces,
    target: pattern ? { cells: targetCells, colors: targetColors } : { cells: targetCells },
    solution: def.solution ? [...def.solution] : null,
  };
}

/**
 * Reto de figura evolutiva (R3.3): un tablero y tres figuras que se forman en orden con las
 * mismas piezas. `targets`: las tres figuras (filas de texto, como `target`); `solution`: las
 * piezas que se quitan en cada etapa. Solo clásicos (sin fijas, colores ni vínculos). Cada
 * figura tiene menos casillas que la anterior: como las piezas solo se quitan, así nunca se
 * forma una figura sin haber pasado por la anterior.
 * El nivel resultante conserva `target` (la primera figura) y añade `targets` y `stages`.
 */
export function parseEvolution(def) {
  const { id, targets, solution } = def;
  if (!Array.isArray(targets) || targets.length !== 3) throw new Error(`Reto ${id}: hacen falta tres figuras`);
  if (!Array.isArray(solution) || solution.length !== targets.length || solution.some((s) => !Array.isArray(s) || !s.length)) {
    throw new Error(`Reto ${id}: la solución indica las piezas de cada etapa`);
  }
  if (def.fixed || def.links || def.colors) throw new Error(`Reto ${id}: la figura evolutiva solo usa piezas clásicas`);
  const base = parseLevel({ ...def, target: targets[0], solution: solution.flat() });
  const stages = targets.map((target) => parseLevel({ ...def, target, solution: null }).target);
  stages.forEach((t, i) => {
    if (i && t.cells.length >= stages[i - 1].cells.length) throw new Error(`Reto ${id}: cada figura debe tener menos casillas que la anterior`);
  });
  const ids = new Set(base.pieces.map((p) => p.id));
  const all = solution.flat();
  if (all.some((p) => !ids.has(p)) || new Set(all).size !== all.length) throw new Error(`Reto ${id}: solución con piezas repetidas o inexistentes`);
  return { ...base, target: stages[0], targets: stages, stages: solution.map((s) => [...s]) };
}

/** ¿Usa el nivel alguna mecánica especial (piezas fijas, vínculos o patrón de colores)? */
/** Mecánicas especiales que usa un nivel, en orden de presentación: 'fixed', 'colors', 'links'. */
export function levelMechanics(level) {
  const out = [];
  if (level.pieces.some((p) => p.fixed)) out.push('fixed');
  if (level.target.colors) out.push('colors');
  if (level.pieces.some((p) => p.link)) out.push('links');
  return out;
}

export function hasSpecialRules(level) {
  return Boolean(level.target.colors) || level.pieces.some((p) => p.fixed || p.link);
}

/** Estado inicial (independiente del objeto de nivel, que nunca se modifica). */
export function initialState(level) {
  return {
    width: level.width,
    height: level.height,
    pieces: level.pieces.map((p) => ({ ...p, cells: p.cells.map(([x, y]) => [x, y]) })),
  };
}
