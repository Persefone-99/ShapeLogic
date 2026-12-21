// Pistas de las habilidades (sin DOM). Ambas usan el solucionador y se verifican con él.
//
// Por la propiedad del solucionador (el resultado depende solo de QUÉ piezas se eliminan),
// eliminar una pieza p mantiene alguna solución si y solo si p no está en algún conjunto de
// piezas a conservar; y p es necesaria en todas las soluciones si y solo si, al eliminarla,
// el estado deja de tener solución. Cada pista se confirma así, con el solucionador, sobre
// el estado resultante de eliminar la pieza.
import { matchesTarget, removePiece } from './rules.js';
import { solve } from './solver.js';

const solvableAfterRemoving = (state, target, id) => solve(removePiece(state, id).state, target).solvable;

/**
 * Escáner: una pieza cuya eliminación mantiene al menos una solución válida, o null si no
 * hay ninguna (estado sin solución o figura ya completada).
 * @returns {string | null}
 */
export function scannerHint(state, target) {
  if (matchesTarget(state, target)) return null;
  const { solvable, solution } = solve(state, target);
  if (!solvable) return null;
  // Candidatas: las piezas que una solución elimina (en el orden del tablero); se confirma
  // cada una con el solucionador antes de recomendarla.
  for (const id of solution) {
    if (solvableAfterRemoving(state, target, id)) return id;
  }
  return null;
}

/**
 * Protección: una pieza necesaria en todas las soluciones válidas del estado (si se
 * elimina, ya no se puede completar la figura), o null si no existe ninguna.
 * @returns {string | null}
 */
export function protectionHint(state, target) {
  const { solvable, keep } = solve(state, target);
  if (!solvable) return null;
  // Una pieza necesaria en todas las soluciones está, en particular, en la encontrada.
  for (const id of keep) {
    if (!solvableAfterRemoving(state, target, id)) return id;
  }
  return null;
}

/** Pista de la habilidad indicada (`scanner` o `protection`), o null si no hay ninguna válida. */
export function abilityHint(ability, state, target) {
  if (ability === 'scanner') return scannerHint(state, target);
  if (ability === 'protection') return protectionHint(state, target);
  return null;
}
