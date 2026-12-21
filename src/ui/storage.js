// Guardado del progreso en localStorage, tolerante a fallos: si el almacenamiento no
// existe, está bloqueado o lleno, el juego sigue funcionando con el progreso en memoria.
import { parseProgress, serializeProgress } from '../core/progress.js?v=a95e376';
import { DEFAULT_LANGUAGE, LANGUAGES } from './i18n.js?v=a95e376';
import { emptyAbilities, parseAbilities, serializeAbilities } from '../core/abilities.js?v=a95e376';

export const PROGRESS_KEY = 'shape-logic.progress';

/** localStorage del navegador, o null si no se puede usar (p. ej. bloqueado por privacidad). */
export function browserStorage() {
  try {
    const storage = window.localStorage;
    const probe = `${PROGRESS_KEY}.probe`;
    storage.setItem(probe, '1');
    storage.removeItem(probe);
    return storage;
  } catch {
    return null;
  }
}

/** Almacenamiento en memoria con la misma interfaz (pruebas y respaldo). */
export function memoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => { data.set(k, String(v)); },
    removeItem: (k) => { data.delete(k); },
  };
}

/**
 * @param {{ storage: Storage | null, levelCount: number, key?: string, readOnly?: boolean }} options
 *   readOnly: lee el progreso pero nunca lo escribe (modo de prueba con ?level=N).
 */
export function createProgressStore({ storage, levelCount, key = PROGRESS_KEY, readOnly = false }) {
  let available = Boolean(storage);
  return {
    get available() { return available; },
    readOnly,
    key,

    /** @returns {{ progress: { completed: number }, issue: null | 'dañado' | 'ajustado' | 'sin acceso' }} */
    load() {
      if (!storage) return { ...parseProgress(null, levelCount), issue: 'sin acceso' };
      let text;
      try {
        text = storage.getItem(key);
      } catch {
        available = false;
        return { ...parseProgress(null, levelCount), issue: 'sin acceso' };
      }
      const result = parseProgress(text, levelCount);
      if (result.issue === 'dañado' && !readOnly) {
        // Se conserva una copia de lo ilegible antes de que se sobrescriba.
        try { storage.setItem(`${key}.dañado`, text); } catch { /* sin espacio: se ignora */ }
      }
      return result;
    },

    /** Guarda el progreso. Devuelve true si se ha escrito. */
    save(progress) {
      if (readOnly || !storage) return false;
      try {
        storage.setItem(key, serializeProgress(progress));
        available = true;
        return true;
      } catch {
        available = false;
        return false;
      }
    },
  };
}

export const GAMES_KEY = 'shape-logic.games';

/**
 * Partidas incompletas por nivel (id de nivel -> datos de serializeGame), en una sola
 * entrada de localStorage. Cada escritura guarda el conjunto completo. Si los datos son
 * ilegibles se descartan (con copia) y se empieza sin partidas guardadas. Si el
 * almacenamiento falla, las partidas se mantienen en memoria durante la sesión.
 * @param {{ storage: Storage | null, key?: string }} options
 */
export function createGameStore({ storage, key = GAMES_KEY }) {
  let games = {};
  let issue = null;
  let available = Boolean(storage);

  if (storage) {
    let text = null;
    try { text = storage.getItem(key); } catch { available = false; }
    if (text) {
      try {
        const data = JSON.parse(text);
        if (!data || typeof data !== 'object' || typeof data.games !== 'object' || data.games === null || Array.isArray(data.games)) {
          throw new Error('formato');
        }
        games = { ...data.games };
      } catch {
        issue = 'dañado';
        try { storage.setItem(`${key}.dañado`, text); } catch { /* sin espacio: se ignora */ }
      }
    }
  }

  const persist = () => {
    if (!storage) return false;
    try {
      storage.setItem(key, JSON.stringify({ version: 1, games }));
      available = true;
      return true;
    } catch {
      available = false;
      return false;
    }
  };

  return {
    key,
    get issue() { return issue; },
    get available() { return available; },
    /** Datos guardados de un nivel, o null. */
    get(levelId) { return Object.hasOwn(games, levelId) ? games[levelId] : null; },
    has(levelId) { return Object.hasOwn(games, levelId); },
    ids() { return Object.keys(games); },
    /** Guarda (data) o elimina (null) la partida de un nivel. */
    set(levelId, data) {
      if (data) games[levelId] = data;
      else if (Object.hasOwn(games, levelId)) delete games[levelId];
      else return true;
      return persist();
    },
  };
}

