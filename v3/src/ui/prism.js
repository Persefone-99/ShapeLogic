// Identidad visual Prism (M4.3): recursos gráficos generados en el navegador, sin imágenes
// ni fuentes externas.
//  - PRISM_DEFS: degradados y tramas SVG compartidos por las piezas, la figura y el logotipo.
//  - LOGO_SVG: logotipo original «SHAPE LOGIC» con letras de trazos rectos y chaflanes.
//  - attachBackdrop(): fondo grafito con detalles prismáticos dibujado en un Canvas (una sola
//    vez por tamaño de ventana: no consume nada durante la partida).

/** Espectro prismático (cian → violeta → magenta → ámbar). */
export const SPECTRUM = ['#4de8ff', '#6f8dff', '#b27bff', '#ff5fd2', '#ffc94d'];

const stops = (colors, opacity = 1) => colors
  .map((c, i) => `<stop offset="${(i / (colors.length - 1)).toFixed(3)}" stop-color="${c}" stop-opacity="${opacity}"/>`)
  .join('');

// Letras del logotipo en una cuadrícula de 4 × 6 (trazos rectos, esquinas en chaflán).
const GLYPHS = {
  S: { w: 4, d: 'M4 0H1L0 1V3H4V5L3 6H0' },
  H: { w: 4, d: 'M0 0V6M4 0V6M0 3H4' },
  A: { w: 4, d: 'M0 6V1L1 0H3L4 1V6M0 3.4H4' },
  P: { w: 4, d: 'M0 6V0H3L4 1V2.4L3 3.4H0' },
  E: { w: 4, d: 'M4 0H0V6H4M0 3H3.2' },
  L: { w: 3.6, d: 'M0 0V6H3.6' },
  O: { w: 4, d: 'M1 0H3L4 1V5L3 6H1L0 5V1Z' },
  G: { w: 4, d: 'M4 1L3 0H1L0 1V5L1 6H3L4 5V3.2H2.2' },
  I: { w: 0, d: 'M0 0V6' },
  C: { w: 4, d: 'M4 0H1L0 1V5L1 6H4' },
};
const LETTER_GAP = 1.5;

/** Desplaza en horizontal un trazado de órdenes absolutas M, L, H, V y Z (sin transform: así el
 *  degradado del logotipo recorre todas las letras en el mismo sistema de coordenadas). */
function shiftPath(d, dx) {
  return d.replace(/([MLHV])([^MLHVZ]*)/g, (_, cmd, args) => {
    const n = args.trim().split(/[\s,]+/).filter(Boolean).map(Number);
    if (cmd === 'V') return cmd + n.join(' ');
    if (cmd === 'H') return cmd + n.map((v) => +(v + dx).toFixed(2)).join(' ');
    return cmd + n.map((v, i) => (i % 2 ? v : +(v + dx).toFixed(2))).join(' ');
  });
}
const WORD_GAP = 3.2;

function buildLogo(text) {
  let x = 0;
  const parts = [];
  for (const [i, ch] of [...text].entries()) {
    if (ch === ' ') { x += WORD_GAP - LETTER_GAP; continue; }
    const g = GLYPHS[ch];
    if (i > 0) x += LETTER_GAP;
    parts.push(`<path d="${shiftPath(g.d, x)}"/>`);
    x += g.w;
  }
  const width = x;
  const pad = 0.9;
  const paths = parts.join('');
  // Sin espacios entre etiquetas: el SVG no aporta texto al título (textContent).
  return `<svg class="logo-svg" viewBox="${-pad} ${-pad} ${(width + 2 * pad).toFixed(2)} ${6 + 2 * pad}" aria-hidden="true" focusable="false">`
    + `<defs><linearGradient id="logo-prism" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${width.toFixed(2)}" y2="6">${stops(SPECTRUM)}</linearGradient></defs>`
    + `<g class="logo-glow">${paths}</g><g class="logo-core">${paths}</g><g class="logo-hi">${paths}</g></svg>`;
}

export const LOGO_SVG = buildLogo('SHAPE LOGIC');

/**
 * Texturas de los materiales de las piezas (R4.2), en blanco y negro para servir a cualquier
 * color (el color sigue siendo el de la pieza: los colores funcionales no cambian). Las tramas
 * usan casillas como unidad (las piezas se dibujan con una casilla por unidad del viewBox), así
 * que se ven igual en todas las piezas y tamaños. Son SVG estáticos: sin filtros ni animaciones.
 */
