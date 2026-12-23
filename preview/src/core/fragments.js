// Fragmentos (R4.1): la moneda virtual del juego, sin DOM ni almacenamiento.
//
// Recompensas:
// - superar un nivel por primera vez: 5 Fragmentos;
// - cada estrella adicional conseguida en ese nivel: 2 (3 estrellas = 5 + 2 + 2 = 9 por nivel);
// - reto diario: 10, 20 o 30 según el mejor resultado del día (core/daily.js);
// - anuncio recompensado voluntario: 10 (solo si se completa; al cancelar, nada), con un máximo
//   de 3 por día (R6.2). `adDays` guarda cuántos se han completado cada día junto al saldo, en la
//   misma escritura; cada anuncio cuenta para el día en que se inició.
// - práctica del contrarreloj (R6.2.1): 5, una vez al día y solo si el reto de ese día no ha dado
//   nada. Se registra aparte (`practice`), así que no se confunde ni se suma con la oficial.
// No hay compras con dinero real.
//
// Sin duplicados: el monedero no guarda un saldo suelto, sino lo ya pagado por cada nivel (en
// estrellas) y por cada día (en Fragmentos), más el número de anuncios vistos. Una recompensa
// paga solo la diferencia entre el valor nuevo y lo pagado, así que repetir un nivel o un reto
// no suma nada y mejorar solo suma lo que falta. El saldo se calcula a partir de esos registros.
//
// Migración (una sola vez, marcada con `migrated`): paga el progreso y los retos diarios ya
// guardados antes de R4.1 (niveles superados con sus estrellas, con el mínimo de 1 de R3.1, y
// los Fragmentos registrados de cada día).
//
// Compras (R4.2): `purchases` guarda lo pagado por cada elemento de la colección («material:opal»
// → 80). Lo gastado se resta del saldo en el mismo registro que lo ganado, así que nunca queda
// a medias; no se puede comprar dos veces lo mismo ni con un saldo insuficiente (nunca negativo).
//
// Elementos retirados (R5.7): su compra se quita del monedero y el saldo, que es lo ganado menos
// lo gastado, recupera exactamente lo pagado. Sin la compra no hay nada que devolver otra vez,
// y lo ganado no cambia: no se duplica ninguna recompensa.
import { MAX_STARS } from './stars.js?v=a7ebab4';
import { DAILY_MAX } from './daily.js?v=a7ebab4';

export const FRAGMENTS_VERSION = 1;
export const FIRST_CLEAR_REWARD = 5;
export const STAR_REWARD = 2;
export const AD_REWARD = 10;
export const PRACTICE_REWARD = 5;
export const ADS_PER_DAY = 3; // solo los anuncios del menú (+10); los demás no tienen límite

const isCount = (v) => Number.isInteger(v) && v >= 0;
const clampStars = (s) => (Number.isInteger(s) ? Math.min(Math.max(s, 0), MAX_STARS) : 0);

/** Fragmentos que vale un nivel con `stars` estrellas (0 si no está superado). */
export const levelValue = (stars) => {
  const s = clampStars(stars);
  return s ? FIRST_CLEAR_REWARD + STAR_REWARD * (s - 1) : 0;
};

export function emptyWallet() {
  return { version: FRAGMENTS_VERSION, migrated: false, levels: {}, daily: {}, practice: {}, ads: 0, adDays: {}, purchases: {} };
}

/** Fragmentos ganados en total (niveles, retos diarios y anuncios). */
export function earned(wallet) {
  let sum = wallet.ads * AD_REWARD;
  for (const stars of Object.values(wallet.levels)) sum += levelValue(stars);
  for (const amount of Object.values(wallet.daily)) sum += amount;
  for (const amount of Object.values(wallet.practice ?? {})) sum += amount;
  return sum;
}

/** Fragmentos gastados en la colección (R4.2). */
export const spent = (wallet) => Object.values(wallet.purchases ?? {}).reduce((sum, price) => sum + price, 0);

/** Saldo: lo ganado menos lo gastado; nunca negativo. */
export const balance = (wallet) => Math.max(0, earned(wallet) - spent(wallet));

/**
 * Compra un elemento de la colección. No se puede comprar dos veces ni sin saldo suficiente.
 * @returns {{ wallet, ok: boolean, reason: null | 'owned' | 'funds' | 'price' }}
 */
