// Reglas de partida: eliminar piezas y comparar con la figura objetivo.
import { cellKey, columnCounts, occupiedKeys } from './grid.js?v=a7ebab4';
import { settle } from './gravity.js?v=a7ebab4';

/**
 * Piezas que desaparecen al eliminar `pieceId`: la propia pieza y, si está vinculada (R2),
 * su pareja si sigue en el tablero.
 */
export function removalGroup(state, pieceId) {
  const piece = state.pieces.find((p) => p.id === pieceId);
  if (!piece) return [];
  const partner = piece.link ? state.pieces.find((p) => p.id === piece.link) : null;
  return partner ? [piece.id, partner.id] : [piece.id];
}

/**
 * Elimina una pieza completa (con su pareja vinculada, a la vez) y estabiliza el tablero.
 * Las piezas fijas no se pueden eliminar.
 */
export function removePiece(state, pieceId) {
  const piece = state.pieces.find((p) => p.id === pieceId);
  if (!piece) throw new Error(`No existe la pieza ${pieceId}`);
  if (piece.fixed) throw new Error(`La pieza ${pieceId} es fija`);
  const gone = new Set(removalGroup(state, pieceId));
  const without = { ...state, pieces: state.pieces.filter((p) => !gone.has(p.id)) };
  return settle(without);
}

/**
 * Piezas que no se pueden eliminar: las fijas, las protegidas (`guarded`) y las vinculadas a
 * una pieza protegida (protección indirecta: eliminarlas se llevaría también la protegida).
 */
export function lockedIds(state, guarded = null) {
  const locked = new Set();
  for (const p of state.pieces) {
    if (p.fixed || guarded?.has(p.id) || (p.link && guarded?.has(p.link))) locked.add(p.id);
  }
  return locked;
}

/** Color funcional de cada casilla del objetivo (Map clave -> letra), o null si es solo silueta. */
export function targetColorMap(target) {
  if (!target.colors) return null;
  return new Map(target.cells.map(([x, y], i) => [cellKey(x, y), target.colors[i]]));
}

/**
 * Coincidencia exacta de silueta y posición: las casillas ocupadas deben ser exactamente las
 * del objetivo. La división en piezas no importa. En los niveles con patrón de colores (R2),
 * además cada casilla debe tener el color funcional indicado; en los clásicos el color no importa.
 */
export function matchesTarget(state, target) {
  const occupied = occupiedKeys(state.pieces);
  if (occupied.length !== target.cells.length) return false;
  const wanted = target.cells.map(([x, y]) => cellKey(x, y)).sort();
  if (!occupied.every((key, i) => key === wanted[i])) return false;
  const colors = targetColorMap(target);
  if (!colors) return true;
  return state.pieces.every((p) => p.cells.every(([x, y]) => colors.get(cellKey(x, y)) === p.color));
}

/**
 * Comprobación rápida de imposibilidad. Las piezas solo se eliminan o bajan dentro
 * de su columna, así que el número de casillas de cada columna (y de cada color, en los
 * patrones) nunca aumenta: si alguna columna tiene menos casillas que el objetivo, el estado
 * no tiene solución. Una pieza fija fuera del objetivo (o del color pedido) tampoco la tiene.
 */
export function cannotReachTarget(state, target) {
  const colors = targetColorMap(target);
  for (const p of state.pieces) {
    if (!p.fixed) continue;
    for (const [x, y] of p.cells) {
      const key = cellKey(x, y);
      if (colors ? colors.get(key) !== p.color : !target.cells.some(([tx, ty]) => tx === x && ty === y)) return true;
    }
  }
  if (colors) {
    const count = (list) => {
      const m = new Map();
      for (const [x, , c] of list) m.set(`${x}:${c}`, (m.get(`${x}:${c}`) ?? 0) + 1);
      return m;
    };
    const have = count(state.pieces.flatMap((p) => p.cells.map(([x, y]) => [x, y, p.color])));
    const need = count(target.cells.map(([x, y], i) => [x, y, target.colors[i]]));
    for (const [k, n] of need) if ((have.get(k) ?? 0) < n) return true;
    return false;
  }
  const have = columnCounts(state.width, state.pieces.flatMap((p) => p.cells));
  const need = columnCounts(state.width, target.cells);
  return have.some((count, x) => count < need[x]);
}