const MATERIAL_DEFS = ''
  // Obsidian: facetas de cristal volcánico (planos de luz y sombra, con aristas finas).
  + '<pattern id="mat-facets" patternUnits="userSpaceOnUse" width="3" height="3">'
  + '<path d="M0 0H3L1.1 0.8Z" fill="#fff" fill-opacity="0.11"/>'
  + '<path d="M3 0V3L2.2 1.9Z" fill="#000" fill-opacity="0.5"/>'
  + '<path d="M3 0L2.2 1.9L1.1 0.8Z" fill="#fff" fill-opacity="0.04"/>'
  + '<path d="M3 3H0L0.8 2.4Z" fill="#000" fill-opacity="0.35"/>'
  + '<path d="M3 3L0.8 2.4L2.2 1.9Z" fill="#fff" fill-opacity="0.07"/>'
  + '<path d="M0 3V0L1.1 0.8L0.8 2.4Z" fill="#000" fill-opacity="0.22"/>'
  + '<path d="M1.1 0.8L2.2 1.9L0.8 2.4Z" fill="#fff" fill-opacity="0.15"/>'
  + '<path d="M0 0L1.1 0.8L2.2 1.9L3 3M1.1 0.8L0.8 2.4L2.2 1.9L3 0M0.8 2.4L0 3" fill="none" stroke="#fff" stroke-opacity="0.38" stroke-width="0.03"/>'
  + '</pattern>'
  // Opal: nácar iridiscente (degradado de varios colores) con destellos de fuego.
  + '<linearGradient id="mat-opal-irid" x1="0" y1="0" x2="1" y2="1">'
  + '<stop offset="0" stop-color="#ffb8ea"/><stop offset="0.22" stop-color="#a9f1ff"/>'
  + '<stop offset="0.45" stop-color="#fff0b0"/><stop offset="0.68" stop-color="#b8ffdc"/>'
  + '<stop offset="0.86" stop-color="#cdb8ff"/><stop offset="1" stop-color="#ffb8ea"/>'
  + '</linearGradient>'
  + '<radialGradient id="mat-opal-glow-a"><stop offset="0" stop-color="#ff8fe0" stop-opacity="0.55"/><stop offset="1" stop-color="#ff8fe0" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="mat-opal-glow-b"><stop offset="0" stop-color="#6fefff" stop-opacity="0.55"/><stop offset="1" stop-color="#6fefff" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="mat-opal-glow-c"><stop offset="0" stop-color="#ffe27a" stop-opacity="0.5"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient>'
  + '<radialGradient id="mat-opal-glow-d"><stop offset="0" stop-color="#8dffc4" stop-opacity="0.5"/><stop offset="1" stop-color="#8dffc4" stop-opacity="0"/></radialGradient>'
  + '<pattern id="mat-opal-flecks" patternUnits="userSpaceOnUse" width="1.6" height="1.6" patternTransform="rotate(-28)">'
  + '<ellipse cx="0.35" cy="0.3" rx="0.42" ry="0.2" fill="url(#mat-opal-glow-a)"/>'
  + '<ellipse cx="1.2" cy="0.55" rx="0.38" ry="0.22" fill="url(#mat-opal-glow-b)"/>'
  + '<ellipse cx="0.6" cy="1.1" rx="0.45" ry="0.2" fill="url(#mat-opal-glow-c)"/>'
  + '<ellipse cx="1.45" cy="1.4" rx="0.35" ry="0.2" fill="url(#mat-opal-glow-d)"/>'
  + '<ellipse cx="0" cy="1.45" rx="0.3" ry="0.16" fill="url(#mat-opal-glow-b)"/>'
  + '<ellipse cx="0.95" cy="0.1" rx="0.08" ry="0.025" fill="#fff" fill-opacity="0.75"/>'
  + '<ellipse cx="0.25" cy="0.8" rx="0.06" ry="0.02" fill="#fff" fill-opacity="0.6"/>'
  + '</pattern>'
  // Titanium: metal cepillado (vetas finas en diagonal) y reflejos satinados en bandas.
  + '<pattern id="mat-brushed" patternUnits="userSpaceOnUse" width="0.21" height="1" patternTransform="rotate(-24)">'
  + '<rect x="0" width="0.012" height="1" fill="#fff" fill-opacity="0.2"/>'
  + '<rect x="0.045" width="0.008" height="1" fill="#000" fill-opacity="0.22"/>'
  + '<rect x="0.09" width="0.016" height="1" fill="#fff" fill-opacity="0.11"/>'
  + '<rect x="0.14" width="0.007" height="1" fill="#fff" fill-opacity="0.24"/>'
  + '<rect x="0.17" width="0.012" height="1" fill="#000" fill-opacity="0.15"/>'
  + '</pattern>'
  + '<linearGradient id="mat-satin" x1="0" y1="0" x2="1" y2="1">'
  + '<stop offset="0.1" stop-color="#fff" stop-opacity="0"/><stop offset="0.24" stop-color="#fff" stop-opacity="0.34"/>'
  + '<stop offset="0.36" stop-color="#fff" stop-opacity="0"/><stop offset="0.52" stop-color="#000" stop-opacity="0.16"/>'
  + '<stop offset="0.66" stop-color="#fff" stop-opacity="0"/><stop offset="0.78" stop-color="#fff" stop-opacity="0.26"/>'
  + '<stop offset="0.9" stop-color="#fff" stop-opacity="0"/>'
  + '</linearGradient>'
  // Hologram: líneas de escaneo luminosas y trazos de datos.
  + '<pattern id="mat-scan" patternUnits="userSpaceOnUse" width="1" height="0.125">'
  + '<rect width="1" height="0.034" fill="#fff" fill-opacity="0.75"/></pattern>'
  + '<pattern id="mat-holo-dash" patternUnits="userSpaceOnUse" width="1" height="1">'
  + '<rect x="0.14" y="0.12" width="0.24" height="0.028" fill="#fff" fill-opacity="0.95"/>'
  + '<rect x="0.58" y="0.495" width="0.16" height="0.028" fill="#fff" fill-opacity="0.8"/>'
  + '<rect x="0.26" y="0.745" width="0.1" height="0.028" fill="#fff" fill-opacity="0.7"/>'
  + '</pattern>'
  // Ceramic: esmalte brillante (reflejo blanco nítido arriba a la izquierda).
  + '<linearGradient id="mat-glaze" x1="0" y1="0" x2="1" y2="1">'
  + '<stop offset="0" stop-color="#fff" stop-opacity="0.85"/><stop offset="0.07" stop-color="#fff" stop-opacity="0.5"/>'
  + '<stop offset="0.12" stop-color="#fff" stop-opacity="0"/><stop offset="0.86" stop-color="#000" stop-opacity="0"/>'
  + '<stop offset="1" stop-color="#000" stop-opacity="0.18"/>'
  + '</linearGradient>'
  // Piezas fijas en materiales claros: escarcha en dos tonos (se ve sobre cuerpos claros u opacos).
  + '<pattern id="pz-frost-2" patternUnits="userSpaceOnUse" width="0.22" height="0.22" patternTransform="rotate(45)">'
  + '<rect width="0.07" height="0.22" fill="#fff" fill-opacity="0.5"/><rect x="0.07" width="0.035" height="0.22" fill="#0b0e1c" fill-opacity="0.35"/></pattern>';

/**
 * Definiciones compartidas (un solo elemento oculto): degradados de las piezas de cristal
 * (sombreado, brillo superior, bisel iluminado y reflejo, en blanco y negro para servir a cualquier
 * color) y la trama del holograma.
 */
export const PRISM_DEFS = '<svg class="prism-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>'
  + '<linearGradient id="pz-body" x1="0" y1="0" x2="1" y2="1">'
  + '<stop offset="0" stop-color="#fff" stop-opacity="0.2"/><stop offset="0.45" stop-color="#fff" stop-opacity="0.02"/>'
  + '<stop offset="0.7" stop-color="#000" stop-opacity="0.05"/><stop offset="1" stop-color="#000" stop-opacity="0.42"/>'
  + '</linearGradient>'
  + '<linearGradient id="pz-gloss" x1="0" y1="0" x2="0" y2="1">'
  + '<stop offset="0" stop-color="#fff" stop-opacity="0.24"/><stop offset="0.42" stop-color="#fff" stop-opacity="0.05"/>'
  + '<stop offset="0.43" stop-color="#fff" stop-opacity="0"/>'
  + '</linearGradient>'
  + '<linearGradient id="pz-bevel" x1="0" y1="0" x2="1" y2="1">'
  + '<stop offset="0" stop-color="#fff" stop-opacity="0.55"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.12"/>'
  + '<stop offset="0.5" stop-color="#000" stop-opacity="0.1"/><stop offset="1" stop-color="#000" stop-opacity="0.45"/>'
  + '</linearGradient>'
  + '<linearGradient id="pz-sheen" x1="0" y1="0" x2="1" y2="1">'
  + '<stop offset="0.12" stop-color="#fff" stop-opacity="0"/><stop offset="0.2" stop-color="#fff" stop-opacity="0.26"/>'
  + '<stop offset="0.25" stop-color="#fff" stop-opacity="0"/><stop offset="0.31" stop-color="#fff" stop-opacity="0.1"/>'
  + '<stop offset="0.34" stop-color="#fff" stop-opacity="0"/>'
  + '</linearGradient>'
  + '<pattern id="holo-scan" patternUnits="userSpaceOnUse" width="1" height="0.16">'
  + '<rect width="1" height="0.05" fill="#c4f7ff" fill-opacity="0.32"/></pattern>'
  // Piezas fijas (R2): escarcha cristalina en diagonal (unidades: casillas de la pieza).
  + '<pattern id="pz-frost" patternUnits="userSpaceOnUse" width="0.22" height="0.22" patternTransform="rotate(45)">'
  + '<rect width="0.07" height="0.22" fill="#fff" fill-opacity="0.22"/></pattern>'
  + '<linearGradient id="holo-body" x1="0" y1="0" x2="0" y2="1">'
  + '<stop offset="0" stop-color="#bdf6ff" stop-opacity="0.36"/><stop offset="1" stop-color="#4de8ff" stop-opacity="0.14"/>'
  + '</linearGradient>'
  + MATERIAL_DEFS
  + '</defs></svg>';

