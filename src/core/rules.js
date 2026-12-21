// Reglas de partida: eliminar piezas y comparar con la figura objetivo.
import { cellKey, columnCounts, occupiedKeys } from './grid.js?v=a95e376';
import { settle } from './gravity.js?v=a95e376';

/** Elimina una pieza completa y estabiliza el tablero. */
export function removePiece(state, pieceId) {
  if (!state.pieces.some((p) => p.id === pieceId)) {
    throw new Error(`No existe la pieza ${pieceId}`);
  }
  const without = { ...state, pieces: state.pieces.filter((p) => p.id !== pieceId) };
  return settle(without);
}

/**
 * Coincidencia exacta de silueta y posición: las casillas ocupadas deben ser
 * exactamente las del objetivo. Los colores y la división en piezas no importan.
 */
export function matchesTarget(state, target) {
  const occupied = occupiedKeys(state.pieces);
  if (occupied.length !== target.cells.length) return false;
  const wanted = target.cells.map(([x, y]) => cellKey(x, y)).sort();
  return occupied.every((key, i) => key === wanted[i]);
}

/**
 * Comprobación rápida de imposibilidad. Las piezas solo se eliminan o bajan dentro
 * de su columna, así que el número de casillas de cada columna nunca aumenta:
 * si alguna columna tiene menos casillas que el objetivo, el estado no tiene solución.
 */
export function cannotReachTarget(state, target) {
  const have = columnCounts(state.width, state.pieces.flatMap((p) => p.cells));
  const need = columnCounts(state.width, target.cells);
  return have.some((count, x) => count < need[x]);
}
