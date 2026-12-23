// Pistas de las habilidades (sin DOM). Ambas usan el solucionador y se verifican con él.
//
// Por la propiedad del solucionador (el resultado depende solo de QUÉ piezas se eliminan),
// eliminar una pieza p mantiene alguna solución si y solo si p no está en algún conjunto de
// piezas a conservar; y p es necesaria en todas las soluciones si y solo si, al eliminarla,
// el estado deja de tener solución. Cada pista se confirma así, con el solucionador, sobre
// el estado resultante de eliminar la pieza.
//
// R2: eliminar una pieza vinculada se lleva también su pareja; el Escáner evalúa esa
// eliminación como una sola acción (y la interfaz resalta las dos). Nunca se recomienda ni se
// protege una pieza bloqueada: fija, protegida o vinculada a una protegida.
import { lockedIds, matchesTarget, removalGroup, removePiece } from './rules.js?v=8d1a634';
import { solve } from './solver.js?v=8d1a634';

// `required`: piezas protegidas, que toda solución debe conservar y que nunca se recomiendan.
const solvableAfterRemoving = (state, target, id, required) => solve(removePiece(state, id).state, target, { required }).solvable;

/**
 * Escáner: una pieza cuya eliminación mantiene al menos una solución válida, o null si no
 * hay ninguna (estado sin solución o figura ya completada).
 * @returns {string | null}
 */
export function scannerHint(state, target, required = null) {
  if (matchesTarget(state, target)) return null;
  const { solvable, solution } = solve(state, target, { required });
  if (!solvable) return null;
  // Candidatas: las piezas que una solución elimina (en el orden del tablero); se confirma
  // cada una con el solucionador antes de recomendarla. Una pareja vinculada se evalúa una vez.
  const locked = lockedIds(state, required);
  const tried = new Set();
  for (const id of solution) {
    if (tried.has(id) || locked.has(id)) continue;
    for (const g of removalGroup(state, id)) tried.add(g);
    if (solvableAfterRemoving(state, target, id, required)) return id;
  }
  return null;
}

/**
 * Protección: una pieza necesaria en todas las soluciones válidas del estado (si se
 * elimina, ya no se puede completar la figura), o null si no existe ninguna. Nunca devuelve
 * una pieza ya protegida (no se gasta una carga en ella).
 * @returns {string | null}
 */
export function protectionHint(state, target, required = null) {
  const { solvable, keep } = solve(state, target, { required });
  if (!solvable) return null;
  // Una pieza necesaria en todas las soluciones está, en particular, en la encontrada. Las
  // bloqueadas (fijas o protegidas directa o indirectamente) ya no se pueden eliminar.
  const locked = lockedIds(state, required);
  const tried = new Set();
  for (const id of keep) {
    if (locked.has(id) || tried.has(id)) continue;
    for (const g of removalGroup(state, id)) tried.add(g);
    if (!solvableAfterRemoving(state, target, id, required)) return id;
  }
  return null;
}

/**
 * Pista de la habilidad indicada (`scanner` o `protection`), o null si no hay ninguna válida.
 * `required`: conjunto de piezas protegidas (o null).
 */
export function abilityHint(ability, state, target, required = null) {
  const req = required?.size ? required : null;
  if (ability === 'scanner') return scannerHint(state, target, req);
  if (ability === 'protection') return protectionHint(state, target, req);
  return null;
}
