// Pantalla «Colección» (R4.2): materiales de las piezas y fondos (con su marco de tablero).
//
// Cada elemento muestra una vista previa, su nombre, su precio y su estado (bloqueado, adquirido
// o equipado). Al tocar uno se ve en la vista previa grande, combinado con lo elegido en la otra
// categoría, antes de comprarlo. Comprar pide confirmación y paga con Fragmentos; equipar es
// gratis. Los textos salen de i18n.js (`t`); los nombres de los elementos son nombres propios.
//
// Prism Collection (R5.3): los elementos animados se agrupan al final de cada categoría bajo su
// encabezado, con borde prismático, icono de destello y la etiqueta «Animado». Sus tarjetas son
// estáticas; solo se anima la vista previa grande (y lo equipado fuera de la Colección).
import { CATEGORIES, cosmetic, isOwned, itemKey } from '../core/cosmetics.js?v=26749c4';
import { buildShape, colorFor } from './renderer.js?v=26749c4';
import { drawBackdrop, drawBackdropFx, paintBackdropFx } from './prism.js?v=26749c4';
import { FRAGMENT_ICON, SPARKLE_ICON } from './icons.js?v=26749c4';

export const COLLECTION_TEMPLATE = `
  <section class="screen collection-screen" data-screen="collection" hidden>
    <header class="hud">
      <button class="btn collection-back-btn" type="button" data-i18n="nav.menu"></button>
      <h2 class="screen-title" data-i18n="collection.title"></h2>
      <p class="fragments-total collection-balance"><span class="fragments-total-icon" aria-hidden="true">${FRAGMENT_ICON}</span><span class="fragments-value"></span></p>
    </header>
    <div class="collection-tabs" role="tablist" data-i18n-aria="collection.categories">
      <button class="btn collection-tab" type="button" role="tab" data-kind="material" data-i18n="collection.materials"></button>
      <button class="btn collection-tab" type="button" role="tab" data-kind="backdrop" data-i18n="collection.backdrops"></button>
    </div>
    <div class="collection-preview" role="img">
      <canvas class="preview-backdrop" aria-hidden="true"></canvas>
      <div class="preview-fx bfx" aria-hidden="true"></div>
      <div class="frame-preview grid" aria-hidden="true"></div>
    </div>
    <div class="collection-action">
      <p class="collection-name"></p>
      <span class="prism-tag collection-tag" hidden><span class="prism-tag-icon" aria-hidden="true">${SPARKLE_ICON}</span><span class="prism-tag-text"></span></span>
      <button class="btn collection-action-btn" type="button"></button>
    </div>
    <p class="collection-note" aria-live="polite" hidden></p>
    <div class="collection-grid" role="list" data-i18n-aria="collection.list"></div>
    <div class="modal collection-confirm" role="dialog" aria-modal="true" hidden>
      <div class="overlay-card modal-card">
        <p class="overlay-title confirm-title"></p>
        <p class="confirm-price"><span class="confirm-icon" aria-hidden="true">${FRAGMENT_ICON}</span><span class="confirm-amount"></span></p>
        <p class="overlay-text confirm-text"></p>
        <button class="btn btn-primary confirm-buy-btn" type="button" data-i18n="collection.confirm"></button>
        <button class="btn confirm-cancel-btn" type="button" data-i18n="collection.cancel"></button>
      </div>
    </div>
  </section>
`;

// Composiciones de piezas (colores de la paleta de las piezas normales). Tarjeta: una L, una
// barra y un cuadrado; vista previa: un pequeño tablero con siete piezas.
const CARD_ART = { cols: 5, rows: 3, pieces: [
  [[0, 0], [0, 1], [0, 2], [1, 2]], [[1, 0], [2, 0], [3, 0]], [[2, 1], [3, 1], [2, 2], [3, 2]], [[4, 0], [4, 1], [4, 2]],
] };
const PREVIEW_ART = { cols: 7, rows: 4, pieces: [
  [[0, 3], [1, 3], [0, 2]], [[1, 2], [2, 2], [2, 3]], [[3, 1], [3, 2], [3, 3]], [[4, 3], [5, 3], [6, 3]],
  [[4, 2], [5, 2], [5, 1]], [[6, 1], [6, 2]], [[0, 1], [1, 1]],
] };

