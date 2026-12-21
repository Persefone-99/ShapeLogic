// Progreso de la campaña (sin DOM ni almacenamiento: solo datos y reglas).
//
// Los niveles se desbloquean de forma consecutiva, así que el progreso se reduce a un
// número: `completed` = k significa que los niveles 1..k están superados. El nivel k + 1
// es el disponible y los posteriores están bloqueados. Repetir un nivel superado nunca
// reduce el progreso.

export const PROGRESS_VERSION = 1;

export const emptyProgress = () => ({ completed: 0 });

/** Estado de un nivel (1..n): 'completed', 'available' o 'locked'. */
export function levelState(progress, n) {
  if (n <= progress.completed) return 'completed';
  if (n === progress.completed + 1) return 'available';
  return 'locked';
}

export const isUnlocked = (progress, n) => n >= 1 && n <= progress.completed + 1;

export const isCampaignComplete = (progress, levelCount) => progress.completed >= levelCount;

/** Nivel con el que continuar (1..levelCount): el último desbloqueado. */
export const continueLevel = (progress, levelCount) => Math.min(progress.completed + 1, levelCount);

/**
 * Registra que se ha superado el nivel n. Solo avanza si n es el nivel disponible;
 * repetir un nivel ya superado (o uno bloqueado) deja el progreso igual.
 */
export function recordCompletion(progress, n, levelCount) {
  if (n === progress.completed + 1 && n <= levelCount) return { completed: n };
  return progress;
}

/**
 * Convierte cualquier valor leído en un progreso válido, sin lanzar nunca.
 * Acepta el formato actual ({ version: 1, completed: k }) y formatos anteriores
 * o manipulados (número, texto numérico, lista de niveles superados).
 * @returns {{ progress: { completed: number }, issue: null | 'dañado' | 'ajustado' }}
 */
export function sanitizeProgress(raw, levelCount) {
  if (raw === null || raw === undefined) return { progress: emptyProgress(), issue: null };
  let value = raw;
  if (typeof value === 'object' && !Array.isArray(value)) value = value.completed;

  let completed;
  if (Array.isArray(value)) {
    // Lista de niveles superados: solo cuenta el tramo consecutivo desde el 1.
    const done = new Set(value.filter((v) => Number.isInteger(v)));
    completed = 0;
    while (done.has(completed + 1)) completed += 1;
  } else if (typeof value === 'number' && Number.isFinite(value)) {
    completed = Math.floor(value);
  } else if (typeof value === 'string' && /^\s*\d+\s*$/.test(value)) {
    completed = Number(value);
  } else {
    return { progress: emptyProgress(), issue: 'dañado' };
  }

  if (completed < 0) return { progress: emptyProgress(), issue: 'dañado' };
  if (completed > levelCount) return { progress: { completed: levelCount }, issue: 'ajustado' };
  return { progress: { completed }, issue: null };
}

/** Interpreta el texto guardado (JSON). Texto vacío o ausente: progreso nuevo. */
export function parseProgress(text, levelCount) {
  if (text === null || text === undefined || text === '') return { progress: emptyProgress(), issue: null };
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    return { progress: emptyProgress(), issue: 'dañado' };
  }
  return sanitizeProgress(raw, levelCount);
}

export function serializeProgress(progress) {
  return JSON.stringify({ version: PROGRESS_VERSION, completed: progress.completed });
}
