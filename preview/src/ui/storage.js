// Guardado del progreso en localStorage, tolerante a fallos: si el almacenamiento no
// existe, está bloqueado o lleno, el juego sigue funcionando con el progreso en memoria.
import { parseProgress, serializeProgress } from '../core/progress.js?v=26749c4';
import { DEFAULT_LANGUAGE, LANGUAGES } from './i18n.js?v=26749c4';
import { emptyAbilities, parseAbilities, serializeAbilities } from '../core/abilities.js?v=26749c4';
import { bestAfter, levelStars, parseStars, serializeStars } from '../core/stars.js?v=26749c4';
import {
  adsLeft, balance, creditAd, creditDaily, creditLevel, creditPractice, migrateWallet, parseWallet, practiceDue, purchase, refundRetired, serializeWallet, spent,
} from '../core/fragments.js?v=26749c4';
import { emptyEquipped, isOwned, parseEquipped, RETIRED_ITEMS, serializeEquipped } from '../core/cosmetics.js?v=26749c4';
import {
  beginAttempt, closeAttempt, officialAttempt, parseDaily, recordDaily, serializeDaily, streakOf, totalFragments, updateAttempt, weekOf,
} from '../core/daily.js?v=26749c4';

/**
 * Prefijo de todas las claves de localStorage. Por defecto 'shape-logic'. Una publicación
 * aparte en el mismo origen (la versión de revisión de GitHub Pages, /ShapeLogic/preview/)
 * lo cambia con <html data-storage="shape-logic-preview"> (tools/publish-pages.ps1 -Storage),
 * así que su progreso, partidas, ajustes y estrellas no se mezclan con los de la demo.
 * Sin documento (Web Worker de las pruebas): el prefijo por defecto.
 * Revisión de la tienda (?shoptest=1): el prefijo lleva «-shoptest» (p. ej.
 * shape-logic-preview-shoptest), así que su saldo, compras y progreso no tocan los reales.
 */
/**
 * Versión de entrega (<html data-release="true">, tools/publish-pages.ps1 -Release): los modos de
 * desarrollo (?shoptest, ?level, ?demo, ?daily y ?evo) no se activan. La versión de revisión y
 * el entorno local no llevan la marca y los conservan.
 */
export const RELEASE = (() => {
  try {
    return globalThis.document?.documentElement?.dataset?.release === 'true';
  } catch {
    return false;
  }
})();
export const SHOP_TEST = (() => {
  try {
    return !RELEASE && Boolean(globalThis.document) && new URLSearchParams(globalThis.location?.search ?? '').get('shoptest') === '1';
  } catch {
    return false;
  }
})();
export const STORAGE_PREFIX = (() => {
  let base = 'shape-logic';
  try {
    const value = globalThis.document?.documentElement?.dataset?.storage ?? '';
    if (/^[a-z0-9-]+$/.test(value)) base = value;
  } catch { /* prefijo por defecto */ }
  return SHOP_TEST ? `${base}-shoptest` : base;
})();
const keyOf = (name) => `${STORAGE_PREFIX}.${name}`;

export const PROGRESS_KEY = keyOf('progress');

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

export const GAMES_KEY = keyOf('games');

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

// ---------- Ajustes (audio, animaciones decorativas e idioma) ----------

export const SETTINGS_KEY = keyOf('settings');
// `decor` (R5.3): animaciones decorativas de la Prism Collection; sin el dato (ajustes
// anteriores), activadas.
export const DEFAULT_SETTINGS = Object.freeze({ music: true, sfx: true, decor: true, language: DEFAULT_LANGUAGE });

