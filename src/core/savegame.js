// Partidas incompletas: conversión de una partida a datos guardables y recuperación
// segura (sin DOM ni almacenamiento).
//
// Se guarda, por nivel: el tablero actual (posición de cada pieza), las piezas eliminadas
// en orden, la instantánea necesaria para deshacer el último movimiento y el estado
// (en juego o derrota). Al recuperar, la partida se reconstruye repitiendo las
// eliminaciones desde el nivel original y se comprueba que coincide con lo guardado; así
// un dato dañado o de una versión anterior del nivel nunca produce un tablero imposible.
import { Game, STATUS } from './game.js?v=a95e376';

export const SAVE_VERSION = 1;

/** Huella del diseño de un nivel: si el nivel cambia, las partidas guardadas se descartan. */
export function levelFingerprint(level) {
  const text = JSON.stringify([level.width, level.height, level.pieces.map((p) => [p.id, p.cells]), level.target.cells]);
  let h = 0x811c9dc5; // FNV-1a de 32 bits
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

const compact = (pieces) => pieces.map((p) => [p.id, p.cells.map(([x, y]) => [x, y])]);

/**
 * Datos de una partida en curso o perdida (JSON). Una partida sin movimientos o ganada
 * no se guarda: devuelve null.
 */
export function serializeGame(game) {
  const guarded = [...(game.protected ?? [])];
  if (game.status === STATUS.WON || (game.removed.length === 0 && guarded.length === 0)) return null;
  const last = game.history[game.history.length - 1] ?? null;
  return {
    version: SAVE_VERSION,
    level: game.level.id,
    fingerprint: levelFingerprint(game.level),
    status: game.status,
    removed: [...game.removed],
    pieces: compact(game.pieces),
    undo: last ? { removed: [...last.removed], pieces: compact(last.pieces), status: last.status } : null,
    protected: guarded,
  };
}

const sameJSON = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Reconstruye una partida guardada. Nunca lanza.
 * @returns {{ game: Game | null, issue: null | 'otro nivel' | 'nivel cambiado' | 'dañado' }}
 */
export function restoreGame(level, data) {
  try {
    if (!data || typeof data !== 'object' || data.version !== SAVE_VERSION) return { game: null, issue: 'dañado' };
    if (data.level !== level.id) return { game: null, issue: 'otro nivel' };
    if (data.fingerprint !== levelFingerprint(level)) return { game: null, issue: 'nivel cambiado' };
    const guarded = data.protected ?? [];
    const isIds = (list) => Array.isArray(list) && list.every((id) => typeof id === 'string');
    if (!isIds(data.removed) || !isIds(guarded) || (data.removed.length === 0 && guarded.length === 0)) {
      return { game: null, issue: 'dañado' };
    }
    const game = new Game(level);
    // Las protecciones se aplican primero: una pieza protegida nunca se ha eliminado.
    for (const id of guarded) {
      if (!game.protect(id)) return { game: null, issue: 'dañado' };
    }
    for (const id of data.removed) {
      if (!game.remove(id)) return { game: null, issue: 'dañado' }; // pieza inexistente o partida ya terminada
    }
    // Comprobaciones cruzadas con lo guardado.
    const last = game.history[game.history.length - 1];
    const undoOk = last
      ? Boolean(data.undo) && sameJSON(last.removed, data.undo.removed)
        && sameJSON(compact(last.pieces), data.undo.pieces) && last.status === data.undo.status
      : !data.undo;
    const consistent = game.status !== STATUS.WON
      && game.status === data.status
      && sameJSON(compact(game.pieces), data.pieces)
      && undoOk;
    return consistent ? { game, issue: null } : { game: null, issue: 'dañado' };
  } catch {
    return { game: null, issue: 'dañado' };
  }
}
