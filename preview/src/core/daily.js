// Reto diario (R3.2 y R3.3), sin DOM ni almacenamiento: solo datos y reglas.
//
// Un solo reto por día (fecha local del dispositivo), de una de dos modalidades:
// - contrarreloj (R3.2), de lunes a viernes;
// - figura evolutiva (R3.3), los sábados y domingos: tres figuras en orden con el mismo
//   tablero, una estrella por figura formada (sin tiempo).
// Las dos comparten el registro: mejor resultado del día y Fragmentos sin duplicar.
//
// Contrarreloj:
// - Un reto distinto cada día, elegido del catálogo (daily-levels.js) con un recorrido que
//   alterna dificultades. Es el mismo que en R3.2 para cada día laborable, así que los
//   resultados guardados siguen correspondiendo a su reto.
// - Estrellas por tiempo según los límites del reto (por defecto 30, 60 y 90 s): 3, 2 o 1;
//   por encima del último, se supera sin estrellas.
// - Por día se guardan el mejor tiempo y la mejor puntuación. Desde R6.2, en el contrarreloj solo
//   cuenta el primer intento de cada día (intento oficial, `attempts`); los demás son de práctica
//   y no se registran. La figura evolutiva no cambia.
// - Racha (R6.2): días seguidos con al menos una estrella registrada. La actual se calcula con los
//   días guardados (también los anteriores a R6.2); la mejor se guarda además aparte.
// - Recompensa de Fragmentos (para la economía de R4, que aún no existe): 30, 20 o 10 según
//   la mejor puntuación del día. Repetir el reto nunca la duplica: si se mejora la puntuación
//   se registra solo la diferencia (p. ej., 10 y después 20 más al pasar de 1 a 3 estrellas),
//   así que un día nunca da más de 30. Cada concesión queda anotada en un registro (ledger).

import { MAX_CHANCES } from './game.js?v=26749c4';

export const DAILY_VERSION = 1;
export const DAILY_UNLOCK_LEVEL = 8; // se accede desde el menú tras superar el nivel 8 (R6.2; antes, el 15)
export const DAILY_REWARDS = Object.freeze({ 0: 0, 1: 10, 2: 20, 3: 30 });
export const DAILY_MODES = Object.freeze(['timed', 'evolution']);
export const DAILY_MAX = DAILY_REWARDS[3]; // Fragmentos como máximo por día

