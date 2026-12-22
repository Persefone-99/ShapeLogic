// Partidas incompletas: conversión de una partida a datos guardables y recuperación
// segura (sin DOM ni almacenamiento).
//
// Se guarda, por nivel: el tablero actual (posición de cada pieza), las piezas eliminadas
// en orden, la instantánea necesaria para deshacer el último movimiento y el estado
// (en juego o derrota), además de las veces que se ha deshecho en el intento (estrellas,
// R3.1; ausente en partidas anteriores = 0). Al recuperar, la partida se reconstruye repitiendo las
// eliminaciones desde el nivel original y se comprueba que coincide con lo guardado; así
// un dato dañado o de una versión anterior del nivel nunca produce un tablero imposible.
import { Game, STATUS } from './game.js?v=7a68873';

export const SAVE_VERSION = 1;

/** Huella del diseño de un nivel: si el nivel cambia, las partidas guardadas se descartan. */
export function levelFingerprint(level) {
  let text = JSON.stringify([level.width, level.height, level.pieces.map((p) => [p.id, p.cells]), level.target.cells]);
  // Mecánicas de R2: solo cuentan si el nivel las usa (la huella de los niveles clásicos no
  // cambia, así que sus partidas guardadas siguen siendo válidas).
  const special = level.pieces.filter((p) => p.fixed || p.link || p.color).map((p) => [p.id, p.fixed ? 1 : 0, p.link ?? '', p.color ?? '']);
  if (special.length || level.target.colors) text += JSON.stringify([special, level.target.colors ?? null]);
  let h = 0x811c9dc5; // FNV-1a de 32 bits
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

const compact = (pieces) => pieces.map((p) => [p.id, p.cells.map(([x, y]) => [x, y])]);

/**
 * Datos de una partida en curso o perdida (JSON). Una partida ganada, o sin movimientos,
 * protecciones ni deshacer, no se guarda: devuelve null. (Si se ha deshecho hasta el
 * principio, se guarda igualmente para no perder el contador de deshacer del intento.)
 */
export function serializeGame(game) {
  const guarded = [...(game.protected ?? [])];
  const undos = game.undos ?? 0;
  if (game.status === STATUS.WON || (game.removed.length === 0 && guarded.length === 0 && undos === 0)) return null;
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
    undos,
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
    const undos = data.undos ?? 0; // partidas anteriores a R3.1: sin contador
    if (!Number.isInteger(undos) || undos < 0) return { game: null, issue: 'dañado' };
    if (!isIds(data.removed) || !isIds(guarded) || (data.removed.length === 0 && guarded.length === 0 && undos === 0)) {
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
    if (!consistent) return { game: null, issue: 'dañado' };
    game.undos = undos;
    return { game, issue: null };
  } catch {
    return { game: null, issue: 'dañado' };
  }
}

/**
 * Migración de las partidas guardadas tras reorganizar la campaña (R2.2).
 * Cada partida se guarda por id de nivel ('L09') junto con la huella del diseño:
 * - si el nivel de ese id conserva el diseño, la partida se queda donde está;
 * - si ese diseño sigue en la campaña con otro id (un nivel reutilizado que ha cambiado de
 *   posición), la partida se traslada a ese id, siempre que allí no haya ya otra y que se
 *   reconstruya sin errores;
 * - en cualquier otro caso se descarta: nunca se carga un tablero guardado sobre un diseño
 *   distinto.
 * El progreso (niveles superados) no depende de esto: es un número y se conserva tal cual.
 * @param {Record<string, any>} games  id de nivel -> datos de serializeGame
 * @returns {{ games: Record<string, any>, moved: [string, string][], dropped: string[] }}
 */
export function migrateSavedGames(games, levels) {
  const byId = new Map(levels.map((l) => [l.id, l]));
  const byPrint = new Map(levels.map((l) => [levelFingerprint(l), l]));
  const out = {};
  const moved = [];
  const dropped = [];
  const entries = Object.entries(games ?? {});
  // Primero, las que siguen en su sitio: tienen prioridad sobre las que llegan de otro id.
  for (const [id, data] of entries) {
    const level = byId.get(id);
    if (level && data?.fingerprint === levelFingerprint(level) && data.level === id) out[id] = data;
  }
  for (const [id, data] of entries) {
    if (out[id] === data) continue;
    const dest = data && typeof data === 'object' ? byPrint.get(data.fingerprint) : undefined;
    if (dest && !Object.hasOwn(out, dest.id)) {
      const next = { ...data, level: dest.id };
      if (restoreGame(dest, next).game) {
        out[dest.id] = next;
        moved.push([id, dest.id]);
        continue;
      }
    }
    dropped.push(id);
  }
  return { games: out, moved, dropped };
}
