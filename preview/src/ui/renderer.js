// Dibujo del tablero y de la figura objetivo con elementos DOM y CSS.
// Cada pieza es un contenedor posicionado en porcentajes de la cuadrícula.
import { ANCHOR_ICON, colorMarkIcon, linkIcon } from './icons.js?v=a279411';

// Colores decorativos de las piezas clásicas (no tienen significado en el juego).
const PALETTE = ['#4de8ff', '#ff5fd2', '#9dff6a', '#ffc94d', '#a98bff', '#ff7a6b', '#4dffc3', '#5b9bff'];

/**
 * Aspecto de los colores FUNCIONALES de los patrones (R2), por letra. Es independiente de la
 * paleta decorativa: un futuro diseño cosmético puede cambiar PALETTE sin tocar estos colores.
 */
export const FUNCTIONAL_PALETTE = Object.freeze({ c: '#3fe0ff', m: '#ff4fcf', a: '#ffbf3a', v: '#86f55a' });
/** Piezas fijas de los niveles sin patrón: cristal escarchado, plateado. */
export const FIXED_COLOR = '#dfe7ff';

export const colorFor = (index) => PALETTE[index % PALETTE.length];

/**
 * Asigna colores para que dos piezas que se tocan nunca coincidan (en tableros grandes
 * hay más piezas que colores). También evita, si puede, repetir color entre piezas de
 * una misma columna, que pueden acabar juntas al caer. Devuelve Map id -> color.
 */
export function assignColors(pieces) {
  const cellOwner = new Map();
  for (const p of pieces) for (const [x, y] of p.cells) cellOwner.set(`${x},${y}`, p.id);
  const columns = new Map(pieces.map((p) => [p.id, new Set(p.cells.map(([x]) => x))]));
  const colors = new Map();
  for (const p of pieces) {
    const cost = new Map(PALETTE.map((c) => [c, 0]));
    const touching = new Set();
    for (const [x, y] of p.cells) {
      for (const k of [`${x + 1},${y}`, `${x - 1},${y}`, `${x},${y + 1}`, `${x},${y - 1}`]) {
        const other = cellOwner.get(k);
        if (other && other !== p.id) touching.add(other);
      }
    }
    for (const [id, color] of colors) {
      if (touching.has(id)) cost.set(color, cost.get(color) + 100);
      else if ([...columns.get(id)].some((x) => columns.get(p.id).has(x))) cost.set(color, cost.get(color) + 1);
    }
    const preferred = colorFor(p.index);
    const best = Math.min(...cost.values());
    colors.set(p.id, cost.get(preferred) === best ? preferred : PALETTE.find((c) => cost.get(c) === best));
  }
  return colors;
}

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Exponente de la duración de las caídas (R5.5): con 0,5 la aceleración es la misma para todas
 * (T ∝ √d); por debajo, las caídas largas se acortan algo más que las cortas. Cada pieza sigue
 * x(t) = d·(t/T)², y con T ∝ d^p y p ≤ 0,5 la que cae más lejos nunca alcanza a la de debajo
 * (su ventaja en el instante en que esta se detiene, d₁·(d₂/d₁)^2p − d₂, no supera d₁ − d₂).
 */
export const FALL_EXPONENT = 0.45;

/** Duración de una caída de `distance` casillas (aceleración constante en cada pieza). */
export const fallDuration = (distance, cellMs) => (distance > 0 ? Math.round(cellMs * distance ** FALL_EXPONENT) : 0);

/** Curva exacta de x(t) = t² (caída acelerada desde el reposo). */
const GRAVITY = 'cubic-bezier(0.3333, 0, 0.6667, 0.3333)';

/**
 * Momentos de aterrizaje: [{ at (ms), count (piezas que aterrizan a la vez) }], ordenados.
 * Piezas que caen la misma distancia aterrizan juntas (se agrupan en un solo sonido).
 */