// ---------- Fondo «Refraction» ----------

/** Generador pseudoaleatorio con semilla: el fondo es siempre el mismo. */
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LIGHTS = ['#4de8ff', '#6f8dff', '#b27bff', '#ff5fd2', '#ffc94d'];

/**
 * Facetas de cristal en los bordes, en coordenadas relativas (0–1): vértices, color de la luz
 * que entra por el primer vértice e intensidad. Grandes y pocas, como placas de cristal; el
 * centro queda libre.
 */
const FACETS = [
  // Esquina superior izquierda (luz cian intensa).
  { pts: [[0, 0], [0.62, 0], [0, 0.24]], light: '#4de8ff', a: 0.3 },
  { pts: [[0, 0.1], [0.3, 0.13], [0, 0.42]], light: '#6f8dff', a: 0.18 },
  { pts: [[0.18, 0], [0.5, 0.09], [0.62, 0]], light: '#b27bff', a: 0.16 },
  // Esquina superior derecha (dorado y violeta).
  { pts: [[1, 0], [1, 0.36], [0.5, 0]], light: '#ffc94d', a: 0.24 },
  { pts: [[1, 0.06], [0.86, 0.15], [1, 0.3]], light: '#ff5fd2', a: 0.2 },
  { pts: [[0.72, 0], [0.9, 0.1], [1, 0]], light: '#b27bff', a: 0.16 },
  // Laterales (placas estrechas).
  { pts: [[0, 0.36], [0.07, 0.52], [0, 0.7]], light: '#6f8dff', a: 0.16 },
  { pts: [[1, 0.4], [0.93, 0.56], [1, 0.74]], light: '#b27bff', a: 0.18 },
  // Esquina inferior izquierda (azul y cian).
  { pts: [[0, 1], [0, 0.66], [0.5, 1]], light: '#4de8ff', a: 0.24 },
  { pts: [[0, 0.8], [0.22, 0.9], [0.12, 1]], light: '#6f8dff', a: 0.18 },
  // Esquina inferior derecha (magenta y dorado).
  { pts: [[1, 1], [0.44, 1], [1, 0.64]], light: '#ff5fd2', a: 0.28 },
  { pts: [[1, 0.78], [0.8, 0.9], [0.86, 1]], light: '#ffc94d', a: 0.2 },
];

/** Aristas largas por las que se refracta la luz (se dibujan con dispersión de colores). */
const RAYS = [
  [[0, 0.24], [0.62, 0], 0], [[0.5, 0], [1, 0.36], 3], [[0, 0.66], [0.5, 1], 1],
  [[0.44, 1], [1, 0.64], 3], [[0, 0.42], [0.3, 0.13], 2], [[0.86, 0.15], [1, 0.3], 4],
];

/** Fondos disponibles (R4.2): el original y los de la Colección (R5.3: y la Prism Collection). */
export const BACKDROP_THEMES = Object.freeze(['refraction', 'obsidian', 'spectrum', 'aurora', 'eclipse', 'abyss', 'fractured']);

/**
 * Dibuja el fondo `theme` en un contexto 2D de w × h píxeles CSS. Todos dejan el centro oscuro
 * y despejado (la zona del tablero) y concentran la luz en los bordes. Exportado para las pruebas.
 */
export function drawBackdrop(ctx, w, h, theme = 'refraction') {
  if (theme === 'obsidian') return drawObsidianDepths(ctx, w, h);
  if (theme === 'spectrum') return drawSpectrumVeil(ctx, w, h);
  if (theme === 'aurora') return drawAuroraChamber(ctx, w, h);
  if (theme === 'eclipse') return drawEclipse(ctx, w, h);
  if (theme === 'abyss') return drawAbyss(ctx, w, h);
  if (theme === 'fractured') return drawFractured(ctx, w, h);
  return drawRefraction(ctx, w, h);
}

/**
 * «Refraction» (original): degradado oscuro con profundidad, placas de cristal facetado en los
 * bordes y refracciones de luz de colores concentradas en ellos.
 */
