// Iconos de las habilidades (SVG en línea, esquinas rectas, color del texto: currentColor).
const svg = (body) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">${body}</svg>`;

/** Escáner: marco de enfoque con una línea de barrido. */
export const SCAN_ICON = svg('<path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5" stroke-linecap="square"/><path d="M6 12h12" stroke-linecap="square"/>');

/** Protección: escudo. */
export const SHIELD_ICON = svg('<path d="M12 2.5l8 3v6.2c0 4.8-3.3 8.4-8 9.8-4.7-1.4-8-5-8-9.8V5.5z" stroke-linejoin="miter"/>');

export const ABILITY_ICONS = Object.freeze({ scanner: SCAN_ICON, protection: SHIELD_ICON });

/** Pieza fija (R2): ancla. */
export const ANCHOR_ICON = svg('<path d="M12 6v15M8 9.5h8M4.5 13.5c0 4 3.4 7 7.5 7s7.5-3 7.5-7" stroke-linecap="square"/><path d="M12 2.5l2.4 2.4L12 7.3 9.6 4.9z" fill="currentColor" stroke-linejoin="miter"/>');

/**
 * Piezas vinculadas (R2): cada pareja comparte un símbolo (rombo, círculo, triángulo, cuadrado,
 * estrella y hexágono, en este orden). Formas rellenas, distinguibles sin depender del color.
 */
const LINK_SHAPES = [
  '<path d="M12 3l9 9-9 9-9-9z"/>',
  '<circle cx="12" cy="12" r="8.5"/>',
  '<path d="M12 3.5l9.5 16.5h-19z"/>',
  '<rect x="4" y="4" width="16" height="16"/>',
  '<path d="M12 2.5l2.6 6.4 6.9.5-5.3 4.4 1.7 6.7L12 16.8l-5.9 3.7 1.7-6.7-5.3-4.4 6.9-.5z"/>',
  '<path d="M7 3.5h10l5 8.5-5 8.5H7l-5-8.5z"/>',
];
export const linkIcon = (pairIndex) => `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">${LINK_SHAPES[pairIndex % LINK_SHAPES.length]}</svg>`;

/**
 * Marcas de los colores funcionales (R2.2, accesibilidad): cada color lleva además un trazo
 * propio, así el patrón se distingue sin depender del color. Son trazos sin relleno para no
 * confundirse con los símbolos rellenos de las parejas.
 *   c (cian) anillo · m (magenta) aspa · a (ámbar) triángulo · v (verde) dos barras
 */
const COLOR_MARK_SHAPES = Object.freeze({
  c: '<circle cx="12" cy="12" r="6.5"/>',
  m: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  a: '<path d="M12 5l7.5 13h-15z" stroke-linejoin="miter"/>',
  v: '<path d="M5 9h14M5 15h14"/>',
});

export const colorMarkIcon = (c) => `<svg class="mark-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true" focusable="false">${COLOR_MARK_SHAPES[c] ?? ''}</svg>`;
/**
 * Estrella de la puntuación (R3.1): la forma es la misma ganada o no; el CSS la rellena
 * (dorada, `.is-on`) o deja solo el contorno.
 */
export const STAR_ICON = '<svg class="star-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.6l2.75 6.05 6.6.72-4.92 4.46 1.37 6.5L12 17.04l-5.8 3.29 1.37-6.5-4.92-4.46 6.6-.72z"/></svg>';

/**
 * Fragmento (R4.1): cristal tallado de Refraction (corona, pabellón, tabla y faceta central con
 * tonos cian y violeta; colores en css/style.css). Decorativo: aria-hidden.
 */
export const FRAGMENT_ICON = '<svg class="fragment-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
  + '<path class="fr-crown" d="M7 3.5h10l4.5 5.5h-19z"/><path class="fr-pavilion" d="M2.5 9h19L12 21.5z"/>'
  + '<path class="fr-core" d="M8.6 9 12 21.5 15.4 9z"/><path class="fr-table" d="M7 3.5 8.6 9h6.8L17 3.5z"/>'
  + '<path class="fr-edge" d="M7 3.5h10l4.5 5.5L12 21.5 2.5 9zM2.5 9h19"/></svg>';

