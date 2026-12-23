// Habilidades (Escáner y Protección): desbloqueo y cargas. Solo datos y reglas, sin DOM
// ni almacenamiento.
//
// - Se desbloquean al superar el nivel UNLOCK_LEVEL (15) y se usan desde el nivel 16.
// - Al desbloquearlas se concede, una sola vez, INITIAL_CHARGES carga de cada una. También
//   a quien ya había superado el nivel 15 antes de existir las habilidades, la primera vez
//   que accede al sistema (la concesión depende del progreso, no del momento de superarlo).
// - Las cargas no se regeneran: solo bajan al usarlas y suben con una recarga
//   (anuncio recompensado en M5; en este hito, solo recargas de desarrollo en modo prueba).

export const ABILITY_IDS = Object.freeze(['scanner', 'protection']);
export const UNLOCK_LEVEL = 15;
export const INITIAL_CHARGES = 1;
export const MAX_CHARGES = 99;
export const ABILITIES_VERSION = 1;

export const emptyAbilities = () => ({ granted: false, introSeen: false, charges: { scanner: 0, protection: 0 } });

/** Estado de desarrollo del modo prueba (?level=N): en memoria, ya concedido y sin mensaje inicial. */
export const devAbilities = () => ({ granted: true, introSeen: true, charges: { scanner: INITIAL_CHARGES, protection: INITIAL_CHARGES } });

/** ¿Están desbloqueadas con este progreso? (nivel 15 superado) */
export const abilitiesUnlocked = (progress) => progress.completed >= UNLOCK_LEVEL;

/** ¿Se pueden usar en el nivel n (1..100)? Desde el nivel 16. */
export const abilitiesUsableOn = (n) => n > UNLOCK_LEVEL;

/**
 * Concede las cargas iniciales si las habilidades están desbloqueadas y aún no se habían
 * concedido. Devuelve el mismo objeto si no cambia nada (así se sabe si hay que guardar).
 */
export function grantInitialCharges(state, progress) {
  if (state.granted || !abilitiesUnlocked(progress)) return state;
  const charges = Object.fromEntries(ABILITY_IDS.map((id) => [id, Math.min(MAX_CHARGES, state.charges[id] + INITIAL_CHARGES)]));
  return { ...state, granted: true, charges };
}

/** Gasta una carga de la habilidad. Devuelve el mismo objeto si no quedaba ninguna. */
export function consumeCharge(state, id) {
  if (!ABILITY_IDS.includes(id) || state.charges[id] <= 0) return state;
  return { ...state, charges: { ...state.charges, [id]: state.charges[id] - 1 } };
}

/** Añade cargas (recarga). Preparado para el anuncio recompensado de M5. */
export function addCharges(state, id, amount = 1) {
  if (!ABILITY_IDS.includes(id) || !Number.isInteger(amount) || amount <= 0) return state;
  return { ...state, charges: { ...state.charges, [id]: Math.min(MAX_CHARGES, state.charges[id] + amount) } };
}

export const markIntroSeen = (state) => (state.introSeen ? state : { ...state, introSeen: true });

/**
 * Convierte el texto guardado en un estado válido, sin lanzar nunca. Datos ilegibles o
 * con otra forma: estado vacío e issue 'dañado' (la concesión inicial se repetiría según
 * el progreso, nunca más de una carga de cada).
 * @returns {{ abilities: ReturnType<typeof emptyAbilities>, issue: null | 'dañado' }}
 */
export function parseAbilities(text) {
  if (text === null || text === undefined || text === '') return { abilities: emptyAbilities(), issue: null };
  let data;
  try { data = JSON.parse(text); } catch { return { abilities: emptyAbilities(), issue: 'dañado' }; }
  if (!data || typeof data !== 'object' || Array.isArray(data) || typeof data.charges !== 'object' || data.charges === null) {
    return { abilities: emptyAbilities(), issue: 'dañado' };
  }
  const count = (v) => (Number.isInteger(v) ? Math.max(0, Math.min(MAX_CHARGES, v)) : 0);
  return {
    abilities: {
      granted: data.granted === true,
      introSeen: data.introSeen === true,
      charges: Object.fromEntries(ABILITY_IDS.map((id) => [id, count(data.charges[id])])),
    },
    issue: null,
  };
}

export function serializeAbilities(state) {
  return JSON.stringify({ version: ABILITIES_VERSION, granted: state.granted, introSeen: state.introSeen, charges: state.charges });
}
