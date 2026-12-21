// Pistas de las habilidades (sin DOM). Ambas usan el solucionador y se verifican con él.
//
// Por la propiedad del solucionador (el resultado depende solo de QUÉ piezas se eliminan),
// eliminar una pieza p mantiene alguna solución si y solo si p no está en algún conjunto de
// piezas a conservar; y p es necesaria en todas las soluciones si y solo si, al eliminarla,
// el estado deja de tener solución. Cada pista se confirma así, con el solucionador, sobre
// el estado resultante de eliminar la pieza.
import { matchesTarget, removePiece } from './rules.js?v=a95e376';
import { solve } from './solver.js?v=a95e376';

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
  // cada una con el solucionador antes de recomendarla.
  for (const id of solution) {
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
  // Una pieza necesaria en todas las soluciones está, en particular, en la encontrada.
  for (const id of keep) {
    if (required?.has(id)) continue;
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
