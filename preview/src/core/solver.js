// Detección de soluciones. Se usa para declarar la derrota durante la partida y
// para verificar que los niveles son resolubles.
//
// Propiedad clave (verificada por las pruebas): el estado del tablero depende solo de
// QUÉ piezas se han eliminado, no del orden. Por tanto un estado tiene solución si
// existe un subconjunto K de las piezas restantes tal que, al eliminar las demás,
// la gravedad deja exactamente la figura objetivo.
//
// solve() busca K como un problema de cobertura exacta: cada pieza conservada acaba
// en una posición final (su posición actual desplazada d >= 0 filas hacia abajo) cuyas
// casillas están todas dentro del objetivo, y esas posiciones cubren el objetivo sin
// solaparse. Cada cobertura candidata se confirma aplicando la gravedad.
//
// Mecánicas de R2 (la propiedad anterior se mantiene: las piezas fijas no se mueven y una
// pareja vinculada se elimina entera):
//  - piezas fijas: solo se colocan donde están (d = 0) y toda solución las conserva;
//  - patrón de colores: una posición final solo vale si cada casilla cae sobre una casilla
//    del objetivo de su mismo color funcional;
//  - piezas vinculadas: una pareja se conserva o se elimina entera (una sola acción).
import { cellKey, stateKey } from './grid.js?v=f0314c3';
import { settle } from './gravity.js?v=f0314c3';
import { cannotReachTarget, matchesTarget, removePiece, targetColorMap } from './rules.js?v=f0314c3';

/** Posiciones finales posibles de cada pieza: desplazamientos d que caen dentro del objetivo. */
function placements(state, targetKeys, colors) {
  const result = [];
  for (const piece of state.pieces) {
    for (let d = 0; ; d++) {
      const keys = [];
      let inside = true;
      let outOfBoard = false;
      for (const [x, y] of piece.cells) {
        if (y + d >= state.height) { outOfBoard = true; break; }
        const key = cellKey(x, y + d);
        if (!targetKeys.has(key) || (colors && colors.get(key) !== piece.color)) inside = false;
        keys.push(key);
      }
      if (outOfBoard) break;
      if (inside) result.push({ id: piece.id, d, keys });
      if (piece.fixed) break; // una pieza fija nunca baja
    }
  }
  // Una pieza vinculada solo se puede conservar si su pareja (presente) también puede.
  const placeable = new Set(result.map((p) => p.id));
  const present = new Set(state.pieces.map((p) => p.id));
  const linkOf = new Map(state.pieces.filter((p) => p.link).map((p) => [p.id, p.link]));
  return result.filter((p) => {
    const partner = linkOf.get(p.id);
    return !partner || !present.has(partner) || placeable.has(partner);
  });
}

/** ¿Respeta el conjunto conservado las piezas fijas y los vínculos? */
function respectsRules(state, kept) {
  return state.pieces.every((p) => (p.fixed ? kept.has(p.id) : !p.link || !state.pieces.some((q) => q.id === p.link)
    || kept.has(p.id) === kept.has(p.link)));
}

function keptState(state, keep) {
  return { ...state, pieces: state.pieces.filter((p) => keep.has(p.id)) };
}

/**
 * Recorre las coberturas exactas del objetivo y llama a onSolution(keepSet) con cada
 * conjunto de piezas que, conservado, produce la figura. Si onSolution devuelve true, se detiene.
 */
function searchCovers(state, target, onSolution, budget) {
  const targetKeys = new Set(target.cells.map(([x, y]) => cellKey(x, y)));
  const byCell = new Map([...targetKeys].map((k) => [k, []]));
  for (const p of placements(state, targetKeys, targetColorMap(target))) for (const k of p.keys) byCell.get(k).push(p);

  const covered = new Set();
  const used = new Set();
  const seen = new Set();
  let nodes = 0;

  function recurse() {
    if (++nodes > budget.maxNodes) throw new Error('Límite de búsqueda superado');
    if (covered.size === targetKeys.size) {
      const key = [...used].sort().join('');
      if (seen.has(key)) return false;
      seen.add(key);
      if (!respectsRules(state, used)) return false;
      const kept = keptState(state, new Set(used));
      return matchesTarget(settle(kept).state, target) ? onSolution(new Set(used)) === true : false;
    }
    // Casilla sin cubrir con menos alternativas (poda MRV).
    let best = null;
    let bestOptions = null;
    for (const k of targetKeys) {
      if (covered.has(k)) continue;
      const options = byCell.get(k).filter((p) => !used.has(p.id) && p.keys.every((c) => !covered.has(c)));
      if (options.length === 0) return false;
      if (!best || options.length < bestOptions.length) {
        best = k;
        bestOptions = options;
        if (options.length === 1) break;
      }
    }
    for (const p of bestOptions) {
      used.add(p.id);
      for (const c of p.keys) covered.add(c);
      const stop = recurse();
      for (const c of p.keys) covered.delete(c);
      used.delete(p.id);
      if (stop) return true;
    }
    return false;
  }

  recurse();
  return nodes;
}

/**
 * ¿Tiene solución el estado? Devuelve qué piezas conservar y cuáles eliminar
 * (en cualquier orden). `required`: piezas que la solución debe conservar (Protección).
 * @returns {{ solvable: boolean, keep: string[] | null, solution: string[] | null, nodes: number }}
 */
