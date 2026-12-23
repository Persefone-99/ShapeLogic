// Colección de cosméticos (R4.2), sin DOM ni almacenamiento: catálogo, claves y equipamiento.
//
// Dos categorías independientes: materiales de las piezas y fondos (cada fondo con su marco de
// tablero). Los originales («Refraction») son gratuitos y siempre están adquiridos. Las compras
// se pagan con Fragmentos (core/fragments.js: `purchases`); equipar lo adquirido es gratis y
// cualquier material se combina con cualquier fondo. No hay compras con dinero real.
//
// Precios (ajuste de la segunda entrega, D-57): materiales 60–170 y fondos 90–300; la Colección
// completa cuesta 1.720. Cada compra guarda lo que se pagó (core/fragments.js, `purchases`), así
// que un cambio de precio no afecta a las compras anteriores ni al saldo.
//
// Prism Collection (R5.3): fondos animados (`animated: true`, `line: 'prism'`). Se compran y
// equipan igual que los demás; solo cambia su presentación en la tienda y que tienen capas
// decorativas animadas (css/style.css y src/ui/prism.js). Ninguno da ventajas en el juego.
//
// R5.7: los tres materiales animados (Liquid Prism, Plasma Core y Stardust) se retiran del
// catálogo y del dibujo de las piezas por su coste en móviles. Sus compras se devuelven una sola
// vez (core/fragments.js, `refundRetired`) y, si alguno estaba equipado, vuelve Refraction.

export const COSMETICS_VERSION = 1;
export const DEFAULT_MATERIAL = 'refraction';
export const DEFAULT_BACKDROP = 'refraction';

export const MATERIALS = Object.freeze([
  { id: 'refraction', name: 'Refraction', price: 0 },
  { id: 'obsidian', name: 'Obsidian', price: 60 },
  { id: 'opal', name: 'Opal', price: 110 },
  { id: 'titanium', name: 'Titanium', price: 130 },
  { id: 'hologram', name: 'Hologram', price: 150 },
  { id: 'ceramic', name: 'Ceramic', price: 170 },
].map(Object.freeze));

/** Elementos retirados (R5.7): claves de compra del monedero («material:stardust»). */
export const RETIRED_ITEMS = Object.freeze(['material:liquid-prism', 'material:plasma-core', 'material:stardust']);

export const BACKDROPS = Object.freeze([
  { id: 'refraction', name: 'Refraction', price: 0 },
  { id: 'obsidian', name: 'Obsidian Depths', price: 90 },
  { id: 'spectrum', name: 'Spectrum Veil', price: 120 },
  { id: 'aurora', name: 'Aurora Chamber', price: 150 },
  { id: 'eclipse', name: 'Eclipse', price: 190, animated: true, line: 'prism' },
  { id: 'abyss', name: 'Abyss', price: 250, animated: true, line: 'prism' },
  { id: 'fractured', name: 'Fractured Reality', price: 300, animated: true, line: 'prism' },
].map(Object.freeze));

export const CATEGORIES = Object.freeze({ material: MATERIALS, backdrop: BACKDROPS });

/** Elemento del catálogo, o null. */
export function cosmetic(kind, id) {
  return CATEGORIES[kind]?.find((item) => item.id === id) ?? null;
}

/** ¿Elemento de la Prism Collection (animado)? */
export const isAnimated = (kind, id) => cosmetic(kind, id)?.animated === true;

/** Coste de toda la Colección (R5.3: 2.090 Fragmentos; R5.7, sin los materiales retirados: 1.400; ajuste de precios de la segunda entrega: 1.720). */
export const collectionTotal = () => [...MATERIALS, ...BACKDROPS].reduce((sum, item) => sum + item.price, 0);

/** Clave de compra en el monedero: «material:opal», «backdrop:aurora». */
export const itemKey = (kind, id) => `${kind}:${id}`;

/** ¿Adquirido? Los gratuitos, siempre; los demás, si figuran entre las compras. */
export function isOwned(kind, id, owns) {
  const item = cosmetic(kind, id);
  if (!item) return false;
  return item.price === 0 || owns(itemKey(kind, id));
}

export const emptyEquipped = () => ({ material: DEFAULT_MATERIAL, backdrop: DEFAULT_BACKDROP });

/**
 * Equipamiento guardado → válido. Lo desconocido vuelve al original; con `owns`, también lo
 * que ya no figure como adquirido (p. ej., tras unos datos dañados del monedero).
 * `retired`: lo guardado era un elemento retirado (R5.7), que ya ha vuelto al original.
 * @returns {{ equipped: { material: string, backdrop: string }, issue: null | 'dañado' | 'ajustado', retired?: boolean }}
 */
export function sanitizeEquipped(raw, owns = null) {
  if (raw === null || raw === undefined) return { equipped: emptyEquipped(), issue: null };
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) || raw.version !== COSMETICS_VERSION) {
    return { equipped: emptyEquipped(), issue: 'dañado' };
  }
  const equipped = emptyEquipped();
  let adjusted = false;
  for (const kind of ['material', 'backdrop']) {
    const id = raw[kind];
    if (cosmetic(kind, id) && (!owns || isOwned(kind, id, owns))) equipped[kind] = id;
    else if (id !== undefined) adjusted = true;
  }
  const retired = ['material', 'backdrop'].some((kind) => RETIRED_ITEMS.includes(itemKey(kind, raw[kind])));
  const out = { equipped, issue: adjusted ? 'ajustado' : null };
  return retired ? { ...out, retired } : out;
}

export function parseEquipped(text, owns = null) {
  if (text === null || text === undefined || text === '') return { equipped: emptyEquipped(), issue: null };
  try {
    return sanitizeEquipped(JSON.parse(text), owns);
  } catch {
    return { equipped: emptyEquipped(), issue: 'dañado' };
  }
}

export const serializeEquipped = (equipped) => JSON.stringify({ version: COSMETICS_VERSION, ...equipped });