// ---------- Ajustes (audio e idioma) ----------

export const SETTINGS_KEY = 'shape-logic.settings';
export const DEFAULT_SETTINGS = Object.freeze({ music: true, sfx: true, language: DEFAULT_LANGUAGE });

/** Validez de cada ajuste: música y efectos son booleanos; el idioma, uno de los disponibles. */
const VALID_SETTING = {
  music: (value) => typeof value === 'boolean',
  sfx: (value) => typeof value === 'boolean',
  language: (value) => LANGUAGES.includes(value),
};

/** Interpreta los ajustes guardados; cualquier valor ausente o no válido toma el predeterminado. */
export function parseSettings(text) {
  let data = null;
  try { data = text == null ? null : JSON.parse(text); } catch { data = null; }
  const ok = data && typeof data === 'object' && !Array.isArray(data);
  return Object.fromEntries(Object.keys(DEFAULT_SETTINGS).map((name) =>
    [name, ok && VALID_SETTING[name](data[name]) ? data[name] : DEFAULT_SETTINGS[name]]));
}

/**
 * Preferencias del jugador (música y efectos, independientes, e idioma) en localStorage.
 * Sin almacenamiento disponible funcionan en memoria durante la sesión.
 */
export function createSettingsStore({ storage, key = SETTINGS_KEY }) {
  let current = { ...DEFAULT_SETTINGS };
  if (storage) {
    try { current = parseSettings(storage.getItem(key)); } catch { current = { ...DEFAULT_SETTINGS }; }
  }
  return {
    key,
    get() { return { ...current }; },
    /** Cambia uno o varios ajustes y los guarda. Devuelve los ajustes resultantes. */
    set(changes) {
      // Solo se aceptan valores válidos de ajustes conocidos; el resto se ignora.
      const valid = Object.fromEntries(Object.entries(changes ?? {})
        .filter(([name, value]) => Object.hasOwn(VALID_SETTING, name) && VALID_SETTING[name](value)));
      current = { ...current, ...valid };
      if (storage) {
        try { storage.setItem(key, JSON.stringify({ version: 1, ...current })); } catch { /* sin espacio */ }
      }
      return { ...current };
    },
  };
}

// ---------- Habilidades (cargas) ----------

export const ABILITIES_KEY = 'shape-logic.abilities';

/**
 * Cargas de las habilidades y si ya se concedieron las iniciales, en localStorage.
 * Sin almacenamiento (o en modo prueba, con `storage: null`) viven solo en memoria,
 * aisladas de las reales; `initial` permite empezar con un estado concreto.
 * @param {{ storage: Storage | null, key?: string, initial?: object }} options
 */
export function createAbilityStore({ storage, key = ABILITIES_KEY, initial = null }) {
  let issue = null;
  let state = initial ? { ...initial, charges: { ...initial.charges } } : emptyAbilities();
  if (storage && !initial) {
    let text = null;
    try { text = storage.getItem(key); } catch { text = null; }
    ({ abilities: state, issue } = parseAbilities(text));
    if (issue) {
      try { storage.setItem(`${key}.dañado`, text); } catch { /* sin espacio: se ignora */ }
    }
  }
  return {
    key,
    get issue() { return issue; },
    get() { return { ...state, charges: { ...state.charges } }; },
    /** Guarda el estado nuevo (si ha cambiado) y lo devuelve. */
    set(next) {
      state = { ...next, charges: { ...next.charges } };
      if (storage) {
        try { storage.setItem(key, serializeAbilities(state)); } catch { /* sin espacio: sigue en memoria */ }
      }
      return this.get();
    },
  };
}