/** Validez de cada ajuste: música, efectos y animaciones son booleanos; el idioma, uno de los disponibles. */
const VALID_SETTING = {
  music: (value) => typeof value === 'boolean',
  sfx: (value) => typeof value === 'boolean',
  decor: (value) => typeof value === 'boolean',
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

export const ABILITIES_KEY = keyOf('abilities');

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

// ---------- Explicaciones de las mecánicas especiales (R2.2) ----------

export const TIPS_KEY = keyOf('tips');
export const TIP_IDS = Object.freeze(['fixed', 'colors', 'links']);

/**
 * Mecánicas especiales cuya explicación breve ya se ha visto. Se recuerda por mecánica, no
 * por nivel: quien llega a una mecánica sin haber jugado su nivel de introducción (por
 * ejemplo, tras la reorganización de la campaña) también la ve una vez. Datos ilegibles:
 * se vuelven a mostrar (sin consecuencias). Sin almacenamiento, en memoria.
 */
export function createTipsStore({ storage, key = TIPS_KEY, initial = [] }) {
  const seen = new Set(initial.filter((id) => TIP_IDS.includes(id)));
  if (storage) {
    try {
      const data = JSON.parse(storage.getItem(key) ?? 'null');
      if (data && Array.isArray(data.seen)) data.seen.filter((id) => TIP_IDS.includes(id)).forEach((id) => seen.add(id));
    } catch { /* ilegible: se vuelven a mostrar */ }
  }
  return {
    key,
    has: (id) => seen.has(id),
    seen: () => TIP_IDS.filter((id) => seen.has(id)),
    markSeen(id) {
      if (!TIP_IDS.includes(id) || seen.has(id)) return;
      seen.add(id);
      if (!storage) return;
      try { storage.setItem(key, JSON.stringify({ version: 1, seen: TIP_IDS.filter((t) => seen.has(t)) })); } catch { /* sin espacio: sigue en memoria */ }
    },
  };
}
// ---------- Estrellas (R3.1) ----------

export const STARS_KEY = keyOf('stars');

/**
 * Mejor resultado (1–3 estrellas) de cada nivel, por id de nivel. Si los datos son
 * ilegibles se guarda una copia y se empieza sin estrellas guardadas (los niveles
 * superados siguen valiendo 1 como mínimo: core/stars.js). Si el almacenamiento falla,
 * las estrellas se mantienen en memoria durante la sesión.
 * @param {{ storage: Storage | null, key?: string }} options
 */
export function createStarsStore({ storage, key = STARS_KEY }) {
  let text = null;
  let available = Boolean(storage);
  if (storage) {
    try { text = storage.getItem(key); } catch { available = false; }
  }
  const parsed = parseStars(text);
  let best = parsed.best;
  const issue = parsed.issue;
  if (issue === 'dañado' && storage) {
    try { storage.setItem(`${key}.dañado`, text); } catch { /* sin espacio: se ignora */ }
  }
  const persist = () => {
    if (!storage) return false;
    try {
      storage.setItem(key, serializeStars(best));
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
    /** Mejor resultado guardado del nivel, o 0. */
    get(levelId) { return Object.hasOwn(best, levelId) ? best[levelId] : 0; },
    /**
     * Registra un intento superado. Solo escribe si mejora el resultado guardado.
     * @returns {{ previous: number, best: number, improved: boolean }}
     */
    record(levelId, earned) {
      const previous = this.get(levelId);
      const next = bestAfter(previous, earned);
      const improved = next > previous;
      if (improved) {
        best = { ...best, [levelId]: next };
        persist();
      }
      return { previous, best: next, improved };
    },
  };
}
// ---------- Reto diario (R3.2) ----------

export const DAILY_KEY = keyOf('daily');

/**
 * Resultados del reto diario por día (mejor tiempo y mejor puntuación) y registro de los
 * Fragmentos concedidos (para R4). Datos ilegibles: copia y se empieza de cero. Si el
 * almacenamiento falla, todo sigue en memoria durante la sesión.
 * @param {{ storage: Storage | null, key?: string }} options
 */
export function createDailyStore({ storage, key = DAILY_KEY }) {
  let text = null;
  let available = Boolean(storage);
  if (storage) {
    try { text = storage.getItem(key); } catch { available = false; }
  }
  const parsed = parseDaily(text);
  let state = parsed.state;
  const issue = parsed.issue;
  if (issue === 'dañado' && storage) {
    try { storage.setItem(`${key}.dañado`, text); } catch { /* sin espacio: se ignora */ }
  }
  let lastText = text;
  // Otra pestaña puede haber empezado o terminado el intento de hoy: antes de decidir se vuelve a
  // leer lo guardado (solo se interpreta si ha cambiado).
  const refresh = () => {
    if (!storage || !available) return;
    let now;
    try { now = storage.getItem(key); } catch { return; }
    if (now === lastText) return;
    const fresh = parseDaily(now);
    if (fresh.issue === 'dañado') return;
    state = fresh.state;
    lastText = now;
  };
  const persist = () => {
    if (!storage) return false;
    try {
      const data = serializeDaily(state);
      storage.setItem(key, data);
      lastText = data;
      available = true;
      return true;
    } catch {
      available = false;
      return false;
    }
  };
  const change = (next) => {
    if (next === state) return false;
    state = next;
    persist();
    return true;
  };
  return {
    key,
    get issue() { return issue; },
    get available() { return available; },
    /** Resultado guardado de un día ({ challenge, bestMs, bestStars, fragments }) o null. */
    get(day) { return Object.hasOwn(state.days, day) ? state.days[day] : null; },
    get fragments() { return totalFragments(state); },
    get ledger() { return state.ledger; },
    /** Racha actual y mejor racha (R6.2). */
    streak(today) { return streakOf(state, today); },
    /** Los siete días de la semana de `today` (R6.2). */
    week(today) { return weekOf(state, today); },
    /** Intento oficial del contrarreloj de un día (R6.2; `status: 'none'` si no ha empezado). */
    official(day) { refresh(); return officialAttempt(state, day); },
    /** Empieza el intento oficial ({ day, challenge, fingerprint }). false si ya se gastó. */
    begin(attempt) { return change(beginAttempt(state, attempt)); },
    /** Guarda el tiempo y el tablero del intento en curso. */
    saveAttempt(day, data) { refresh(); return change(updateAttempt(state, day, data)); },
    /** Termina el intento en curso sin superarlo ('lost' o 'abandoned'). */
    endAttempt(day, status, ms) { refresh(); return change(closeAttempt(state, day, status, ms)); },
    /**
     * Supera el intento oficial en curso: lo cierra y registra su resultado en una sola escritura.
     * null si ya no estaba en curso (terminado en otra pestaña): no se registra nada.
     */
    finish(result) {
      refresh();
      if (officialAttempt(state, result.day).status !== 'active') return null;
      const out = recordDaily(closeAttempt(state, result.day, 'won', result.ms), result);
      state = out.state;
      persist();
      return out;
    },
    /** Registra un reto superado ({ day, challenge, ms, stars }). Ver core/daily.js. */
    record(result) {
      refresh();
      const out = recordDaily(state, result);
      state = out.state;
      persist();
      return out;
    },
  };
}

// ---------- Fragmentos (R4.1) ----------

export const FRAGMENTS_KEY = keyOf('fragments');

/**
 * Lo guardado antes de R4.1 que da Fragmentos, leído sin escribir nada: las estrellas de cada
 * nivel superado (con el mínimo de 1, R3.1) y los Fragmentos registrados de cada día (R3.2).
 * @param {Storage | null} storage
 * @param {{ id: string }[]} levels  la campaña
 */
export function readSavedRewards(storage, levels) {
  const read = (key) => { try { return storage?.getItem(key) ?? null; } catch { return null; } };
  const { progress } = parseProgress(read(PROGRESS_KEY), levels.length);
  const { best } = parseStars(read(STARS_KEY));
  const { state } = parseDaily(read(DAILY_KEY));
  return {
    levels: levels.map((level, i) => ({ id: level.id, stars: levelStars(best[level.id], progress, i + 1) }))
      .filter((entry) => entry.stars > 0),
    days: Object.fromEntries(Object.entries(state.days).map(([day, entry]) => [day, entry.fragments])),
  };
}

/**
 * Monedero de Fragmentos. `readOnly` (modo prueba): lee el saldo real y nunca lo escribe; las
 * recompensas del modo prueba se calculan sobre una copia en memoria (para no repetirlas en la
 * sesión), pero `balance` sigue siendo el saldo real. Datos ilegibles: copia y se empieza de
 * cero sin migrar (la migración recupera el progreso y los retos). Si el almacenamiento falla,
 * el monedero sigue en memoria durante la sesión.
 * @param {{ storage: Storage | null, key?: string, readOnly?: boolean }} options
 */
export function createFragmentStore({ storage, key = FRAGMENTS_KEY, readOnly = false }) {
  let text = null;
  let available = Boolean(storage);
  if (storage) {
    try { text = storage.getItem(key); } catch { available = false; }
  }
  const parsed = parseWallet(text);
  let wallet = parsed.wallet;
  let real = wallet; // lo que hay guardado (o se guardaría): el saldo que se muestra
  const issue = parsed.issue;
  if (issue === 'dañado' && storage && !readOnly) {
    try { storage.setItem(`${key}.dañado`, text); } catch { /* sin espacio: se ignora */ }
  }
  const persist = () => {
    if (readOnly) return false;
    real = wallet;
    if (!storage) return false;
    try {
      storage.setItem(key, serializeWallet(wallet));
      available = true;
      return true;
    } catch {
      available = false;
      return false;
    }
  };
  const apply = (out) => {
    if (out.amount) { wallet = out.wallet; persist(); }
    return out.amount;
  };
  // R5.7: devolución única de los elementos retirados (core/fragments.js). Se guarda al momento;
  // en modo prueba solo en memoria, y el saldo que se muestra ya la incluye.
  const refund = refundRetired(wallet, RETIRED_ITEMS);
  if (refund.amount) {
    wallet = refund.wallet;
    if (readOnly) real = wallet;
    persist();
  }
  return {
    key,
    readOnly,
    get issue() { return issue; },
    /** Fragmentos devueltos al cargar por elementos retirados (R5.7), y sus claves. */
    get refunded() { return refund.amount; },
    get refundedItems() { return [...refund.items]; },
    get available() { return available; },
    get balance() { return balance(real); },
    get migrated() { return wallet.migrated; },
    /** Estrellas ya pagadas de un nivel (0 si ninguna). */
    paid(levelId) { return wallet.levels[levelId] ?? 0; },
    /**
     * Migración única (ver core/fragments.js). En modo prueba se calcula en memoria y el saldo
     * que se muestra ya la incluye, pero no se guarda.
     * @returns {{ amount: number, levels: number, days: number }}
     */
    migrate(saved) {
      const out = migrateWallet(wallet, saved);
      if (wallet.migrated) return out;
      wallet = out.wallet;
      if (readOnly) real = wallet;
      persist();
      return { amount: out.amount, levels: out.levels, days: out.days };
    },
    /** Paga un nivel según su mejor resultado; devuelve los Fragmentos nuevos (0 si nada). */
    level(levelId, stars) { return apply(creditLevel(wallet, levelId, stars)); },
    /** Paga el reto de un día hasta `fragments`; devuelve los Fragmentos nuevos. */
    daily(day, fragments) { return apply(creditDaily(wallet, day, fragments)); },
    /** Práctica del contrarreloj (R6.2.1): ¿quedan por ganar sus 5 Fragmentos ese día? */
    practiceDue(day) { return practiceDue(wallet, day); },
    /** Paga la práctica superada de un día (una vez y sin recompensa oficial); devuelve los Fragmentos nuevos. */
    practice(day) { return apply(creditPractice(wallet, day)); },
    /** Anuncios de +10 que quedan ese día (R6.2). */
    adsLeft(day) { return adsLeft(wallet, day); },
    /**
     * Anuncio recompensado completado, iniciado el día `day`: +10, o 0 si ese día ya no quedan.
     * En modo prueba no cambia nada (devuelve 0).
     */
    ad(day) { return readOnly ? 0 : apply(creditAd(wallet, day)); },
    /** Fragmentos gastados en la colección (R4.2). */
    get spent() { return spent(real); },
    /** ¿Comprado? (clave «material:opal»). */
    owns(key) { return Object.hasOwn(real.purchases, key); },
    /**
     * Compra un elemento de la colección (R4.2). En modo prueba no se compra nada.
     * @returns {{ ok: boolean, reason: null | 'owned' | 'funds' | 'price' | 'test' }}
     */
    purchase(key, price) {
      if (readOnly) return { ok: false, reason: 'test' };
      const out = purchase(wallet, key, price);
      if (out.ok) { wallet = out.wallet; persist(); }
      return { ok: out.ok, reason: out.reason };
    },
  };
}

// ---------- Colección: equipamiento (R4.2) ----------

export const COSMETICS_KEY = keyOf('cosmetics');

/** Saldo inicial de la revisión de la tienda (?shoptest=1). */
export const SHOP_TEST_FRAGMENTS = 3000;

/**
 * Revisión de la tienda (?shoptest=1): la primera vez, en su almacenamiento propio
 * (STORAGE_PREFIX con «-shoptest»), deja los 100 niveles desbloqueados (99 superados: el 100
 * queda disponible) y un monedero ya migrado con 3.000 Fragmentos y sin compras. El saldo
 * inicial se registra como anuncios simulados (10 cada uno, el mismo formato del monedero),
 * de modo que comprar, equipar, recargar y ganar Fragmentos funcionan como en el juego.
 * Después no vuelve a sembrar: las compras y lo equipado se conservan al recargar.
 * @returns {boolean} si ha sembrado ahora.
 */
export function seedShopTest(storage, { levelCount, adReward }) {
  if (!storage || storage.getItem(FRAGMENTS_KEY) !== null) return false;
  storage.setItem(PROGRESS_KEY, JSON.stringify({ version: 1, completed: levelCount - 1 }));
  storage.setItem(FRAGMENTS_KEY, JSON.stringify({
    version: 1, migrated: true, levels: {}, daily: {}, ads: SHOP_TEST_FRAGMENTS / adReward, purchases: {},
  }));
  return true;
}

/**
 * Material y fondo equipados. Solo se equipa lo adquirido (`owns(clave)`, del monedero); lo que
 * deje de estarlo vuelve al original al leer. Equipar es gratis. `readOnly` (modo prueba): se
 * puede cambiar durante la sesión, pero no se guarda.
 * @param {{ storage: Storage | null, owns: (key: string) => boolean, key?: string, readOnly?: boolean }} options
 */
export function createCosmeticsStore({ storage, owns, key = COSMETICS_KEY, readOnly = false }) {
  let text = null;
  let available = Boolean(storage);
  if (storage) {
    try { text = storage.getItem(key); } catch { available = false; }
  }
  const parsed = parseEquipped(text, owns);
  let equipped = parsed.equipped;
  const issue = parsed.issue;
  if (issue === 'dañado' && storage && !readOnly) {
    try { storage.setItem(`${key}.dañado`, text); } catch { /* sin espacio: se ignora */ }
  }
  const persist = () => {
    if (readOnly || !storage) return false;
    try {
      storage.setItem(key, serializeEquipped(equipped));
      available = true;
      return true;
    } catch {
      available = false;
      return false;
    }
  };
  // R5.7: lo equipado era un material retirado; queda guardado el original (Refraction).
  if (parsed.retired) persist();
  return {
    key,
    get issue() { return issue; },
    get available() { return available; },
    get material() { return equipped.material; },
    get backdrop() { return equipped.backdrop; },
    get equipped() { return { ...equipped }; },
    /** Equipa un elemento adquirido. @returns {boolean} si se ha equipado */
    equip(kind, id) {
      if (!(kind in emptyEquipped()) || !isOwned(kind, id, owns)) return false;
      if (equipped[kind] !== id) { equipped = { ...equipped, [kind]: id }; persist(); }
      return true;
    },
  };
}