export function solve(state, target, { maxNodes = 2_000_000, required = null } = {}) {
  if (cannotReachTarget(state, target)) return { solvable: false, keep: null, solution: null, nodes: 0 };
  const must = required ? [...required] : [];
  let keep = null;
  const nodes = searchCovers(state, target, (set) => {
    if (!must.every((id) => set.has(id))) return false;
    keep = set;
    return true;
  }, { maxNodes });
  if (!keep) return { solvable: false, keep: null, solution: null, nodes };
  return {
    solvable: true,
    keep: state.pieces.filter((p) => keep.has(p.id)).map((p) => p.id),
    solution: state.pieces.filter((p) => !keep.has(p.id)).map((p) => p.id),
    nodes,
  };
}

export function isSolvable(state, target, required = null) {
  return solve(state, target, { required }).solvable;
}

/** Todos los conjuntos de piezas a conservar que resuelven el estado (hasta `limit`). */
export function enumerateSolutions(state, target, { limit = 1000, maxNodes = 5_000_000 } = {}) {
  const found = [];
  if (cannotReachTarget(state, target)) return found;
  searchCovers(state, target, (set) => {
    found.push(state.pieces.filter((p) => set.has(p.id)).map((p) => p.id));
    return found.length >= limit;
  }, { maxNodes });
  return found;
}

// ---------------------------------------------------------------------------
// Figura evolutiva (R3.3): varias figuras en orden con las mismas piezas.
//
// No basta con que cada figura se pueda formar por separado: hace falta una secuencia
// completa. Como el estado solo depende de qué piezas quedan, una secuencia es una cadena de
// conjuntos conservados K1 ⊃ K2 ⊃ K3 en la que cada Ki forma la figura i. Se recorren las
// formas de formar la primera figura y, desde cada una, se busca el resto de la cadena.

/**
 * ¿Hay una secuencia que forme `targets` en orden desde `state`? Devuelve las piezas que se
 * quitan en cada etapa (en cualquier orden dentro de la etapa).
 * @returns {{ solvable: boolean, stages: string[][] | null }}
 */
export function solveSequence(state, targets, { limit = 1000 } = {}) {
  if (!targets.length) return { solvable: true, stages: [] };
  const [first, ...rest] = targets;
  for (const keep of enumerateSolutions(state, first, { limit })) {
    const kept = new Set(keep);
    // Etapa vacía: la figura ya estaba formada (no ocurre si cada una tiene menos casillas).
    if (kept.size === state.pieces.length) continue;
    const next = settle(keptState(state, kept)).state;
    const tail = solveSequence(next, rest, { limit });
    if (tail.solvable) return { solvable: true, stages: [state.pieces.filter((p) => !kept.has(p.id)).map((p) => p.id), ...tail.stages] };
  }
  return { solvable: false, stages: null };
}

/** Todas las secuencias completas (hasta `limit` por etapa), como listas de etapas. */
export function enumerateSequences(state, targets, { limit = 1000 } = {}) {
  if (!targets.length) return [[]];
  const [first, ...rest] = targets;
  const out = [];
  for (const keep of enumerateSolutions(state, first, { limit })) {
    const kept = new Set(keep);
    if (kept.size === state.pieces.length) continue;
    const removed = state.pieces.filter((p) => !kept.has(p.id)).map((p) => p.id);
    for (const tail of enumerateSequences(settle(keptState(state, kept)).state, rest, { limit })) out.push([removed, ...tail]);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Búsqueda de referencia (exhaustiva sobre estados). Más lenta; se conserva para
// contrastar el solucionador principal en las pruebas con tableros pequeños.

export function solveBySearch(state, target, { maxStates = 500000 } = {}) {
  const dead = new Set();
  let explored = 0;

  function search(current) {
    if (matchesTarget(current, target)) return [];
    if (cannotReachTarget(current, target)) return null;
    const key = stateKey(current);
    if (dead.has(key)) return null;
    explored += 1;
    if (explored > maxStates) throw new Error('Límite de búsqueda superado');
    for (const piece of current.pieces) {
      if (piece.fixed) continue;
      const rest = search(removePiece(current, piece.id).state);
      if (rest) return [piece.id, ...rest];
    }
    dead.add(key);
    return null;
  }

  const solution = search(state);
  return { solvable: solution !== null, solution, explored };
}

/**
 * Enumera todos los estados alcanzables (solo para tableros pequeños).
 * Devuelve un Map clave -> { state, removed: string[] } con un camino de ejemplo.
 */
export function reachableStates(initial) {
  const seen = new Map();
  const queue = [{ state: initial, removed: [] }];
  seen.set(stateKey(initial), queue[0]);
  while (queue.length) {
    const { state, removed } = queue.shift();
    for (const piece of state.pieces) {
      if (piece.fixed) continue;
      const next = removePiece(state, piece.id).state;
      const key = stateKey(next);
      if (!seen.has(key)) {
        const entry = { state: next, removed: [...removed, piece.id] };
        seen.set(key, entry);
        queue.push(entry);
      }
    }
  }
  return seen;
}

/** Estados alcanzables que coinciden con el objetivo (solo para tableros pequeños). */
export function winningStates(initial, target) {
  return [...reachableStates(initial).values()].filter(({ state }) => matchesTarget(state, target));
}
