// Iconos de las habilidades (SVG en línea, esquinas rectas, color del texto: currentColor).
const svg = (body) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">${body}</svg>`;

/** Escáner: marco de enfoque con una línea de barrido. */
export const SCAN_ICON = svg('<path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5" stroke-linecap="square"/><path d="M6 12h12" stroke-linecap="square"/>');

/** Protección: escudo. */
export const SHIELD_ICON = svg('<path d="M12 2.5l8 3v6.2c0 4.8-3.3 8.4-8 9.8-4.7-1.4-8-5-8-9.8V5.5z" stroke-linejoin="miter"/>');

export const ABILITY_ICONS = Object.freeze({ scanner: SCAN_ICON, protection: SHIELD_ICON });
