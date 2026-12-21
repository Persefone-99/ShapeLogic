// Formato de nivel legible (letras A-Z y a-z para tableros con muchas piezas):
//   board:  filas de texto; '.' vacío, cada letra es una pieza.
//   target: filas de texto; '#' casilla de la figura objetivo, '.' vacío.
// El orden de las piezas es el de aparición en lectura (la interfaz lo usa como color preferido).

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
  target.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === '#') targetCells.push([x, y]);
      else if (ch !== '.') throw new Error(`Nivel ${id}: carácter no válido '${ch}' en el objetivo`);
    });
  });
  if (targetCells.length === 0) throw new Error(`Nivel ${id}: objetivo vacío`);

  return {
    id,
    name,
    width,
    height,
    pieces,
    target: { cells: targetCells },
    solution: def.solution ? [...def.solution] : null,
  };
}

/** Estado inicial (independiente del objeto de nivel, que nunca se modifica). */
export function initialState(level) {
  return {
    width: level.width,
    height: level.height,
    pieces: level.pieces.map((p) => ({ ...p, cells: p.cells.map(([x, y]) => [x, y]) })),
  };
}