export function purchase(wallet, key, price) {
  if (!Number.isInteger(price) || price <= 0) return { wallet, ok: false, reason: 'price' };
  if (Object.hasOwn(wallet.purchases ?? {}, key)) return { wallet, ok: false, reason: 'owned' };
  if (balance(wallet) < price) return { wallet, ok: false, reason: 'funds' };
  return { wallet: { ...wallet, purchases: { ...wallet.purchases, [key]: price } }, ok: true, reason: null };
}

/**
 * Paga un nivel según su mejor resultado. Solo la diferencia con lo ya pagado.
 * @returns {{ wallet, amount: number }}
 */
export function creditLevel(wallet, levelId, stars) {
  const paid = wallet.levels[levelId] ?? 0;
  const next = Math.max(paid, clampStars(stars));
  const amount = levelValue(next) - levelValue(paid);
  if (!amount) return { wallet, amount: 0 };
  return { wallet: { ...wallet, levels: { ...wallet.levels, [levelId]: next } }, amount };
}

/**
 * Paga el reto diario de un día hasta `fragments` (lo que vale su mejor resultado, máximo 30).
 * @returns {{ wallet, amount: number }}
 */
export function creditDaily(wallet, day, fragments) {
  const paid = wallet.daily[day] ?? 0;
  const next = Math.max(paid, isCount(fragments) ? Math.min(fragments, DAILY_MAX) : 0);
  const amount = next - paid;
  if (!amount) return { wallet, amount: 0 };
  return { wallet: { ...wallet, daily: { ...wallet.daily, [day]: next } }, amount };
}

/** ¿Puede dar aún la práctica de ese día sus 5 Fragmentos? (ni pagados ya, ni recompensa oficial) */
export const practiceDue = (wallet, day) => !wallet.practice?.[day] && !wallet.daily[day];

/** Paga la práctica superada de un día, una sola vez. */
export function creditPractice(wallet, day) {
  if (!practiceDue(wallet, day)) return { wallet, amount: 0 };
  return { wallet: { ...wallet, practice: { ...wallet.practice, [day]: PRACTICE_REWARD } }, amount: PRACTICE_REWARD };
}

/** Anuncios de +10 que quedan un día (0 a ADS_PER_DAY). */
export const adsLeft = (wallet, day) => Math.max(0, ADS_PER_DAY - (wallet.adDays?.[day] ?? 0));

/**
 * Un anuncio recompensado completado, iniciado el día `day`; nada si ese día ya no quedan. Sin
 * día (saldos de prueba), no cuenta para el límite.
 */
export function creditAd(wallet, day = null) {
  if (day === null) return { wallet: { ...wallet, ads: wallet.ads + 1 }, amount: AD_REWARD };
  if (!adsLeft(wallet, day)) return { wallet, amount: 0 };
  const adDays = { ...wallet.adDays, [day]: (wallet.adDays?.[day] ?? 0) + 1 };
  return { wallet: { ...wallet, ads: wallet.ads + 1, adDays }, amount: AD_REWARD };
}

/**
 * Migración única desde los datos guardados antes de R4.1.
 * @param {{ levels: { id: string, stars: number }[], days: Record<string, number> }} saved
 *   estrellas de cada nivel (con el mínimo de 1 de los superados) y Fragmentos de cada día
 * @returns {{ wallet, amount: number, levels: number, days: number }}
 */