function drawArt(el, { cols, rows, pieces }, className) {
  el.style.setProperty('--cols', cols);
  el.style.setProperty('--rows', rows);
  el.replaceChildren(...pieces.map((cells, i) => buildShape(cells, cols, rows, { className, color: colorFor(i) })));
}

// Fondos de las vistas previas: se dibujan una sola vez por fondo y tamaño (lienzos pequeños).
const thumbs = new Map();
function paintBackdrop(canvas, theme, w, h, still = false) {
  const dpr = Math.min(2, canvas.ownerDocument.defaultView?.devicePixelRatio || 1);
  const key = `${theme}:${w}x${h}@${dpr}${still ? ':still' : ''}`;
  let source = thumbs.get(key);
  if (!source) {
    source = canvas.ownerDocument.createElement('canvas');
    source.width = Math.round(w * dpr);
    source.height = Math.round(h * dpr);
    const ctx = source.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawBackdrop(ctx, w, h, theme);
    // Miniaturas (R5.3): el fondo animado, con su acabado estático.
    if (still) drawBackdropFx(ctx, w, h, theme);
    thumbs.set(key, source);
  }
  canvas.width = source.width;
  canvas.height = source.height;
  canvas.getContext('2d').drawImage(source, 0, 0);
  canvas.dataset.theme = theme;
}

export class CollectionView {
  /**
   * @param {HTMLElement} section  la pantalla (COLLECTION_TEMPLATE)
   * @param {{
   *   t: (key: string, params?: object) => string,
   *   fragments: ReturnType<typeof import('./storage.js').createFragmentStore>,
   *   cosmetics: ReturnType<typeof import('./storage.js').createCosmeticsStore>,
   *   testMode: boolean,
   *   onEquip: () => void,     // se ha equipado algo: aplicarlo a la aplicación
   *   onPurchase: () => void,  // se ha gastado: actualizar el saldo del menú
   * }} deps
   */
  constructor(section, deps) {
    this.section = section;
    this.deps = deps;
    this.kind = 'material';
    this.preview = deps.cosmetics.equipped;
    this.pending = null; // compra a la espera de confirmación
    const $ = (sel) => section.querySelector(sel);
    this.els = {
      tabs: [...section.querySelectorAll('.collection-tab')],
      balance: $('.collection-balance'), balanceValue: $('.collection-balance .fragments-value'),
      preview: $('.collection-preview'), previewCanvas: $('.preview-backdrop'), previewFx: $('.preview-fx'), frame: $('.frame-preview'),
      tag: $('.collection-tag'), tagText: $('.collection-tag .prism-tag-text'),
      name: $('.collection-name'), action: $('.collection-action-btn'), note: $('.collection-note'),
      grid: $('.collection-grid'),
      confirm: $('.collection-confirm'), confirmTitle: $('.confirm-title'), confirmAmount: $('.confirm-amount'),
      confirmText: $('.confirm-text'), confirmBuy: $('.confirm-buy-btn'), confirmCancel: $('.confirm-cancel-btn'),
    };
    drawArt(this.els.frame, PREVIEW_ART, 'preview-piece');
    for (const tab of this.els.tabs) tab.addEventListener('click', () => this.setKind(tab.dataset.kind));
    this.els.grid.addEventListener('click', (e) => {
      const card = e.target.closest('.cosmetic-card');
      if (card) this.select(card.dataset.id);
    });
    this.els.action.addEventListener('click', () => this.act());
    this.els.confirmBuy.addEventListener('click', () => this.confirmPurchase());
    this.els.confirmCancel.addEventListener('click', () => this.cancelPurchase());
  }

  get t() { return this.deps.t; }

  owns(kind, id) { return isOwned(kind, id, (key) => this.deps.fragments.owns(key)); }

  /** Al abrir: la vista previa parte de lo equipado y se muestran las piezas. */
  open(kind = 'material') {
    this.kind = kind;
    this.preview = this.deps.cosmetics.equipped;
    this.pending = null;
    this.els.confirm.hidden = true;
    this.els.note.hidden = true;
    clearTimeout(this.noteTimer);
    this.render();
  }

  setKind(kind) {
    if (!(kind in CATEGORIES)) return;
    this.kind = kind;
    this.render();
  }

  /** Elige un elemento de la categoría actual para verlo en la vista previa. */
  select(id) {
    if (!cosmetic(this.kind, id)) return;
    this.preview = { ...this.preview, [this.kind]: id };
    this.render();
  }

