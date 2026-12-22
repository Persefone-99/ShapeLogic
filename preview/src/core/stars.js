// Estrellas de la campaña (R3.1), sin DOM ni almacenamiento: solo datos y reglas.
//
// Cada intento puntúa según las veces que se ha usado Deshacer:
// - 3 estrellas: sin deshacer;
// - 2 estrellas: deshaciendo una vez;
// - 1 estrella: deshaciendo dos o más veces.
// El Escáner y la Protección no cuentan. Cancelar el anuncio de Deshacer no deshace nada, así
// que tampoco cuenta. Reiniciar empieza un intento nuevo (contador a 0). El contador del
// intento activo viaja con la partida guardada (savegame.js).
//
// Se guarda el mejor resultado de cada nivel, por id de nivel. Los niveles superados antes de
// esta actualización no tienen estrellas guardadas: valen 1 estrella como mínimo (recompensa
// por el progreso previo). Ese mínimo se aplica al leer (levelStars) y vale para cualquier
// nivel superado, así que nunca se pierde aunque los datos de estrellas falten o estén dañados.

export const STARS_VERSION = 1;
export const MAX_STARS = 3;

/** Estrellas de un intento según las veces que se ha deshecho. */
export function starsForUndos(undos) {
  const n = Number.isInteger(undos) && undos > 0 ? undos : 0;
  if (n === 0) return 3;
  if (n === 1) return 2;
  return 1;
}

const isStars = (v) => Number.isInteger(v) && v >= 1 && v <= MAX_STARS;

/**
 * Estrellas que se muestran para el nivel n (1..): el mejor resultado guardado y, si el nivel
 * está superado, al menos 1.
 * @param {number | undefined | null} best  mejor resultado guardado (o nada)
 * @param {{ completed: number }} progress
 */
export function levelStars(best, progress, n) {
  const saved = isStars(best) ? best : 0;
  const floor = n >= 1 && n <= (progress?.completed ?? 0) ? 1 : 0;
  return Math.max(saved, floor);
}

/** Total de estrellas de la campaña. bestOf(id) devuelve el mejor resultado guardado. */
export function totalStars(levels, bestOf, progress) {
  return levels.reduce((sum, level, i) => sum + levelStars(bestOf(level.id), progress, i + 1), 0);
}

export const maxStars = (levelCount) => levelCount * MAX_STARS;

/** Mejor resultado tras un intento: nunca baja. */
export const bestAfter = (previous, earned) => Math.max(isStars(previous) ? previous : 0, isStars(earned) ? earned : 0);

/**
 * Convierte cualquier valor leído en una tabla válida de mejores resultados, sin lanzar nunca.
 * Formato: { version: 1, best: { L01: 3, L02: 2, … } }. Las entradas que no son 1, 2 o 3 se
 * descartan (issue 'ajustado'); un formato irreconocible se descarta entero (issue 'dañado').
 * @returns {{ best: Record<string, number>, issue: null | 'dañado' | 'ajustado' }}
 */
export function sanitizeStars(raw) {
  if (raw === null || raw === undefined) return { best: {}, issue: null };
  const table = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw.best : undefined;
  if (!table || typeof table !== 'object' || Array.isArray(table)) return { best: {}, issue: 'dañado' };
  const best = {};
  let dropped = false;
  for (const [id, value] of Object.entries(table)) {
    if (isStars(value)) best[id] = value;
    else dropped = true;
  }
  return { best, issue: dropped ? 'ajustado' : null };
}

/** Interpreta el texto guardado (JSON). Texto vacío o ausente: sin estrellas. */
export function parseStars(text) {
  if (text === null || text === undefined || text === '') return { best: {}, issue: null };
  try {
    return sanitizeStars(JSON.parse(text));
  } catch {
    return { best: {}, issue: 'dañado' };
  }
}

export function serializeStars(best) {
  return JSON.stringify({ version: STARS_VERSION, best });
}