export function migrateWallet(wallet, saved) {
  if (wallet.migrated) return { wallet, amount: 0, levels: 0, days: 0 };
  let w = wallet;
  let amount = 0;
  let levels = 0;
  let days = 0;
  for (const { id, stars } of saved.levels) {
    const out = creditLevel(w, id, stars);
    if (out.amount) levels++;
    amount += out.amount;
    w = out.wallet;
  }
  for (const [day, fragments] of Object.entries(saved.days)) {
    const out = creditDaily(w, day, fragments);
    if (out.amount) days++;
    amount += out.amount;
    w = out.wallet;
  }
  return { wallet: { ...w, migrated: true }, amount, levels, days };
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const PURCHASE_KEY = /^(material|backdrop):[a-z][a-z-]*$/;

/**
 * Devuelve las compras de elementos retirados (R5.7), una sola vez.
 * @param {string[]} keys claves de compra retiradas («material:stardust»)
 * @returns {{ wallet: object, amount: number, items: string[] }} Fragmentos devueltos y claves
 */
export function refundRetired(wallet, keys) {
  const items = keys.filter((key) => Object.hasOwn(wallet.purchases ?? {}, key));
  if (!items.length) return { wallet, amount: 0, items };
  const purchases = { ...wallet.purchases };
  let amount = 0;
  for (const key of items) {
    amount += purchases[key];
    delete purchases[key];
  }
  return { wallet: { ...wallet, purchases }, amount, items };
}

/**
 * Convierte cualquier valor leído en un monedero válido, sin lanzar nunca. Las entradas no
 * válidas se descartan (issue 'ajustado'); un formato irreconocible, entero (issue 'dañado':
 * se empieza de cero sin migrar, así que la migración recupera el progreso y los retos).
 */
export function sanitizeWallet(raw) {
  if (raw === null || raw === undefined) return { wallet: emptyWallet(), issue: null };
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) || raw.version !== FRAGMENTS_VERSION
    || !raw.levels || typeof raw.levels !== 'object' || Array.isArray(raw.levels)
    || !raw.daily || typeof raw.daily !== 'object' || Array.isArray(raw.daily)) {
    return { wallet: emptyWallet(), issue: 'dañado' };
  }
  let dropped = false;
  const levels = {};
  for (const [id, stars] of Object.entries(raw.levels)) {
    if (Number.isInteger(stars) && stars >= 1 && stars <= MAX_STARS) levels[id] = stars;
    else dropped = true;
  }
  const daily = {};
  for (const [day, amount] of Object.entries(raw.daily)) {
    if (DAY.test(day) && Number.isInteger(amount) && amount >= 1 && amount <= DAILY_MAX) daily[day] = amount;
    else dropped = true;
  }
  // Prácticas pagadas (R6.2.1; los monederos anteriores no las tienen).
  const practice = {};
  const rawPractice = raw.practice ?? {};
  if (typeof rawPractice === 'object' && !Array.isArray(rawPractice)) {
    for (const [day, amount] of Object.entries(rawPractice)) {
      if (DAY.test(day) && amount === PRACTICE_REWARD) practice[day] = amount;
      else dropped = true;
    }
  } else dropped = true;
  const ads = isCount(raw.ads) ? raw.ads : (dropped = true, 0);
  // Anuncios por día (R6.2; los monederos anteriores no los tienen: su saldo no cambia).
  const adDays = {};
  const rawAdDays = raw.adDays ?? {};
  if (typeof rawAdDays === 'object' && !Array.isArray(rawAdDays)) {
    for (const [day, n] of Object.entries(rawAdDays)) {
      if (DAY.test(day) && isCount(n)) adDays[day] = Math.min(n, ADS_PER_DAY);
      else dropped = true;
    }
  } else dropped = true;
  const migrated = raw.migrated === true;
  // Compras (R4.2; los monederos de R4.1 no las tienen). Una compra que deje el saldo en
  // negativo (datos alterados) se descarta, de la más reciente a la más antigua.
  const purchases = {};
  const rawPurchases = raw.purchases ?? {};
  if (rawPurchases && typeof rawPurchases === 'object' && !Array.isArray(rawPurchases)) {
    for (const [key, price] of Object.entries(rawPurchases)) {
      if (PURCHASE_KEY.test(key) && Number.isInteger(price) && price > 0) purchases[key] = price;
      else dropped = true;
    }
  } else dropped = true;
  const wallet = { version: FRAGMENTS_VERSION, migrated, levels, daily, practice, ads, adDays, purchases };
  for (const key of Object.keys(purchases).reverse()) {
    if (earned(wallet) - spent(wallet) >= 0) break;
    delete purchases[key];
    dropped = true;
  }
  return { wallet, issue: dropped ? 'ajustado' : null };
}

export function parseWallet(text) {
  if (text === null || text === undefined || text === '') return { wallet: emptyWallet(), issue: null };
  try {
    return sanitizeWallet(JSON.parse(text));
  } catch {
    return { wallet: emptyWallet(), issue: 'dañado' };
  }
}

export const serializeWallet = (wallet) => JSON.stringify(wallet);
