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

/**
 * Dibuja el fondo en un contexto 2D de w × h píxeles CSS: degradado oscuro con profundidad,
 * placas de cristal facetado en los bordes y refracciones de luz de colores concentradas en
 * ellos (el centro queda oscuro y despejado). Exportado para las pruebas.
 */
export function drawBackdrop(ctx, w, h) {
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

// Último fondo dibujado (por tamaño): al volver a montar la interfaz con la misma ventana se
// copia en lugar de dibujarse otra vez.
let cached = null;

/**
 * Mantiene el fondo dibujado en `canvas` (fijo, detrás de la interfaz). Se redibuja solo al
 * cambiar el tamaño de la ventana. Devuelve la función para desconectarlo.
 */
export function attachBackdrop(canvas) {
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
    const key = `${w}x${h}@${dpr}`;
    if (cached?.key === key) {
      ctx.drawImage(cached.canvas, 0, 0);
    } else {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawBackdrop(ctx, w, h);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const copy = canvas.ownerDocument.createElement('canvas');
      copy.width = canvas.width;
      copy.height = canvas.height;
      copy.getContext('2d')?.drawImage(canvas, 0, 0);
      cached = { key, canvas: copy };
    }
    canvas.dataset.painted = `${w}x${h}`;
  };
  const onResize = () => {
    win.clearTimeout(timer);
    timer = win.setTimeout(paint, 120);
  };
  paint();
  win.addEventListener('resize', onResize);
  return () => {
    win.clearTimeout(timer);
    win.removeEventListener('resize', onResize);
  };
}