export function fallSchedule(falls, cellMs) {
  const groups = new Map();
  for (const d of Object.values(falls)) {
    if (d > 0) groups.set(d, (groups.get(d) ?? 0) + 1);
  }
  return [...groups].sort((a, b) => a[0] - b[0]).map(([d, count]) => ({ at: fallDuration(d, cellMs), count }));
}

const pct = (n) => `${n * 100}%`;
const num = (n) => Number(n.toFixed(4));

/**
 * Contorno de un conjunto de casillas como polígonos rectilíneos (uno por cada borde cerrado:
 * contorno exterior y huecos), recorridos con el interior a la derecha. Con `inset` > 0 cada
 * vértice se desplaza hacia dentro esa distancia (en casillas) por los dos lados: separa la
 * pieza de sus vecinas sin dibujar divisiones entre sus propias casillas.
 * @returns {number[][][]} lista de polígonos [[x, y], ...]
 */
export function outline(cells, inset = 0) {
  const has = new Set(cells.map(([x, y]) => `${x},${y}`));
  const out = new Map(); // vértice de salida -> aristas pendientes [[x, y] destino]
  const add = (a, b) => {
    const k = `${a[0]},${a[1]}`;
    if (!out.has(k)) out.set(k, []);
    out.get(k).push(b);
  };
  for (const [x, y] of cells) {
    if (!has.has(`${x},${y - 1}`)) add([x, y], [x + 1, y]);
    if (!has.has(`${x + 1},${y}`)) add([x + 1, y], [x + 1, y + 1]);
    if (!has.has(`${x},${y + 1}`)) add([x + 1, y + 1], [x, y + 1]);
    if (!has.has(`${x - 1},${y}`)) add([x, y + 1], [x, y]);
  }
  const loops = [];
  for (const [startKey, list] of out) {
    while (list.length) {
      const start = startKey.split(',').map(Number);
      const loop = [start];
      let cur = list.pop();
      while (`${cur[0]},${cur[1]}` !== startKey) {
        loop.push(cur);
        cur = out.get(`${cur[0]},${cur[1]}`).pop();
      }
      loops.push(loop);
    }
  }
  return loops.map((loop) => {
    // Quita los vértices intermedios de los tramos rectos.
    const pts = loop.filter((p, i) => {
      const a = loop[(i - 1 + loop.length) % loop.length];
      const b = loop[(i + 1) % loop.length];
      return !((a[0] === p[0] && p[0] === b[0]) || (a[1] === p[1] && p[1] === b[1]));
    });
    if (!inset) return pts;
    return pts.map((p, i) => {
      const a = pts[(i - 1 + pts.length) % pts.length];
      const b = pts[(i + 1) % pts.length];
      // Normal interior (a la derecha del avance) de las aristas de entrada y de salida.
      const n1 = [-Math.sign(p[1] - a[1]), Math.sign(p[0] - a[0])];
      const n2 = [-Math.sign(b[1] - p[1]), Math.sign(b[0] - p[0])];
      return [p[0] + inset * (n1[0] + n2[0]), p[1] + inset * (n1[1] + n2[1])];
    });
  });
}

const pathData = (loops) => loops.map((pts) => `M${pts.map(([x, y]) => `${num(x)} ${num(y)}`).join('L')}Z`).join('');

// Separación entre piezas vecinas y bisel interior, en fracciones de casilla.
const GLASS_INSET = 0.06;
const BEVEL_INSET = 0.16;

/**
 * Cristal de una pieza: relleno, sombreado, bisel con volumen, brillo superior, reflejo
 * diagonal, arista interior y contorno (un solo trazo para la pieza completa).
 * Materiales (R4.2): dos capas de textura, `g-tex` (cuerpo) y `g-tex2` (superficie), vacías en
 * Refraction; el material equipado las rellena y ajusta las demás capas con variables CSS
 * (css/style.css, «Materiales»). El contorno y las esquinas rectas no cambian nunca.
 */
