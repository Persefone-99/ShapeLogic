// Utilidades de cuadrícula. Coordenadas: x = columna (0 a la izquierda), y = fila (0 arriba).
// Una pieza es { id, cells: [[x, y], ...] }. El suelo está bajo la fila height - 1.

export const cellKey = (x, y) => `${x},${y}`;

/** Matriz plana width*height con el id de la pieza que ocupa cada casilla, o null. */
export function occupancy(width, height, pieces) {
  const grid = new Array(width * height).fill(null);
  for (const piece of pieces) {
    for (const [x, y] of piece.cells) {
      if (x < 0 || x >= width || y < 0 || y >= height) {
        throw new Error(`La pieza ${piece.id} sale del tablero en (${x}, ${y})`);
      }
      const i = y * width + x;
      if (grid[i] !== null) {
        throw new Error(`Colisión en (${x}, ${y}) entre ${grid[i]} y ${piece.id}`);
      }
      grid[i] = piece.id;
    }
  }
  return grid;
}

export function pieceIdAt(state, x, y) {
  for (const piece of state.pieces) {
    if (piece.cells.some(([cx, cy]) => cx === x && cy === y)) return piece.id;
  }
  return null;
}

export function shiftDown(piece, dy) {
  if (dy === 0) return piece;
  return { ...piece, cells: piece.cells.map(([x, y]) => [x, y + dy]) };
}

export function clonePieces(pieces) {
  return pieces.map((p) => ({ ...p, cells: p.cells.map(([x, y]) => [x, y]) }));
}

/** Conjunto (como array ordenado de claves) de casillas ocupadas. */
export function occupiedKeys(pieces) {
  const keys = [];
  for (const piece of pieces) for (const [x, y] of piece.cells) keys.push(cellKey(x, y));
  return keys.sort();
}

/** Número de casillas ocupadas en cada columna. */
export function columnCounts(width, cells) {
  const counts = new Array(width).fill(0);
  for (const [x] of cells) counts[x] += 1;
  return counts;
}

/** Clave canónica de un estado (posición de cada pieza restante). */
export function stateKey(state) {
  return state.pieces
    .map((p) => `${p.id}@${Math.min(...p.cells.map(([, y]) => y))}`)
    .sort()
    .join('|');
}