const DAY_RX = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Día local (AAAA-MM-DD) de una fecha. */
export function dayKey(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export const isDayKey = (key) => {
  const m = typeof key === 'string' && DAY_RX.exec(key);
  if (!m) return false;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return d.getUTCMonth() === Number(m[2]) - 1 && d.getUTCDate() === Number(m[3]);
};

/** Número de día (días desde el 1-1-1970) de una clave AAAA-MM-DD. */
export function dayNumber(key) {
  const [, y, m, d] = DAY_RX.exec(key);
  return Math.round(Date.UTC(Number(y), Number(m) - 1, Number(d)) / 86400000);
}

/** Clave AAAA-MM-DD de un número de día (inversa de dayNumber). */
export const dayFromNumber = (n) => new Date(n * 86400000).toISOString().slice(0, 10);

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

/**
 * Posición del reto del día en el catálogo. Días seguidos avanzan 7 posiciones (o el primer
 * paso primo con el tamaño), así que se alternan dificultades y se recorren todos los retos
 * antes de repetir ninguno.
 */
export function dailyIndex(key, count) {
  let step = 7;
  while (gcd(step, count) !== 1) step += 1;
  const n = dayNumber(key);
  return (((n * step) % count) + count) % count;
}

/** Día de la semana de una clave AAAA-MM-DD (0 domingo … 6 sábado). */
export function weekday(key) {
  return (((dayNumber(key) + 4) % 7) + 7) % 7; // el 1-1-1970 fue jueves
}

/** Modalidad del día (propuesta inicial): contrarreloj de lunes a viernes, figura evolutiva el fin de semana. */
export function dailyMode(key) {
  const w = weekday(key);
  return w === 0 || w === 6 ? 'evolution' : 'timed';
}

/**
 * Posición del reto evolutivo de un sábado o domingo. Se numeran solo los días de fin de
 * semana (sábado y domingo seguidos), así que dos fines de semana nunca repiten y se recorre
 * todo el catálogo antes de repetir.
 */
export function evolutionIndex(key, count) {
  const n = dayNumber(key);
  const week = Math.floor((n + 3) / 7); // semanas de lunes a domingo
  const w = 2 * week + (weekday(key) === 0 ? 1 : 0);
  let step = 3;
  while (gcd(step, count) !== 1) step += 1;
  return (((w * step) % count) + count) % count;
}

/** Reto del día: modalidad y posición en su catálogo. */
export function dailyChallenge(key, { timed, evolution }) {
  const mode = evolution > 0 ? dailyMode(key) : 'timed';
  return { mode, index: mode === 'evolution' ? evolutionIndex(key, evolution) : dailyIndex(key, timed) };
}

/** Estrellas según el tiempo (ms) y los límites del reto (segundos, de menor a mayor). */
export function starsForTime(ms, times) {
  if (!Number.isFinite(ms) || ms < 0) return 0;
  const s = ms / 1000;
  if (s <= times[0]) return 3;
  if (s <= times[1]) return 2;
  if (s <= times[2]) return 1;
  return 0;
}

export const rewardFor = (stars) => DAILY_REWARDS[stars] ?? 0;

export const emptyDaily = () => ({ days: {}, ledger: [], attempts: {}, bestStreak: 0 });

// ---------- Intento oficial del contrarreloj (R6.2) ----------
//
// `attempts[día]`: { challenge, status, ms } y, mientras está en curso, el tablero (`removed`, las
// piezas eliminadas en orden, y `fingerprint`, la huella del reto), los errores (`errors`) y si ya
// se usó el anuncio que da tres oportunidades más (`ad`; R6.2.1). Estados: 'active' (en curso;
// se puede retomar durante el mismo día), 'won', 'lost' y 'abandoned' (reiniciado).

export const ATTEMPT_STATUS = Object.freeze(['active', 'won', 'lost', 'abandoned']);

/**
 * Intento oficial de un día. Un contrarreloj superado antes de R6.2 (sin `attempts`) cuenta como
 * intento oficial realizado.
 * @returns {{ status: 'none' | 'active' | 'won' | 'lost' | 'abandoned', challenge?: string, ms?: number, removed?: string[], fingerprint?: string }}
 */
export function officialAttempt(state, day) {
  if (Object.hasOwn(state.attempts, day)) return state.attempts[day];
  const entry = state.days[day];
  return entry?.mode === 'timed' ? { status: 'won', challenge: entry.challenge, ms: entry.bestMs } : { status: 'none' };
}

const withAttempt = (state, day, attempt) => ({ ...state, attempts: { ...state.attempts, [day]: attempt } });

/** Empieza el intento oficial del día. Sin cambios si ya hay uno: nunca hay dos. */
export function beginAttempt(state, { day, challenge, fingerprint }) {
  if (officialAttempt(state, day).status !== 'none') return state;
  return withAttempt(state, day, { challenge, status: 'active', ms: 0, removed: [], fingerprint, errors: 0, ad: false });
}

/** Oportunidades que quedan en un intento: tres, y tres más si se usó su anuncio, menos los errores. */
export const attemptChances = ({ errors = 0, ad = false }) => Math.max(0, MAX_CHANCES * (ad ? 2 : 1) - errors);

/**
 * Guarda el tablero, el tiempo, los errores y el anuncio usado de un intento en curso. El tiempo y
 * los errores nunca retroceden, y el anuncio no se puede volver a usar.
 */
export function updateAttempt(state, day, { ms, removed, errors = 0, ad = false }) {
  const a = officialAttempt(state, day);
  if (a.status !== 'active') return state;
  return withAttempt(state, day, { ...a, ms: Math.max(a.ms, Math.round(ms)), removed: [...removed], errors: Math.max(a.errors ?? 0, errors), ad: Boolean(a.ad || ad) });
}

/** Termina un intento en curso ('won', 'lost' o 'abandoned'). Ya terminado, no cambia. */
export function closeAttempt(state, day, status, ms = 0) {
  const a = officialAttempt(state, day);
  if (a.status !== 'active') return state;
  return withAttempt(state, day, { challenge: a.challenge, status, ms: Math.max(a.ms, Math.round(ms)) });
}

// ---------- Rachas y semana (R6.2) ----------

const hasStar = (state, n) => (state.days[dayFromNumber(n)]?.bestStars ?? 0) > 0;

/** Racha más larga de los días registrados. */
export function longestStreak(state) {
  let best = 0;
  let run = 0;
  let last = null;
  for (const n of Object.keys(state.days).map(dayNumber).sort((a, b) => a - b)) {
    if (!hasStar(state, n)) continue;
    run = n - 1 === last ? run + 1 : 1;
    last = n;
    best = Math.max(best, run);
  }
  return best;
}

/**
 * Racha a día de hoy: días seguidos con estrella hasta hoy o, si hoy aún no hay ninguna, hasta
 * ayer (la racha sigue activa hasta que termine el día).
 * @returns {{ current: number, best: number }}
 */
export function streakOf(state, today) {
  let n = dayNumber(today);
  if (!hasStar(state, n)) n -= 1;
  let current = 0;
  while (hasStar(state, n)) { current += 1; n -= 1; }
  return { current, best: Math.max(state.bestStreak, longestStreak(state)) };
}

/**
 * Los siete días (lunes a domingo) de la semana de `today`.
 * `state`: 'star' (con estrella), 'failed' (jugado sin estrella), 'missed' (pasado sin jugar),
 * 'open' (hoy, pendiente) o 'future'.
 */
export function weekOf(state, today) {
  const now = dayNumber(today);
  const monday = now - ((weekday(today) + 6) % 7);
  return Array.from({ length: 7 }, (_, i) => {
    const n = monday + i;
    const day = dayFromNumber(n);
    const attempt = officialAttempt(state, day).status;
    const played = attempt !== 'none' && !(n === now && attempt === 'active');
    return {
      day, mode: dailyMode(day), today: n === now, stars: state.days[day]?.bestStars ?? 0,
      // Un día futuro nunca muestra resultado (R6.4), aunque lo haya: el reloj pudo retroceder.
      state: n > now ? 'future' : hasStar(state, n) ? 'star' : played ? 'failed' : n < now ? 'missed' : 'open',
    };
  });
}

/** Total de Fragmentos registrados (para R4). */
export const totalFragments = (state) => state.ledger.reduce((sum, e) => sum + e.amount, 0);

/**
 * Registra un resultado del día. Devuelve el estado nuevo (sin modificar el anterior) y qué ha
 * cambiado: mejor tiempo, mejor puntuación y Fragmentos concedidos ahora (0 si no mejora).
 * - Contrarreloj (`mode: 'timed'`, por defecto): `ms` y las estrellas del tiempo.
 * - Figura evolutiva (`mode: 'evolution'`): sin tiempo; estrellas = figuras formadas. Se
 *   registra al formar cada figura, así que salir a mitad no pierde lo conseguido.
 * Solo se concede la diferencia con lo ya concedido ese día: nunca más de 30 por día, aunque
 * ese día se hubiera jugado otro reto (p. ej., con una versión anterior).
 */
export function recordDaily(state, { day, challenge, mode = 'timed', ms, stars }) {
  const prev = state.days[day] ?? null;
  const same = Boolean(prev) && prev.challenge === challenge && prev.mode === mode;
  const timed = mode !== 'evolution';
  const bestStars = same ? Math.max(prev.bestStars, stars) : stars;
  const granted = prev?.fragments ?? 0;
  const reward = Math.max(0, rewardFor(bestStars) - granted);
  const entry = { challenge, mode: timed ? 'timed' : 'evolution' };
  if (timed) entry.bestMs = same ? Math.min(prev.bestMs, ms) : ms;
  Object.assign(entry, { bestStars, fragments: granted + reward });
  const next = {
    ...state,
    days: { ...state.days, [day]: entry },
    ledger: reward ? [...state.ledger, { day, challenge, amount: reward }] : state.ledger,
  };
  next.bestStreak = Math.max(state.bestStreak ?? 0, longestStreak(next));
  return {
    state: next,
    entry,
    reward,
    newBestTime: timed && (!same || ms < prev.bestMs),
    newBestStars: !same || stars > prev.bestStars,
    previous: same ? prev : null,
  };
}

const isMs = (v) => Number.isInteger(v) && v >= 0;
const isStars = (v) => Number.isInteger(v) && v >= 0 && v <= 3;

/**
 * Convierte cualquier valor leído en un estado válido, sin lanzar nunca. Las entradas
 * imposibles se descartan (issue 'ajustado'); un formato irreconocible, entero ('dañado').
 * La recompensa de un día nunca supera 30 (desde R3.3; en R3.2, la de su mejor puntuación,
 * pero un mismo día puede tener ya Fragmentos de otro reto).
 */
export function sanitizeDaily(raw) {
  if (raw === null || raw === undefined) return { state: emptyDaily(), issue: null };
  if (typeof raw !== 'object' || Array.isArray(raw) || typeof raw.days !== 'object' || raw.days === null
    || Array.isArray(raw.days) || !Array.isArray(raw.ledger ?? [])) {
    return { state: emptyDaily(), issue: 'dañado' };
  }
  let adjusted = false;
  const days = {};
  for (const [day, e] of Object.entries(raw.days)) {
    // Las entradas de R3.2 no tienen modalidad: son del contrarreloj.
    const mode = e && typeof e === 'object' ? (e.mode ?? 'timed') : null;
    const timed = mode === 'timed';
    const ok = isDayKey(day) && e && typeof e === 'object' && typeof e.challenge === 'string' && DAILY_MODES.includes(mode)
      && (timed ? isMs(e.bestMs) : e.bestMs === undefined || e.bestMs === null)
      && isStars(e.bestStars) && isMs(e.fragments) && e.fragments <= DAILY_MAX;
    if (ok) {
      days[day] = timed
        ? { challenge: e.challenge, mode, bestMs: e.bestMs, bestStars: e.bestStars, fragments: e.fragments }
        : { challenge: e.challenge, mode, bestStars: e.bestStars, fragments: e.fragments };
    } else adjusted = true;
  }
  const ledger = [];
  for (const e of raw.ledger ?? []) {
    const ok = e && typeof e === 'object' && isDayKey(e.day) && typeof e.challenge === 'string'
      && Number.isInteger(e.amount) && e.amount > 0 && e.amount <= 30;
    if (ok) ledger.push({ day: e.day, challenge: e.challenge, amount: e.amount });
    else adjusted = true;
  }
  // Intentos oficiales (R6.2; ausentes en los datos anteriores).
  const attempts = {};
  const rawAttempts = raw.attempts ?? {};
  if (typeof rawAttempts === 'object' && !Array.isArray(rawAttempts)) {
    for (const [day, a] of Object.entries(rawAttempts)) {
      const ok = isDayKey(day) && a && typeof a === 'object' && typeof a.challenge === 'string'
        && ATTEMPT_STATUS.includes(a.status) && isMs(a.ms);
      if (!ok) { adjusted = true; continue; }
      attempts[day] = { challenge: a.challenge, status: a.status, ms: a.ms };
      if (a.status === 'active') {
        attempts[day].removed = Array.isArray(a.removed) ? a.removed.filter((id) => typeof id === 'string') : [];
        attempts[day].fingerprint = String(a.fingerprint ?? '');
        attempts[day].errors = isMs(a.errors) ? a.errors : 0; // ausentes en R6.2: sin errores
        attempts[day].ad = a.ad === true;
      }
    }
  } else adjusted = true;
  const state = { days, ledger, attempts, bestStreak: isMs(raw.bestStreak) ? raw.bestStreak : 0 };
  state.bestStreak = Math.max(state.bestStreak, longestStreak(state)); // reconstruida con el historial
  return { state, issue: adjusted ? 'ajustado' : null };
}

export function parseDaily(text) {
  if (text === null || text === undefined || text === '') return { state: emptyDaily(), issue: null };
  try {
    return sanitizeDaily(JSON.parse(text));
  } catch {
    return { state: emptyDaily(), issue: 'dañado' };
  }
}

export const serializeDaily = (state) => JSON.stringify({
  version: DAILY_VERSION, days: state.days, ledger: state.ledger, attempts: state.attempts, bestStreak: state.bestStreak,
});

/** «0:24» (o «0:24,3» con décimas; separador decimal del idioma). */
export function formatTime(ms, { tenths = false, decimal = ',' } = {}) {
  const total = Math.max(0, Math.floor(ms / 100)); // décimas
  const minutes = Math.floor(total / 600);
  const seconds = Math.floor((total % 600) / 10);
  const base = `${minutes}:${String(seconds).padStart(2, '0')}`;
  return tenths ? `${base}${decimal}${total % 10}` : base;
}
