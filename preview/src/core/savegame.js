// Partidas incompletas: conversión de una partida a datos guardables y recuperación
// segura (sin DOM ni almacenamiento).
//
// Se guarda, por nivel: el tablero actual (posición de cada pieza), las piezas eliminadas
// en orden, la instantánea anterior al último movimiento, el estado y, desde R6.1, los errores
// acumulados y las oportunidades restantes del intento.
//
// Partidas anteriores a R6.1 (sin `errors`): cada vez que se deshizo (`undos`, R3.1; ausente = 0)
// cuenta como un error, así la puntuación posible no cambia (0 → 3 ★, 1 → 2 ★, 2 o más → 1 ★), y
// las oportunidades son las que quedarían, con una como mínimo para poder seguir jugando. Una
// partida guardada en derrota se recupera como tal y la interfaz ofrece reiniciar gratis.
//
// Al recuperar, la partida se reconstruye repitiendo las
// eliminaciones desde el nivel original y se comprueba que coincide con lo guardado; así
// un dato dañado o de una versión anterior del nivel nunca produce un tablero imposible.
import { Game, MAX_CHANCES, STATUS } from './game.js?v=958748f';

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
 * protecciones ni errores, no se guarda: devuelve null. (Con un error y ningún movimiento válido
 * se guarda igualmente: salir y volver no devuelve oportunidades ni borra errores.)
 */
export function serializeGame(game) {
  const guarded = [...(game.protected ?? [])];
  const { undos, errors, chances } = game;
  if (game.status === STATUS.WON || (game.removed.length === 0 && guarded.length === 0 && undos === 0 && errors === 0)) return null;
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
    errors,
    chances,
  };
}

/**
 * Errores y oportunidades de una partida guardada, o null si no son coherentes: los tres primeros
 * errores restan una oportunidad cada uno; después solo puede haber 0 o 1 (la del anuncio).
 */
function readChances(data, undos) {
  if (data.errors === undefined) return { errors: undos, chances: Math.max(1, MAX_CHANCES - undos) }; // anterior a R6.1
  const { errors, chances } = data;
  if (!Number.isInteger(errors) || errors < 0 || !Number.isInteger(chances)) return null;
  const valid = errors < MAX_CHANCES ? chances === MAX_CHANCES - errors : chances === 0 || chances === 1;
  return valid ? { errors, chances } : null;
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
    const tries = readChances(data, undos);
    if (!tries) return { game: null, issue: 'dañado' };
    if (!isIds(data.removed) || !isIds(guarded) || (data.removed.length === 0 && guarded.length === 0 && undos === 0 && tries.errors === 0)) {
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
    game.errors = tries.errors;
    game.chances = tries.chances;
    return { game, issue: null };
  } catch {
    return { game: null, issue: 'dañado' };
  }
}

/**
 * Tablero de un intento oficial guardado (R6.2): repite sus eliminaciones. null si el reto ha
 * cambiado o los datos no son válidos (el tablero empieza de nuevo, pero no el cronómetro).
 */
export function replayAttempt(level, { fingerprint, removed }) {
  if (fingerprint !== levelFingerprint(level)) return null;
  const game = new Game(level);
  for (const id of removed) if (!game.remove(id)) return null;
  return game.status === STATUS.PLAYING ? game : null;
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