function glassSvg(local, bw, bh, frost = false) {
  const edge = pathData(outline(local, GLASS_INSET));
  const bevel = pathData(outline(local, BEVEL_INSET));
  // Bisel: franja entre el contorno exterior y el interior (regla par-impar), del color de la
  // pieza, iluminada arriba a la izquierda y en sombra abajo a la derecha.
  const rim = `d="${edge}${bevel}" fill-rule="evenodd"`;
  return `<svg class="glass" viewBox="0 0 ${bw} ${bh}" preserveAspectRatio="none" aria-hidden="true" focusable="false">`
    + `<path class="g-fill" d="${edge}"/><path class="g-shade" d="${edge}" fill="url(#pz-body)"/>`
    + `<path class="g-tex" d="${edge}"/>`
    + `<path class="g-rim" ${rim}/><path class="g-rim-light" ${rim} fill="url(#pz-bevel)"/>`
    + `<path class="g-gloss" d="${bevel}" fill="url(#pz-gloss)"/>`
    + `<path class="g-sheen" d="${bevel}" fill="url(#pz-sheen)"/>`
    + `<path class="g-tex2" d="${bevel}"/>`
    + (frost ? `<path class="g-frost" d="${bevel}" fill="url(#pz-frost)"/>` : '')
    + `<path class="g-bevel" d="${bevel}"/>`
    + `<path class="g-edge" d="${edge}"/></svg>`;
}


/** Holograma de la figura objetivo: relleno translúcido, líneas de escaneo y contorno. */
function holoSvg(local, bw, bh) {
  const d = pathData(outline(local));
  return `<svg class="holo" viewBox="0 0 ${bw} ${bh}" preserveAspectRatio="none" aria-hidden="true" focusable="false">`
    + `<path class="h-fill" d="${d}" fill="url(#holo-body)"/><path class="h-scan" d="${d}" fill="url(#holo-scan)"/>`
    + `<path class="h-edge" d="${d}"/></svg>`;
}

/**
 * Crea un elemento con las casillas dadas. El aspecto se dibuja en un SVG con el contorno de la
 * pieza completa (`look`: 'glass' para las piezas, 'holo' para la figura objetivo); las casillas
 * quedan como elementos transparentes (posición de cada casilla, toques y marcas de las pistas).
 */
export function buildShape(cells, cols, rows, { className, color, look = 'glass', frost = false }) {
  const xs = cells.map(([x]) => x);
  const ys = cells.map(([, y]) => y);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const bw = Math.max(...xs) - minX + 1;
  const bh = Math.max(...ys) - minY + 1;
  const has = new Set(cells.map(([x, y]) => `${x},${y}`));

  const shape = document.createElement('div');
  shape.className = `shape ${className}`;
  shape.style.setProperty('--c', color);
  Object.assign(shape.style, {
    left: pct(minX / cols), top: pct(minY / rows), width: pct(bw / cols), height: pct(bh / rows),
  });
  const local = cells.map(([x, y]) => [x - minX, y - minY]);
  // R5.7: sin la capa animada de los materiales retirados (antes, un elemento .fx por pieza).
  shape.innerHTML = look === 'holo' ? holoSvg(local, bw, bh) : glassSvg(local, bw, bh, frost);
  for (const [x, y] of cells) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    if (!has.has(`${x},${y - 1}`)) cell.classList.add('e-t');
    if (!has.has(`${x + 1},${y}`)) cell.classList.add('e-r');
    if (!has.has(`${x},${y + 1}`)) cell.classList.add('e-b');
    if (!has.has(`${x - 1},${y}`)) cell.classList.add('e-l');
    Object.assign(cell.style, {
      left: pct((x - minX) / bw), top: pct((y - minY) / bh), width: pct(1 / bw), height: pct(1 / bh),
    });
    shape.append(cell);
  }
  return shape;
}