/** Oportunidad (R6.1): cristal tallado; iluminado (`.is-on`) si está disponible, apagado si se ha perdido. */
export const CHANCE_ICON = '<svg class="chance-icon" viewBox="0 0 16 24" aria-hidden="true" focusable="false">'
  + '<path class="ch-body" d="M8 1.5 14.5 8v8L8 22.5 1.5 16V8z"/><path class="ch-facet" d="M8 1.5 5 9l3 13.5L11 9z"/>'
  + '<path class="ch-edge" d="M8 1.5 14.5 8v8L8 22.5 1.5 16V8zM1.5 8 5 9h6l3.5-1"/></svg>';

/** Racha (R6.2): llama tallada en facetas, como los cristales de Refraction (colores en el CSS). */
export const FLAME_ICON = '<svg class="flame-icon" viewBox="0 0 20 24" aria-hidden="true" focusable="false">'
  + '<path class="fl-body" d="M10.5 1 16.5 9l1.5 6-3 6-5 2-5-2-3-6 2-5 2.5 2z"/><path class="fl-side" d="M10.5 1 16.5 9l1.5 6-3 6-5 2 3-8z"/>'
  + '<path class="fl-core" d="M10 12.5 13 17l-3 4-3-4z"/></svg>';

/** Modalidades del reto diario (R6.4): cronómetro del contrarreloj y tres figuras encadenadas de la evolutiva. */
export const CLOCK_ICON = svg('<path d="M12 6.5l5.7 3.3v6.4L12 21.5l-5.7-5.3V9.8z" stroke-linejoin="miter"/><path d="M12 10v4.2l2.6 1.6M9.5 2.5h5M12 2.5v4M18.2 5.2l1.8 1.8" stroke-linecap="square"/>');
export const EVO_ICON = svg('<path d="M6 13.5l4 4-4 4-4-4zM18 13.5l4 4-4 4-4-4z" stroke-linejoin="miter"/><path d="M12 2l4.5 4.5L12 11 7.5 6.5z" fill="currentColor" stroke-linejoin="miter"/><path d="M8.5 10l-1.5 2M15.5 10l1.5 2"/>');

/** Récord (R6.4): copa pequeña, rellena. */
export const TROPHY_ICON = '<svg class="icon trophy-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">'
  + '<path d="M6 2.5h12V10l-3.5 4h-5L6 10z"/><path d="M10.7 14h2.6v4h-2.6zM7 18h10v3.5H7z"/>'
  + '<path d="M6 5H2.8v2.5L6.5 11M18 5h3.2v2.5L17.5 11" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';

/** Ver un anuncio (R6.4) y reintentar gratis. */
export const PLAY_ICON = '<svg class="icon play-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M6 3l15 9-15 9z"/></svg>';
export const RETRY_ICON = svg('<path d="M5 9a8 8 0 1 1-.9 5M4.5 3.5V9.5h6" stroke-linecap="square"/>');

/** Fila de 3 estrellas con las `earned` primeras encendidas (HTML, decorativo: aria-hidden). */
export const starsRow = (earned, className = 'stars') =>
  `<span class="${className}" data-stars="${earned}" aria-hidden="true">${[1, 2, 3].map((i) => `<span class="star${i <= earned ? ' is-on' : ''}">${STAR_ICON}</span>`).join('')}</span>`;

/** Prism Collection (R5.3): destello de cuatro puntas con un destello menor (cosméticos animados). */
export const SPARKLE_ICON = '<svg class="icon sparkle-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">'
  + '<path d="M10 2l1.9 6.1L18 10l-6.1 1.9L10 18l-1.9-6.1L2 10l6.1-1.9z"/><path d="M19 14l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9z"/></svg>';