function drawRefraction(ctx, w, h) {
  const random = rng(7341);
  const s = Math.min(w, h);
  const cx = w / 2;
  const cy = h * 0.46;
  const P = ([x, y]) => [x * w, y * h];

  // Profundidad: azul noche en el centro, casi negro en los bordes.
  const base = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.hypot(w, h) * 0.6);
  base.addColorStop(0, '#0d1024');
  base.addColorStop(0.6, '#090b1a');
  base.addColorStop(1, '#04050b');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  // Placas de cristal: la luz entra por un vértice y se apaga hacia la arista opuesta.
  for (const { pts, light, a } of FACETS) {
    const [p0, p1, p2] = pts.map(P);
    const far = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
    const g = ctx.createLinearGradient(p0[0], p0[1], far[0], far[1]);
    g.addColorStop(0, `${light}${Math.round(a * 255).toString(16).padStart(2, '0')}`);
    g.addColorStop(0.55, `${light}${Math.round(a * 70).toString(16).padStart(2, '0')}`);
    g.addColorStop(1, `${light}00`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(...p0); ctx.lineTo(...p1); ctx.lineTo(...p2); ctx.closePath();
    ctx.fill();
    // Aristas finas del cristal, más visibles cerca de la luz.
    const e = ctx.createLinearGradient(p0[0], p0[1], far[0], far[1]);
    e.addColorStop(0, 'rgba(220, 230, 255, 0.35)');
    e.addColorStop(1, 'rgba(220, 230, 255, 0.04)');
    ctx.strokeStyle = e;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Refracción: cada arista larga descompone la luz en tres trazos paralelos del espectro.
  for (const [a, b, start] of RAYS) {
    const [x0, y0] = P(a);
    const [x1, y1] = P(b);
    const len = Math.hypot(x1 - x0, y1 - y0) || 1;
    const nx = -(y1 - y0) / len;
    const ny = (x1 - x0) / len;
    for (let k = 0; k < 3; k++) {
      const color = LIGHTS[(start + k) % LIGHTS.length];
      const off = (k - 1) * Math.max(2.5, s * 0.008);
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      const mid = 0.3 + random() * 0.4;
      g.addColorStop(0, `${color}00`);
      g.addColorStop(mid, `${color}cc`);
      g.addColorStop(1, `${color}00`);
      ctx.strokeStyle = g;
      // Halo (trazo ancho y tenue) y filo (trazo fino): sin shadowBlur, que es muy costoso.
      ctx.beginPath();
      ctx.moveTo(x0 + nx * off, y0 + ny * off);
      ctx.lineTo(x1 + nx * off, y1 + ny * off);
      ctx.globalAlpha = 0.18;
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
    // Banda ancha y suave de luz a lo largo de la arista.
    const color = LIGHTS[(start + 1) % LIGHTS.length];
    const band = ctx.createLinearGradient(x0, y0, x1, y1);
    band.addColorStop(0, `${color}00`);
    band.addColorStop(0.5, `${color}2a`);
    band.addColorStop(1, `${color}00`);
    ctx.strokeStyle = band;
    ctx.lineWidth = s * 0.05;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  }

  // Destellos en estrella donde la luz entra en el cristal.
  const flare = (x, y, r, color, alpha) => {
    ctx.globalAlpha = alpha;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    g.addColorStop(0.06, `${color}dd`);
    g.addColorStop(0.3, `${color}30`);
    g.addColorStop(1, `${color}00`);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    for (const [ang, k] of [[0.12, 1.25], [Math.PI / 2 + 0.12, 0.9], [0.9, 0.55], [-0.68, 0.5]]) {
      const lx = Math.cos(ang) * r * k;
      const ly = Math.sin(ang) * r * k;
      const ray = ctx.createLinearGradient(x - lx, y - ly, x + lx, y + ly);
      ray.addColorStop(0, 'rgba(255, 255, 255, 0)');
      ray.addColorStop(0.5, 'rgba(255, 255, 255, 0.85)');
      ray.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.strokeStyle = ray;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x - lx, y - ly); ctx.lineTo(x + lx, y + ly); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };
  flare(w * 0.17, h * 0.13, s * 0.36, '#8fe9ff', 0.75);
  flare(w * 0.93, h * 0.2, s * 0.2, '#ffc94d', 0.45);
  flare(w * 0.06, h * 0.86, s * 0.18, '#4de8ff', 0.35);
  flare(w * 0.84, h * 0.9, s * 0.24, '#ff5fd2', 0.45);
  ctx.restore();

  // El centro queda oscuro y despejado para el contenido.
  const calm = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.5);
  calm.addColorStop(0, 'rgba(7, 8, 18, 0.75)');
  calm.addColorStop(0.55, 'rgba(7, 8, 18, 0.4)');
  calm.addColorStop(1, 'rgba(7, 8, 18, 0)');
  ctx.fillStyle = calm;
  ctx.fillRect(0, 0, w, h);

  // Polvo de luz diminuto cerca de los bordes.
  for (let i = 0; i < 80; i++) {
    const x = random() * w;
    const y = random() * h;
    const edge = Math.max(Math.abs(x / w - 0.5), Math.abs(y / h - 0.5)) * 2;
    if (edge < 0.62) continue;
    ctx.fillStyle = LIGHTS[Math.floor(random() * LIGHTS.length)];
    ctx.globalAlpha = 0.15 + random() * 0.45;
    ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
  }
  ctx.globalAlpha = 1;
}

// ---------- Fondos de la Colección (R4.2) ----------

const hexA = (hex, a) => `${hex}${Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0')}`;

/** Centro oscuro y despejado (común a todos los fondos) y polvo de luz cerca de los bordes. */
function calmCentre(ctx, w, h, tint, lights, random) {
  const cx = w / 2;
  const cy = h * 0.46;
  const calm = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.5);
  calm.addColorStop(0, `rgba(${tint}, 0.8)`);
  calm.addColorStop(0.55, `rgba(${tint}, 0.42)`);
  calm.addColorStop(1, `rgba(${tint}, 0)`);
  ctx.fillStyle = calm;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const x = random() * w;
    const y = random() * h;
    const edge = Math.max(Math.abs(x / w - 0.5), Math.abs(y / h - 0.5)) * 2;
    if (edge < 0.64) continue;
    ctx.fillStyle = lights[Math.floor(random() * lights.length)];
    ctx.globalAlpha = 0.15 + random() * 0.45;
    ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
  }
  ctx.globalAlpha = 1;
}

/** Destello suave (sin shadowBlur). */
function glow(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, hexA(color, alpha));
  g.addColorStop(0.35, hexA(color, alpha * 0.35));
  g.addColorStop(1, hexA(color, 0));
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