function setGridSize(el, cols, rows) {
  el.style.setProperty('--cols', cols);
  el.style.setProperty('--rows', rows);
}

/**
 * Figura objetivo. En los niveles con patrón de colores (R2) se dibuja una región por color
 * funcional, cada una con su color; en los clásicos, solo la silueta holográfica.
 */
export function renderTarget(el, level) {
  setGridSize(el, level.width, level.height);
  el.classList.toggle('pattern', Boolean(level.target.colors));
  if (!level.target.colors) {
    el.replaceChildren(buildShape(level.target.cells, level.width, level.height, {
      className: 'target-shape', color: 'var(--holo)', look: 'holo',
    }));
    return;
  }
  const byColor = new Map();
  level.target.cells.forEach((cell, i) => {
    const c = level.target.colors[i];
    if (!byColor.has(c)) byColor.set(c, []);
    byColor.get(c).push(cell);
  });
  el.replaceChildren(...[...byColor].map(([c, cells]) => {
    const shape = buildShape(cells, level.width, level.height, {
      className: 'target-shape pattern-shape', color: FUNCTIONAL_PALETTE[c], look: 'holo',
    });
    shape.dataset.color = c;
    addColorMarks(shape, c);
    return shape;
  }));
}

/**
 * Color de cada pieza: el funcional en los patrones; si no, el decorativo (las fijas, plateado).
 * @returns {Map<string, string>}
 */
export function pieceColors(level) {
  if (level.target.colors) return new Map(level.pieces.map((p) => [p.id, FUNCTIONAL_PALETTE[p.color]]));
  const colors = assignColors(level.pieces);
  for (const p of level.pieces) if (p.fixed) colors.set(p.id, FIXED_COLOR);
  return colors;
}

/** Número de pareja de cada pieza vinculada (en el orden del tablero), para su símbolo. */
function linkPairs(pieces) {
  const pairs = new Map();
  let n = 0;
  for (const p of pieces) {
    if (!p.link || pairs.has(p.id)) continue;
    pairs.set(p.id, n);
    pairs.set(p.link, n);
    n += 1;
  }
  return pairs;
}

function badge(className, html) {
  const el = document.createElement('span');
  el.className = className;
  el.innerHTML = html;
  return el;
}

/** Marca del color funcional en cada casilla de una pieza o región del objetivo (accesibilidad). */
function addColorMarks(shape, c) {
  for (const cell of shape.querySelectorAll('.cell')) cell.append(badge(`color-mark mark-${c}`, colorMarkIcon(c)));
}

export class BoardView {
  constructor(el) {
    this.el = el;
    this.cols = 1;
    this.rows = 1;
  }

  /** Prepara un nivel: tablero vacío; las piezas del siguiente render() entran con animación. */
  setup(level) {
    this.cols = level.width;
    this.rows = level.height;
    setGridSize(this.el, this.cols, this.rows);
    this.el.classList.remove('win', 'mistake');
    this.el.replaceChildren();
    this.colors = pieceColors(level);
    this.pairs = linkPairs(level.pieces);
  }

