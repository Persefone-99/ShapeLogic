// Gravedad discreta y determinista sobre la cuadrícula.
// Una pieza está apoyada si al menos una de sus casillas toca el suelo o una
// pieza que, a su vez, está apoyada. Las piezas no apoyadas bajan una fila a la vez,
// todas a la vez, hasta que ninguna puede bajar. No giran ni se desplazan lateralmente.
// Las piezas fijas (R2) están siempre apoyadas: nunca caen y sostienen a las que descansan
// sobre ellas.
import { occupancy, shiftDown } from './grid.js?v=5249f0b';

/** Ids de las piezas apoyadas (directa o indirectamente) en el suelo. */
export function supportedIds(state) {
  const { width, height, pieces } = state;
  const grid = occupancy(width, height, pieces);
  const supported = new Set(
    pieces.filter((p) => p.fixed || p.cells.some(([, y]) => y === height - 1)).map((p) => p.id),
  );
  let changed = true;
  while (changed) {
    changed = false;
    for (const piece of pieces) {
      if (supported.has(piece.id)) continue;
      const resting = piece.cells.some(([x, y]) => {
        const below = grid[(y + 1) * width + x];
        return below !== null && below !== piece.id && supported.has(below);
      });
      if (resting) {
        supported.add(piece.id);
        changed = true;
      }
    }
  }
  return supported;
}

export function isStable(state) {
  return supportedIds(state).size === state.pieces.length;
}

/**
 * Aplica la gravedad hasta estabilizar el tablero.
 * Devuelve el nuevo estado (sin mutar el original) y la distancia que cayó cada pieza.
 */
export function settle(state) {
  let pieces = state.pieces;
  const falls = {};
  for (const p of pieces) falls[p.id] = 0;

  for (let step = 0; step <= state.height; step++) {
    const supported = supportedIds({ ...state, pieces });
    if (supported.size === pieces.length) {
      return { state: { ...state, pieces }, falls };
    }
    // Las casillas bajo una pieza no apoyada están vacías o pertenecen a otra pieza
    // no apoyada (que también baja), así que mover todas una fila no provoca colisiones.
    pieces = pieces.map((p) => {
      if (supported.has(p.id)) return p;
      falls[p.id] += 1;
      return shiftDown(p, 1);
    });
  }
  throw new Error('La gravedad no se estabilizó: estado inválido');
}