// Obsidian Depths: esquirlas de cristal oscuro en los bordes, con filos blancos y reflejos violetas.
const SHARDS = [
  { pts: [[0, 0], [0.55, 0], [0.18, 0.2], [0, 0.3]], a: 0.9 },
  { pts: [[0.18, 0.2], [0.55, 0], [0.42, 0.1]], a: 0.6 },
  { pts: [[1, 0], [1, 0.34], [0.82, 0.12], [0.66, 0]], a: 0.85 },
  { pts: [[0, 0.42], [0.08, 0.55], [0, 0.66]], a: 0.6 },
  { pts: [[1, 0.46], [0.92, 0.6], [1, 0.72]], a: 0.6 },
  { pts: [[0, 1], [0, 0.7], [0.2, 0.86], [0.46, 1]], a: 0.9 },
  { pts: [[1, 1], [0.5, 1], [0.8, 0.86], [1, 0.62]], a: 0.9 },
  { pts: [[0.8, 0.86], [1, 0.62], [0.9, 0.78]], a: 0.55 },
];
function drawObsidianDepths(ctx, w, h) {
  const random = rng(2207);
  const P = ([x, y]) => [x * w, y * h];
  const base = ctx.createRadialGradient(w / 2, h * 0.46, 0, w / 2, h * 0.46, Math.hypot(w, h) * 0.6);
  base.addColorStop(0, '#0b0a16');
  base.addColorStop(0.65, '#07060f');
  base.addColorStop(1, '#020205');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  // Esquirlas: cuerpo de cristal oscuro con un plano de luz violeta y el filo iluminado.
  for (const { pts, a } of SHARDS) {
    const ps = pts.map(P);
    const g = ctx.createLinearGradient(...ps[0], ...ps[Math.floor(ps.length / 2)]);
    g.addColorStop(0, `rgba(78, 58, 124, ${a})`);
    g.addColorStop(0.35, `rgba(30, 22, 50, ${a})`);
    g.addColorStop(1, `rgba(8, 7, 14, ${a})`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ps.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
    ctx.closePath();
    ctx.fill();
  }
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const { pts } of SHARDS) {
    const ps = pts.map(P);
    for (let i = 0; i < ps.length; i++) {
      const [x0, y0] = ps[i];
      const [x1, y1] = ps[(i + 1) % ps.length];
      // Solo los filos interiores (no los bordes de la pantalla).
      if ((x0 === x1 && (x0 === 0 || x0 === w)) || (y0 === y1 && (y0 === 0 || y0 === h))) continue;
      const e = ctx.createLinearGradient(x0, y0, x1, y1);
      const mid = 0.25 + random() * 0.5;
      e.addColorStop(0, 'rgba(255, 255, 255, 0)');
      e.addColorStop(mid, 'rgba(236, 226, 255, 0.85)');
      e.addColorStop(1, 'rgba(178, 123, 255, 0.05)');
      ctx.strokeStyle = e;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.globalAlpha = 0.12;
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#b27bff';
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }
  const s = Math.min(w, h);
  glow(ctx, w * 0.12, h * 0.1, s * 0.34, '#b27bff', 0.32);
  glow(ctx, w * 0.9, h * 0.9, s * 0.36, '#8f5cff', 0.34);
  glow(ctx, w * 0.06, h * 0.92, s * 0.22, '#e3d8ff', 0.18);
  glow(ctx, w * 0.94, h * 0.12, s * 0.2, '#c9a6ff', 0.2);
  ctx.restore();
  calmCentre(ctx, w, h, '5, 4, 10', ['#b27bff', '#e3d8ff', '#8f5cff'], random);
}

// Spectrum Veil: velos de luz prismática que entran por dos esquinas en ondas suaves.
const VEILS = [
  { from: [-0.05, 0.3], c1: [0.2, 0.02], c2: [0.45, 0.1], to: [0.75, -0.05], start: 0 },
  { from: [-0.05, 0.42], c1: [0.12, 0.16], c2: [0.3, 0.02], to: [0.5, -0.05], start: 2 },
  { from: [1.05, 0.68], c1: [0.8, 0.98], c2: [0.55, 0.9], to: [0.25, 1.05], start: 3 },
  { from: [1.05, 0.58], c1: [0.88, 0.84], c2: [0.7, 1.0], to: [0.45, 1.05], start: 1 },
];
function drawSpectrumVeil(ctx, w, h) {
  const random = rng(4519);
  const P = ([x, y]) => [x * w, y * h];
  const base = ctx.createRadialGradient(w / 2, h * 0.46, 0, w / 2, h * 0.46, Math.hypot(w, h) * 0.6);
  base.addColorStop(0, '#0c0e22');
  base.addColorStop(0.6, '#080a18');
  base.addColorStop(1, '#04050b');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const s = Math.min(w, h);
  for (const { from, c1, c2, to, start } of VEILS) {
    const [a, b, c, d] = [from, c1, c2, to].map(P);
    // Cinco franjas del espectro, paralelas y cada vez más finas, con un halo ancho.
    for (let k = 0; k < 5; k++) {
      const color = SPECTRUM[(start + k) % SPECTRUM.length];
      const off = (k - 2) * Math.max(3, s * 0.011);
      const g = ctx.createLinearGradient(...a, ...d);
      g.addColorStop(0, hexA(color, 0));
      g.addColorStop(0.45, hexA(color, 0.9));
      g.addColorStop(1, hexA(color, 0));
      ctx.strokeStyle = g;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1] + off);
      ctx.bezierCurveTo(b[0], b[1] + off, c[0], c[1] + off, d[0], d[1] + off);
      ctx.globalAlpha = 0.14;
      ctx.lineWidth = 12;
      ctx.stroke();
      ctx.globalAlpha = 0.85;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    const band = ctx.createLinearGradient(...a, ...d);
    band.addColorStop(0, 'rgba(178, 123, 255, 0)');
    band.addColorStop(0.5, 'rgba(178, 123, 255, 0.16)');
    band.addColorStop(1, 'rgba(178, 123, 255, 0)');
    ctx.strokeStyle = band;
    ctx.globalAlpha = 1;
    ctx.lineWidth = s * 0.09;
    ctx.beginPath(); ctx.moveTo(...a); ctx.bezierCurveTo(...b, ...c, ...d); ctx.stroke();
  }
  glow(ctx, w * 0.08, h * 0.2, s * 0.3, '#4de8ff', 0.22);
  glow(ctx, w * 0.95, h * 0.85, s * 0.32, '#ff5fd2', 0.24);
  glow(ctx, w * 0.6, h * 0.02, s * 0.2, '#ffc94d', 0.16);
  ctx.restore();
  calmCentre(ctx, w, h, '7, 8, 18', SPECTRUM, random);
}

// Aurora Chamber: cortinas de aurora (verde, turquesa y violeta) arriba y su reflejo abajo, con
// placas de cristal tenues en los lados. Cada cortina es un velo suave (franja con degradado) y
// muchos pliegues verticales tenues que siguen su onda.
const CURTAINS = [
  { color: '#3dffb0', y: 0.2, amp: 0.05, freq: 1.7, phase: 0.4, alpha: 0.5, height: 0.15 },
  { color: '#4de8ff', y: 0.13, amp: 0.04, freq: 2.6, phase: 1.9, alpha: 0.32, height: 0.11 },
  { color: '#a06bff', y: 0.08, amp: 0.035, freq: 1.3, phase: 2.8, alpha: 0.4, height: 0.09 },
];
function drawAuroraChamber(ctx, w, h) {
  const random = rng(8861);
  const base = ctx.createRadialGradient(w / 2, h * 0.46, 0, w / 2, h * 0.46, Math.hypot(w, h) * 0.6);
  base.addColorStop(0, '#08141f');
  base.addColorStop(0.6, '#061019');
  base.addColorStop(1, '#03070c');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const curtain = ({ color, y, amp, freq, phase, alpha, height }, flip) => {
    const steps = 48;
    const edgeY = (t) => (y + amp * Math.sin(t * Math.PI * freq + phase) + amp * 0.4 * Math.sin(t * Math.PI * freq * 2.7 + phase * 1.3)) * h;
    const at = (yy) => (flip ? h - yy : yy);
    const len = height * h;
    // Pliegues: trazos verticales tenues, más largos y brillantes en las crestas de la onda.
    const folds = Math.round(w / 3);
    for (let i = 0; i < folds; i++) {
      const t = (i + random()) / folds;
      const x = t * w;
      const ye = edgeY(t);
      const k = 0.5 + 0.5 * Math.sin(t * Math.PI * freq * 3.1 + phase * 2);
      const l = len * (0.45 + 0.75 * k * random());
      const g = ctx.createLinearGradient(x, at(ye), x, at(ye - l));
      g.addColorStop(0, hexA(color, alpha * (0.25 + 0.45 * k)));
      g.addColorStop(0.25, hexA(color, alpha * (0.15 + 0.3 * k)));
      g.addColorStop(1, hexA(color, 0));
      ctx.strokeStyle = g;
      ctx.lineWidth = 2 + random() * 3;
      ctx.beginPath(); ctx.moveTo(x, at(ye)); ctx.lineTo(x, at(ye - l)); ctx.stroke();
    }
    // Filo inferior de la cortina: una línea de luz suave a lo largo de la onda.
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      if (i) ctx.lineTo(t * w, at(edgeY(t))); else ctx.moveTo(0, at(edgeY(0)));
    }
    ctx.strokeStyle = hexA(color, alpha * 0.18);
    ctx.lineWidth = 16;
    ctx.stroke();
    ctx.strokeStyle = hexA(color, alpha * 0.55);
    ctx.lineWidth = 1.2;
    ctx.stroke();
  };
  for (const c of CURTAINS) curtain(c, false);
  for (const c of CURTAINS) curtain({ ...c, alpha: c.alpha * 0.6, y: c.y * 0.75, height: c.height * 0.8 }, true);
  // Placas de cristal tenues en los lados (filos azulados).
  ctx.strokeStyle = 'rgba(150, 240, 255, 0.2)';
  ctx.lineWidth = 1;
  for (const pts of [[[0, 0.36], [0.14, 0.48], [0, 0.6]], [[1, 0.4], [0.86, 0.52], [1, 0.64]], [[0, 0.62], [0.07, 0.7], [0, 0.76]], [[1, 0.28], [0.93, 0.34], [1, 0.4]]]) {
    ctx.beginPath();
    pts.forEach(([x, yy], i) => (i ? ctx.lineTo(x * w, yy * h) : ctx.moveTo(x * w, yy * h)));
    ctx.stroke();
  }
  const s = Math.min(w, h);
  glow(ctx, w * 0.2, h * 0.08, s * 0.45, '#3dffb0', 0.16);
  glow(ctx, w * 0.85, h * 0.05, s * 0.35, '#a06bff', 0.16);
  glow(ctx, w * 0.8, h * 0.96, s * 0.38, '#a06bff', 0.18);
  glow(ctx, w * 0.15, h * 0.97, s * 0.3, '#3dffb0', 0.12);
  ctx.restore();
  calmCentre(ctx, w, h, '4, 10, 15', ['#3dffb0', '#4de8ff', '#a06bff'], random);
}
// ---------- Prism Collection (R5.3): fondos animados ----------
// Cada fondo tiene una base estática (Canvas, como los demás) y una o dos capas decorativas que se
// dibujan UNA sola vez en lienzos propios (paintBackdropFx). El movimiento lo hace CSS solo con
// transform y opacidad (css/style.css, «Prism Collection»): nada se vuelve a dibujar mientras se
// anima. Con las animaciones desactivadas, las capas quedan quietas (acabado estático).