  get selected() { return cosmetic(this.kind, this.preview[this.kind]); }

  #state(kind, id) {
    if (this.deps.cosmetics[kind] === id) return 'equipped';
    return this.owns(kind, id) ? 'owned' : 'locked';
  }

  /** Botón de acción: comprar (con confirmación) o equipar (gratis). */
  act() {
    const item = this.selected;
    const state = this.#state(this.kind, item.id);
    if (state === 'owned') {
      this.deps.cosmetics.equip(this.kind, item.id);
      this.deps.onEquip();
      this.render();
    } else if (state === 'locked') {
      this.requestPurchase();
    }
  }

  /** Pide confirmación antes de descontar el saldo. */
  requestPurchase() {
    const item = this.selected;
    if (!item || this.owns(this.kind, item.id)) return false;
    if (this.deps.testMode) { this.#note('collection.test', {}); return false; }
    const from = this.deps.fragments.balance;
    if (from < item.price) return false;
    this.pending = { kind: this.kind, id: item.id, price: item.price };
    this.els.confirmTitle.textContent = this.t('collection.confirmTitle', { name: item.name });
    this.els.confirmAmount.textContent = String(item.price);
    this.els.confirmText.textContent = this.t('collection.confirmText', { from, to: from - item.price });
    this.els.confirm.setAttribute('aria-label', this.t('collection.confirmTitle', { name: item.name }));
    this.els.confirm.hidden = false;
    this.els.confirmBuy.focus({ preventScroll: true });
    return true;
  }

  get confirming() { return !this.els.confirm.hidden; }

  cancelPurchase() {
    this.pending = null;
    this.els.confirm.hidden = true;
    this.els.action.focus({ preventScroll: true });
  }

  /** Compra confirmada: descuenta el saldo una sola vez (sin duplicados ni saldo negativo). */
  confirmPurchase() {
    const pending = this.pending;
    this.pending = null;
    this.els.confirm.hidden = true;
    if (!pending) return false;
    const out = this.deps.fragments.purchase(itemKey(pending.kind, pending.id), pending.price);
    if (out.ok) {
      this.deps.onPurchase();
      this.#note('collection.bought', { name: cosmetic(pending.kind, pending.id).name });
    }
    this.render();
    this.els.action.focus({ preventScroll: true });
    return out.ok;
  }

  #note(key, params) {
    clearTimeout(this.noteTimer);
    this.els.note.textContent = this.t(key, params);
    this.els.note.hidden = false;
    this.noteTimer = setTimeout(() => { this.els.note.hidden = true; }, 2600);
  }

  render() {
    const { t } = this;
    const balance = this.deps.fragments.balance;
    this.els.balanceValue.textContent = String(balance);
    this.els.balance.setAttribute('aria-label', t('fragments.balance', { n: balance }));
    for (const tab of this.els.tabs) {
      const on = tab.dataset.kind === this.kind;
      tab.setAttribute('aria-selected', String(on));
      tab.classList.toggle('is-active', on);
    }
    // Vista previa: el material y el fondo elegidos (comprados o no).
    const { material, backdrop } = this.preview;
    this.els.preview.dataset.material = material;
    this.els.preview.dataset.backdrop = backdrop;
    this.els.preview.setAttribute('aria-label', t('collection.preview', {
      material: cosmetic('material', material).name, backdrop: cosmetic('backdrop', backdrop).name,
    }));
    if (this.els.previewCanvas.dataset.theme !== backdrop) paintBackdrop(this.els.previewCanvas, backdrop, 320, 180);
    // Fondo animado (R5.3): sus capas, a la escala de la vista previa.
    const dpr = Math.min(2, this.section.ownerDocument.defaultView?.devicePixelRatio || 1);
    paintBackdropFx(this.els.previewFx, backdrop, 320, 180, dpr);
    this.els.preview.classList.toggle('is-prism', Boolean(cosmetic('material', material)?.animated || cosmetic('backdrop', backdrop)?.animated));
    // Acción del elemento elegido.
    const item = this.selected;
    const state = this.#state(this.kind, item.id);
    this.els.name.textContent = item.name;
    this.els.tag.hidden = !item.animated;
    this.els.tagText.textContent = t('collection.animated');
    const btn = this.els.action;
    btn.classList.toggle('btn-primary', state !== 'equipped');
    btn.dataset.state = state;
    if (state === 'locked') {
      const missing = item.price - balance;
      btn.disabled = missing > 0 || this.deps.testMode;
      btn.innerHTML = `<span>${t('collection.buy')}</span><span class="price">${FRAGMENT_ICON}${item.price}</span>`;
      if (missing > 0) btn.insertAdjacentHTML('beforeend', `<span class="missing">${t('collection.missing', { n: missing })}</span>`);
    } else {
      btn.disabled = state === 'equipped';
      btn.textContent = t(state === 'equipped' ? 'collection.equipped' : 'collection.equip');
    }
    this.#renderGrid();
  }

  #renderGrid() {
    const { t } = this;
    const kind = this.kind;
    const grid = this.els.grid;
    grid.dataset.kind = kind;
    // Las tarjetas se crean al cambiar de categoría; después solo cambia su estado.
    if (grid.dataset.built !== kind) {
      const doc = grid.ownerDocument;
      const cards = CATEGORIES[kind].map((item) => {
        const card = doc.createElement('button');
        card.type = 'button';
        card.className = 'btn cosmetic-card';
        card.setAttribute('role', 'listitem');
        card.dataset.id = item.id;
        card.innerHTML = '<span class="card-art" aria-hidden="true"></span><span class="card-name"></span>'
          + '<span class="card-meta"><span class="card-price"></span><span class="card-state"></span></span>';
        if (item.animated) {
          card.classList.add('is-prism');
          card.insertAdjacentHTML('beforeend', `<span class="card-badge" aria-hidden="true">${SPARKLE_ICON}</span>`
            + '<span class="prism-tag card-tag" aria-hidden="true"><span class="prism-tag-text"></span></span>');
        }
        const art = card.querySelector('.card-art');
        if (kind === 'material') {
          art.dataset.material = item.id;
          const pieces = grid.ownerDocument.createElement('span');
          pieces.className = 'grid card-pieces';
          drawArt(pieces, CARD_ART, 'card-piece');
          art.append(pieces);
        } else {
          art.dataset.backdrop = item.id;
          const canvas = grid.ownerDocument.createElement('canvas');
          canvas.className = 'card-backdrop';
          paintBackdrop(canvas, item.id, 120, 72, true);
          const frame = grid.ownerDocument.createElement('span');
          frame.className = 'card-frame';
          art.append(canvas, frame);
        }
        card.querySelector('.card-name').textContent = item.name;
        return card;
      });
      // Encabezado de la Prism Collection antes de su primer elemento (ocupa toda la fila).
      const first = cards.findIndex((card) => card.classList.contains('is-prism'));
      if (first >= 0) {
        const heading = doc.createElement('p');
        heading.className = 'prism-heading';
        heading.setAttribute('aria-hidden', 'true');
        heading.innerHTML = `<span class="prism-heading-icon">${SPARKLE_ICON}</span><span class="prism-heading-text"></span>`;
        cards.splice(first, 0, heading);
      }
      grid.replaceChildren(...cards);
      grid.dataset.built = kind;
    }
    const heading = grid.querySelector('.prism-heading-text');
    if (heading) heading.textContent = t('collection.prism');
    for (const card of grid.querySelectorAll('.cosmetic-card')) {
      const item = cosmetic(kind, card.dataset.id);
      const state = this.#state(kind, item.id);
      card.dataset.state = state;
      card.classList.toggle('is-selected', this.preview[kind] === item.id);
      card.setAttribute('aria-current', String(this.preview[kind] === item.id));
      const price = card.querySelector('.card-price');
      if (item.price === 0) price.textContent = t('collection.free');
      else price.innerHTML = `${FRAGMENT_ICON}${item.price}`;
      const stateKey = { locked: 'collection.locked', owned: 'collection.owned', equipped: 'collection.equipped' }[state];
      card.querySelector('.card-state').textContent = t(stateKey);
      const tag = card.querySelector('.card-tag .prism-tag-text');
      if (tag) tag.textContent = t('collection.animated');
      const label = item.price === 0 ? 'collection.item' : item.animated ? 'collection.itemPrism' : 'collection.itemPrice';
      card.setAttribute('aria-label', t(label, { name: item.name, price: item.price, state: t(stateKey) }));
    }
  }
}