  /**
   * Dibuja las piezas. Las que ya existen se conservan y solo se recolocan (así no se cortan
   * sus animaciones); las nuevas se crean con su orden de entrada (de arriba abajo).
   */
  render(pieces) {
    const existing = new Map([...this.el.querySelectorAll('.piece')].map((el) => [el.dataset.pieceId, el]));
    const fresh = existing.size === 0;
    const wanted = new Set(pieces.map((p) => p.id));
    // Sin reinsertar las que siguen (reinsertar un nodo reinicia sus animaciones).
    for (const [id, el] of existing) if (!wanted.has(id)) el.remove();
    const added = [];
    for (const p of pieces) {
      const top = Math.min(...p.cells.map(([, y]) => y));
      const left = Math.min(...p.cells.map(([x]) => x));
      const current = existing.get(p.id);
      if (current) {
        const value = pct(top / this.rows);
        if (current.style.top !== value) current.style.top = value; // sin escrituras innecesarias
        continue;
      }
      const color = this.colors?.get(p.id) ?? colorFor(p.index);
      const shape = buildShape(p.cells, this.cols, this.rows, { className: 'piece', color, frost: Boolean(p.fixed) });
      shape.dataset.pieceId = p.id;
      if (p.color) {
        shape.dataset.color = p.color;
        addColorMarks(shape, p.color);
      }
      // R2: pieza fija (acabado escarchado y ancla) o vinculada (símbolo compartido con su pareja).
      if (p.fixed) {
        shape.classList.add('fixed');
        shape.dataset.fixed = 'true';
        shape.querySelector('.cell').append(badge('anchor-badge', ANCHOR_ICON));
      } else if (p.link) {
        const pair = this.pairs?.get(p.id) ?? 0;
        shape.classList.add('linked');
        shape.dataset.link = p.link;
        shape.dataset.linkPair = String(pair);
        shape.querySelector('.cell').append(badge('link-badge', linkIcon(pair)));
      }
      // Retardos de las animaciones de entrada (por fila) y de victoria (en diagonal).
      shape.style.setProperty('--enter', fresh ? top : 0);
      shape.style.setProperty('--wave', left + top);
      added.push(shape);
    }
    this.el.append(...added);
  }

  pieceEl(id) {
    return this.el.querySelector(`.piece[data-piece-id="${id}"]`);
  }

  /**
   * Marca las piezas protegidas (escudo dorado permanente). El elemento de cada pieza se
   * conserva al caer, así que la marca la acompaña. Lista vacía: sin protecciones.
   */
  setProtected(ids, icon = '') {
    const keep = new Set(ids);
    for (const el of this.el.querySelectorAll('.piece.protected')) {
      if (keep.has(el.dataset.pieceId)) continue;
      el.classList.remove('protected');
      el.querySelector('.shield-badge')?.remove();
    }
    for (const id of keep) {
      const el = this.pieceEl(id);
      if (!el || el.classList.contains('protected')) continue;
      el.classList.add('protected');
      const badge = document.createElement('span');
      badge.className = 'shield-badge';
      badge.innerHTML = icon;
      el.querySelector('.cell')?.append(badge);
    }
  }

  /** Pulsación breve del escudo al intentar eliminar una pieza protegida. */
  pulseShield(id) {
    this.#pulse(id, 'shield-pulse');
  }

  /** Pulsación breve del ancla al intentar eliminar una pieza fija. */
  pulseAnchor(id) {
    this.#pulse(id, 'anchor-pulse');
  }