/** Halo de Eclipse: centro y radio (alrededor de la zona de juego, fuera del tablero). */
const eclipseGeo = (w, h) => ({ cx: w / 2, cy: h * 0.46, r: Math.hypot(w, h) * 0.39 });

/** Eclipse: corona violeta tenue y un anillo fino alrededor de la zona de juego. */
function drawEclipse(ctx, w, h) {
  const random = rng(5113);
  const { cx, cy, r } = eclipseGeo(w, h);
  const s = Math.min(w, h);
  const base = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.hypot(w, h) * 0.6);
  base.addColorStop(0, '#0b0a1c');
  base.addColorStop(0.6, '#080716');
  base.addColorStop(1, '#030209');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const corona = ctx.createRadialGradient(cx, cy, r * 0.84, cx, cy, r * 1.25);
  corona.addColorStop(0, 'rgba(120, 90, 255, 0)');
  corona.addColorStop(0.3, 'rgba(140, 104, 255, 0.2)');
  corona.addColorStop(0.55, 'rgba(178, 123, 255, 0.08)');
  corona.addColorStop(1, 'rgba(120, 90, 255, 0)');
  ctx.fillStyle = corona;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(196, 168, 255, 0.24)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  glow(ctx, w * 0.08, h * 0.06, s * 0.42, '#6f8dff', 0.22);
  glow(ctx, w * 0.94, h * 0.95, s * 0.44, '#b27bff', 0.26);
  glow(ctx, w * 0.9, h * 0.04, s * 0.22, '#e3d8ff', 0.12);
  glow(ctx, w * 0.1, h * 0.97, s * 0.24, '#8f5cff', 0.16);
  ctx.restore();
  calmCentre(ctx, w, h, '6, 5, 15', ['#b27bff', '#6f8dff', '#e3d8ff'], random);
}

/** Arcos de luz del halo (lienzo cuadrado de lado S, centrado), con los extremos difuminados. */
function haloArcs(ctx, S, r, arcs) {
  const c = S / 2;
  ctx.globalCompositeOperation = 'lighter';
  for (const { from, len, color, core, width, alpha } of arcs) {
    const n = 72;
    for (let i = 0; i < n; i++) {
      const t0 = i / n;
      const t1 = (i + 1) / n;
      const k = Math.sin((Math.PI * (t0 + t1)) / 2) ** 1.6;
      const a0 = ((from + len * t0) * Math.PI) / 180;
      const a1 = ((from + len * t1) * Math.PI) / 180;
      ctx.beginPath(); ctx.arc(c, c, r, a0, a1 + 0.002);
      ctx.strokeStyle = hexA(color, alpha * 0.12 * k); ctx.lineWidth = width * 10; ctx.stroke();
      ctx.strokeStyle = hexA(color, alpha * 0.34 * k); ctx.lineWidth = width * 3; ctx.stroke();
      ctx.strokeStyle = hexA(core, alpha * k); ctx.lineWidth = width; ctx.stroke();
    }
  }
}

/** Abyss: profundidad turquesa con un velo de luz en los bordes superior e inferior. */
function drawAbyss(ctx, w, h) {
  const random = rng(6271);
  const s = Math.min(w, h);
  const base = ctx.createRadialGradient(w / 2, h * 0.46, 0, w / 2, h * 0.46, Math.hypot(w, h) * 0.6);
  base.addColorStop(0, '#051219');
  base.addColorStop(0.6, '#041019');
  base.addColorStop(1, '#01060a');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const [y, flip] of [[0, false], [h, true]]) {
    const g = ctx.createLinearGradient(0, y, 0, flip ? h * 0.8 : h * 0.2);
    g.addColorStop(0, 'rgba(32, 190, 200, 0.2)');
    g.addColorStop(1, 'rgba(32, 190, 200, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  causticLines(ctx, w, h, random, { lines: 2, colors: ['#2ee6d6'], alpha: 0.3, depthMax: 0.12 });
  glow(ctx, w * 0.15, h * 0.04, s * 0.5, '#1fb5c9', 0.2);
  glow(ctx, w * 0.85, h * 0.97, s * 0.5, '#1fb5c9', 0.22);
  glow(ctx, w * 0.9, h * 0.08, s * 0.3, '#4de8ff', 0.12);
  ctx.restore();
  calmCentre(ctx, w, h, '3, 10, 14', ['#2ee6d6', '#4de8ff', '#8ff7ff'], random);
}

/**
 * Reflejos ondulantes cerca de los bordes superior e inferior: velos casi paralelos (la misma
 * onda con poca variación), más brillantes junto al borde.
 */
function causticLines(ctx, w, h, random, { lines, colors, alpha, depthMax = 0.1 }) {
  ctx.lineCap = 'round';
  const f = ((1 + random() * 0.6) * Math.PI * 2) / w;
  for (const flip of [false, true]) {
    for (let i = 0; i < lines; i++) {
      const depth = 0.01 + ((i + random() * 0.6) / lines) * depthMax;
      const k = Math.max(0.3, 1 - depth / (depthMax * 1.4));
      const amp = (0.012 + random() * 0.014) * h;
      const f2 = f * (1.8 + random() * 0.4);
      const ph = random() * Math.PI * 2;
      const at = (x) => {
        const y = depth * h + amp * Math.sin(x * f + ph) + amp * 0.4 * Math.sin(x * f2 + ph * 1.7);
        return flip ? h - y : y;
      };
      const color = colors[i % colors.length];
      const g = ctx.createLinearGradient(0, 0, w, 0);
      const mid = 0.2 + random() * 0.6;
      g.addColorStop(0, hexA(color, 0));
      g.addColorStop(Math.max(0.05, mid - 0.25), hexA(color, alpha * k * 0.5));
      g.addColorStop(mid, hexA(color, alpha * k));
      g.addColorStop(Math.min(0.95, mid + 0.3), hexA(color, alpha * k * 0.35));
      g.addColorStop(1, hexA(color, 0));
      ctx.beginPath();
      for (let j = 0; j <= 56; j++) {
        const x = (j / 56) * w;
        if (j) ctx.lineTo(x, at(x)); else ctx.moveTo(x, at(x));
      }
      ctx.strokeStyle = g;
      ctx.globalAlpha = 0.16; ctx.lineWidth = 20; ctx.stroke();
      ctx.globalAlpha = 0.32; ctx.lineWidth = 6; ctx.stroke();
      ctx.globalAlpha = 0.8; ctx.lineWidth = 1.1; ctx.stroke();
    }
  }
}

// Fractured Reality: cristales facetados en las esquinas con filos que dispersan la luz.
const FRACTURE = [
  { pts: [[0, 0], [0.4, 0], [0.12, 0.09], [0, 0.22]], a: 0.85 },
  { pts: [[0.12, 0.09], [0.4, 0], [0.26, 0.06]], a: 0.5 },
  { pts: [[1, 0], [1, 0.28], [0.9, 0.08], [0.7, 0]], a: 0.85 },
  { pts: [[0.9, 0.08], [1, 0.28], [0.95, 0.19]], a: 0.5 },
  { pts: [[1, 0.31], [0.93, 0.37], [1, 0.43]], a: 0.55 },
  { pts: [[0, 0.56], [0.055, 0.61], [0, 0.68]], a: 0.5 },
  { pts: [[0, 1], [0, 0.8], [0.11, 0.9], [0.32, 1]], a: 0.85 },
  { pts: [[1, 1], [0.66, 1], [0.9, 0.9], [1, 0.75]], a: 0.85 },
];
/** Filos interiores de los cristales (sin los bordes de la pantalla), en píxeles. */
function fractureEdges(w, h) {
  const edges = [];
  for (const { pts } of FRACTURE) {
    const ps = pts.map(([x, y]) => [x * w, y * h]);
    for (let i = 0; i < ps.length; i++) {
      const a = ps[i];
      const b = ps[(i + 1) % ps.length];
      if ((a[0] === b[0] && (a[0] === 0 || a[0] === w)) || (a[1] === b[1] && (a[1] === 0 || a[1] === h))) continue;
      edges.push([a, b]);
    }
  }
  return edges;
}
/** Línea con dispersión: núcleo blanco y franjas cian, magenta y ámbar desplazadas. */
function spectralLine(ctx, [x0, y0], [x1, y1], alpha, from = 0, to = 1) {
  const len = Math.hypot(x1 - x0, y1 - y0) || 1;
  const [nx, ny] = [-(y1 - y0) / len, (x1 - x0) / len];
  const fringes = [['#4de8ff', -1.8], ['#ff5fd2', 1.6], ['#ffc94d', 3], ['#ffffff', 0]];
  for (const [color, off] of fringes) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(from, hexA(color, 0));
    g.addColorStop((from + to) / 2, hexA(color, alpha * (color === '#ffffff' ? 0.9 : 0.7)));
    g.addColorStop(to, hexA(color, 0));
    ctx.strokeStyle = g;
    ctx.lineWidth = color === '#ffffff' ? 1 : 1.3;
    ctx.beginPath();
    ctx.moveTo(x0 + nx * off, y0 + ny * off);
    ctx.lineTo(x1 + nx * off, y1 + ny * off);
    ctx.stroke();
  }
}
function drawFractured(ctx, w, h) {
  const random = rng(3391);
  const s = Math.min(w, h);
  const P = ([x, y]) => [x * w, y * h];
  const base = ctx.createRadialGradient(w / 2, h * 0.46, 0, w / 2, h * 0.46, Math.hypot(w, h) * 0.6);
  base.addColorStop(0, '#0b0c18');
  base.addColorStop(0.6, '#080912');
  base.addColorStop(1, '#030308');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  for (const { pts, a } of FRACTURE) {
    const ps = pts.map(P);
    const g = ctx.createLinearGradient(...ps[0], ...ps[Math.floor(ps.length / 2)]);
    g.addColorStop(0, `rgba(70, 78, 120, ${a})`);
    g.addColorStop(0.4, `rgba(26, 28, 48, ${a})`);
    g.addColorStop(1, `rgba(10, 10, 18, ${a})`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ps.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
    ctx.closePath();
    ctx.fill();
  }
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const edge of fractureEdges(w, h)) spectralLine(ctx, ...edge, 0.55, 0, 1);
  // Filo prismático muy fino alrededor de la pantalla.
  const rim = ctx.createLinearGradient(0, 0, w, h);
  SPECTRUM.forEach((c, i) => rim.addColorStop(i / (SPECTRUM.length - 1), hexA(c, 0.4)));
  ctx.strokeStyle = rim;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(0.75, 0.75, w - 1.5, h - 1.5);
  glow(ctx, w * 0.1, h * 0.05, s * 0.36, '#4de8ff', 0.18);
  glow(ctx, w * 0.92, h * 0.06, s * 0.32, '#ff5fd2', 0.16);
  glow(ctx, w * 0.08, h * 0.95, s * 0.32, '#ffc94d', 0.14);
  glow(ctx, w * 0.92, h * 0.94, s * 0.38, '#b27bff', 0.2);
  ctx.restore();
  calmCentre(ctx, w, h, '6, 6, 12', SPECTRUM, random);
}