  #pulse(id, className) {
    const el = this.pieceEl(id);
    if (!el) return;
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
    setTimeout(() => el.classList.remove(className), 500);
  }

  /**
   * Resalta las piezas de una pista (`scanner` o `protection`) con su color y su icono, o quita
   * el resaltado (null). `ids`: una pieza o varias (una pareja vinculada se resalta entera,
   * porque desaparece entera). Solo es visual: las piezas se pueden tocar igual.
   */
  setHint(ids, kind = null, icon = '') {
    for (const el of this.el.querySelectorAll('.piece.hinted')) {
      el.classList.remove('hinted', 'hint-scanner', 'hint-protection');
      delete el.dataset.hint;
      el.querySelector('.hint-badge')?.remove();
    }
    for (const id of [ids ?? []].flat()) {
      const el = this.pieceEl(id);
      if (!el) continue;
      el.classList.add('hinted', `hint-${kind}`);
      el.dataset.hint = kind;
      el.querySelector('.cell')?.append(badge('hint-badge', icon));
    }
  }

  setHover(id) {
    for (const el of this.el.querySelectorAll('.piece.hover')) el.classList.remove('hover');
    if (id) this.pieceEl(id)?.classList.add('hover');
  }

  /**
   * Realce al pulsar con el dedo (R5.5): el mismo que al pasar el ratón, pero sin transición
   * (aparece en el primer fotograma). La pieza que se está eliminando lo conserva hasta
   * desaparecer: quitarlo animaría su relleno mientras se desvanece.
   */
  setPressed(id) {
    for (const el of this.el.querySelectorAll('.piece.pressed:not(.removing)')) el.classList.remove('pressed');
    if (id) this.pieceEl(id)?.classList.add('pressed');
  }

  /**
   * Prepara las piezas que se van a mover (la eliminada y las que caerán) desde el mismo toque:
   * cada una pasa a su propia capa (se rasteriza mientras la eliminada se desvanece, no en el
   * primer fotograma de la caída). Las demás piezas no se tocan. Sin ids, termina. (R5.5-R5.6:
   * también detenía las capas de los materiales animados, retirados en R5.7.)
   * @param {string[]} ids
   */
  setMoving(ids = []) {
    const keep = new Set(ids);
    for (const el of this.el.querySelectorAll('.piece.moving')) if (!keep.has(el.dataset.pieceId)) el.classList.remove('moving');
    for (const id of keep) this.pieceEl(id)?.classList.add('moving');
  }

  /**
   * Empieza a la vez (en el mismo fotograma) la eliminación de un grupo de piezas: una pieza o
   * una pareja vinculada. El tamaño de la casilla se lee una sola vez, antes de escribir nada
   * (sin forzar un recálculo del diseño). La promesa se cumple al retirarlas, a los `ms`.
   * @param {string[]} ids
   * @returns {Promise<void>}
   */
  removeGroup(ids, ms) {
    const els = ids.map((id) => this.pieceEl(id)).filter(Boolean);
    const cell = ms > 0 && els.length ? this.el.clientWidth / this.cols : 0;
    for (const el of els) {
      el.style.setProperty('--remove-ms', `${ms}ms`);
      el.classList.add('removing');
    }
    if (cell) for (const el of els) this.burst(el, 7, cell);
    return wait(ms).then(() => { for (const el of els) el.remove(); });
  }

  animateRemoval(id, ms) {
    return this.removeGroup([id], ms);
  }

  /**
   * Partículas prismáticas al eliminar una pieza: unas pocas esquirlas de su color salen
   * despedidas y se desvanecen. Solo decoran (no se esperan ni reciben toques).
   */
  burst(el, count = 7, cell = this.el.clientWidth / this.cols) {
    if (!cell) return;
    const box = ['left', 'top', 'width', 'height'].map((k) => parseFloat(el.style[k]) / 100);
    const color = el.style.getPropertyValue('--c');
    const shards = [];
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.className = 'shard';
      const size = cell * (0.12 + Math.random() * 0.12);
      Object.assign(s.style, {
        left: pct(box[0] + box[2] * (0.15 + Math.random() * 0.7)),
        top: pct(box[1] + box[3] * (0.15 + Math.random() * 0.7)),
        width: `${size}px`, height: `${size}px`,
      });
      s.style.setProperty('--c', color);
      s.style.setProperty('--dx', `${((Math.random() - 0.5) * 1.3 * cell).toFixed(1)}px`);
      s.style.setProperty('--dy', `${(-(0.25 + Math.random() * 0.75) * cell).toFixed(1)}px`);
      s.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 300)}deg`);
      shards.push(s);
    }
    this.el.append(...shards);
    setTimeout(() => { for (const s of shards) s.remove(); }, 620);
  }

  /**
   * Mueve cada pieza a su nueva fila con caída acelerada (gravedad): todas parten a la vez,
   * x(t) = d·(t/T)², así que nunca se solapan; cada una se detiene al llegar. Al aterrizar, la
   * pieza destella brevemente.
   *
   * R5.5: la pieza se coloca de una vez en su fila final y la caída es un desplazamiento
   * (transform) desde la fila de partida hasta cero, que el compositor anima sin recalcular el
   * diseño ni volver a pintar la pieza (con sus brillos, escudos, anclas y materiales) en cada
   * fotograma. El desplazamiento se expresa en su propia altura: no hace falta leer el tablero.
   *
   * R5.6: la caída se puede preparar antes de que empiece (startDelay): la pieza queda quieta en
   * su fila de partida durante la espera y el propio compositor inicia la caída a su hora, aunque
   * el hilo principal esté ocupado en ese momento (dibujando la eliminación, las esquirlas o las
   * capas de los materiales). Antes, la caída empezaba con un temporizador y un fotograma más del
   * hilo principal, y cualquier trabajo en ese instante la retrasaba.
   * @param {number} cellMs tiempo que tarda en caer una casilla (ver `fallDuration`)
   * @param {number} [startDelay] espera hasta el inicio de la caída (ms)
   * @returns {Promise<void>} se resuelve cuando aterriza la última pieza
   */
  animateFalls(pieces, falls, cellMs, startDelay = 0) {
    const longest = Math.max(0, ...fallSchedule(falls, cellMs).map((l) => l.at));
    for (const piece of pieces) {
      const distance = falls[piece.id] || 0;
      const el = distance ? this.pieceEl(piece.id) : null;
      if (!el) continue;
      const ys = piece.cells.map(([, y]) => y);
      const top = Math.min(...ys);
      el.style.top = pct(top / this.rows);
      const duration = fallDuration(distance, cellMs);
      if (!duration || typeof el.animate !== 'function') continue;
      const height = Math.max(...ys) - top + 1;
      el.animate([{ transform: `translateY(${num((-distance / height) * 100)}%)` }, { transform: 'none' }], { duration, delay: startDelay, easing: GRAVITY, fill: 'backwards' });
      // Destello de aterrizaje: alternar entre dos animaciones iguales la reinicia sin forzar
      // un recálculo del diseño (antes, offsetWidth en cada pieza).
      el.style.setProperty('--land-delay', `${startDelay + duration}ms`);
      el.dataset.land = el.dataset.land === 'a' ? 'b' : 'a';
    }
    return wait(startDelay + longest);
  }

  /**
   * Movimiento incorrecto (R6.1): vuelve al tablero anterior. Las piezas que cayeron suben a su
   * sitio (transform, como la caída) y las eliminadas reaparecen con el borde de aviso; el
   * tablero muestra un filo rojizo que se desvanece (solo opacidad).
   * @param {object[]} pieces tablero restaurado
   * @param {Record<string, number>} falls filas que había caído cada pieza
   */
  rewind(pieces, falls, ms) {
    const before = new Set([...this.el.querySelectorAll('.piece')].map((el) => el.dataset.pieceId));
    this.render(pieces);
    const back = [];
    for (const piece of pieces) {
      const el = this.pieceEl(piece.id);
      if (!before.has(piece.id)) { el.classList.add('returned'); back.push(el); }
      const distance = falls[piece.id] || 0;
      if (!distance || !ms || typeof el.animate !== 'function') continue;
      const ys = piece.cells.map(([, y]) => y);
      const height = Math.max(...ys) - Math.min(...ys) + 1;
      el.animate([{ transform: `translateY(${num((distance / height) * 100)}%)` }, { transform: 'none' }], { duration: ms, easing: 'ease-out' });
    }
    clearTimeout(this.mistakeTimer);
    this.el.classList.remove('mistake');
    void this.el.offsetWidth; // dos errores seguidos: la señal empieza de nuevo
    this.el.classList.add('mistake');
    this.mistakeTimer = setTimeout(() => {
      this.el.classList.remove('mistake');
      for (const el of back) el.classList.remove('returned');
    }, 700);
  }

  celebrate() {
    this.el.classList.add('win');
  }
}