/** Refracciones de Fractured Reality: destellos cortos sobre algunos filos y estrellas de luz. */
function fractureGlints(ctx, w, h, seed) {
  const random = rng(seed);
  ctx.globalCompositeOperation = 'lighter';
  const edges = fractureEdges(w, h);
  for (let i = 0; i < 9; i++) {
    const [a, b] = edges[Math.floor(random() * edges.length)];
    const t = 0.15 + random() * 0.7;
    const span = 0.12 + random() * 0.18;
    spectralLine(ctx, a, b, 1, Math.max(0, t - span), Math.min(1, t + span));
    const [x, y] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const r = 5 + random() * 7;
    glow(ctx, x, y, r * 2.2, SPECTRUM[Math.floor(random() * SPECTRUM.length)], 0.5);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); ctx.moveTo(x, y - r); ctx.lineTo(x, y + r); ctx.stroke();
  }
}

/**
 * Capas animadas del fondo `theme` para un área de w × h: lienzos (posición y tamaño en píxeles
 * CSS del área) que se dibujan una vez. Vacío si el fondo no es animado.
 * @returns {{ cls: string, x: number, y: number, cw: number, ch: number, dpr: number, draw: (ctx: CanvasRenderingContext2D) => void }[]}
 */
export function backdropFx(theme, w, h) {
  if (theme === 'eclipse') {
    const { cx, cy, r } = eclipseGeo(w, h);
    const S = Math.ceil(2 * r + 90);
    const at = { x: cx - S / 2, y: cy - S / 2, cw: S, ch: S };
    return [
      { cls: 'bfx-halo', ...at, dpr: 1.5, draw: (ctx) => haloArcs(ctx, S, r, [
        { from: 190, len: 120, color: '#b27bff', core: '#efe6ff', width: 1.6, alpha: 0.95 },
        { from: 10, len: 120, color: '#8f6bff', core: '#e3d8ff', width: 1.6, alpha: 0.9 },
      ]) },
      { cls: 'bfx-halo-2', ...at, dpr: 1, alpha: 0.8, draw: (ctx) => haloArcs(ctx, S, r * 1.035, [
        { from: 100, len: 80, color: '#6f8dff', core: '#b9c8ff', width: 1.2, alpha: 0.55 },
        { from: 280, len: 80, color: '#4de8ff', core: '#c9f8ff', width: 1.2, alpha: 0.45 },
      ]) },
    ];
  }
  if (theme === 'abyss') {
    const cw = w * 1.12;
    const at = { x: -w * 0.06, y: 0, cw, ch: h, dpr: 1 };
    return [
      { cls: 'bfx-wave', ...at, draw: (ctx) => causticLines(ctx, cw, h, rng(7411), { lines: 2, colors: ['#3ff0dc', '#8ff7ff'], alpha: 0.6 }) },
      { cls: 'bfx-wave-2', ...at, alpha: 0.7, draw: (ctx) => causticLines(ctx, cw, h, rng(1937), { lines: 2, colors: ['#1fb5c9', '#4de8ff'], alpha: 0.5, depthMax: 0.08 }) },
    ];
  }
  if (theme === 'fractured') {
    const at = { x: 0, y: 0, cw: w, ch: h, dpr: 1.5 };
    return [
      { cls: 'bfx-glint', ...at, alpha: 0.75, draw: (ctx) => fractureGlints(ctx, w, h, 811) },
      { cls: 'bfx-glint-2', ...at, alpha: 0.45, draw: (ctx) => fractureGlints(ctx, w, h, 2459) },
    ];
  }
  return [];
}

/**
 * Acabado estático de un fondo animado: sus capas, quietas, sobre la base ya dibujada en `ctx`
 * (miniaturas de la tienda, que nunca se animan). Misma opacidad que las capas en reposo.
 */
export function drawBackdropFx(ctx, w, h, theme) {
  for (const layer of backdropFx(theme, w, h)) {
    ctx.save();
    ctx.translate(layer.x, layer.y);
    ctx.globalAlpha = layer.alpha ?? 1;
    const off = ctx.canvas.ownerDocument?.createElement('canvas');
    if (!off) { ctx.restore(); continue; }
    off.width = Math.ceil(layer.cw);
    off.height = Math.ceil(layer.ch);
    const octx = off.getContext('2d');
    if (octx) {
      layer.draw(octx);
      ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(off, 0, 0, layer.cw, layer.ch);
    }
    ctx.restore();
  }
}

const pctOf = (n) => `${Number((n * 100).toFixed(3))}%`;

/**
 * Dibuja en `container` las capas animadas del fondo (una vez por fondo y tamaño). Las capas se
 * colocan en porcentajes del área, así que sirven igual para la ventana y para la vista previa.
 */
export function paintBackdropFx(container, theme, w, h, dprMax = 1) {
  const key = `${theme}:${w}x${h}@${dprMax}`;
  if (container.dataset.key === key) return;
  container.dataset.key = key;
  container.dataset.theme = theme;
  const doc = container.ownerDocument;
  container.replaceChildren(...backdropFx(theme, w, h).map((layer) => {
    const canvas = doc.createElement('canvas');
    const d = Math.min(layer.dpr, Math.max(1, dprMax));
    canvas.width = Math.round(layer.cw * d);
    canvas.height = Math.round(layer.ch * d);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(d, 0, 0, d, 0, 0);
      layer.draw(ctx);
    }
    canvas.className = `bfx-layer ${layer.cls}`;
    Object.assign(canvas.style, { left: pctOf(layer.x / w), top: pctOf(layer.y / h), width: pctOf(layer.cw / w), height: pctOf(layer.ch / h) });
    return canvas;
  }));
}

// Último fondo dibujado (por tema y tamaño): al volver a montar la interfaz con la misma ventana
// se copia en lugar de dibujarse otra vez.
let cached = null;

/**
 * Mantiene el fondo dibujado en `canvas` (fijo, detrás de la interfaz). Se redibuja solo al
 * cambiar el tamaño de la ventana. Con `fx` (R5.3), también las capas animadas del fondo.
 * Devuelve la función para desconectarlo.
 */
export function attachBackdrop(canvas, theme = () => 'refraction', fx = null) {
  const win = canvas.ownerDocument.defaultView;
  let timer = 0;
  const paint = () => {
    const w = win.innerWidth;
    const h = win.innerHeight;
    if (!w || !h) return;
    const dpr = Math.min(2, win.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const name = theme();
    const key = `${name}:${w}x${h}@${dpr}`;
    if (cached?.key === key) {
      ctx.drawImage(cached.canvas, 0, 0);
    } else {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawBackdrop(ctx, w, h, name);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const copy = canvas.ownerDocument.createElement('canvas');
      copy.width = canvas.width;
      copy.height = canvas.height;
      copy.getContext('2d')?.drawImage(canvas, 0, 0);
      cached = { key, canvas: copy };
    }
    canvas.dataset.painted = `${w}x${h}`;
    canvas.dataset.theme = name;
    if (fx) paintBackdropFx(fx, name, w, h, dpr);
  };
  const onResize = () => {
    win.clearTimeout(timer);
    timer = win.setTimeout(paint, 120);
  };
  paint();
  win.addEventListener('resize', onResize);
  const detach = () => {
    win.clearTimeout(timer);
    win.removeEventListener('resize', onResize);
  };
  detach.repaint = paint; // al equipar otro fondo (R4.2)
  return detach;
}
