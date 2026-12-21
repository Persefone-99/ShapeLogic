// Anuncios recompensados SIMULADOS para la demostración (no hay publicidad real).
//
// Implementa el mismo contrato que NoRewardedAds (src/ui/ads.js) y que tendrá la integración
// real de Monou: `available` y `show(placement)` → promesa que se resuelve a true solo si el
// anuncio se completa. Para sustituirlo basta con pasar otro objeto en `ads` (src/main.js); la
// lógica del juego no sabe nada de este simulador.
//
// La ventana dice claramente que es una demostración, dura unos 3 s, se puede cancelar (sin
// recompensa) y se puede usar tantas veces como se quiera. Sin banners ni anuncios automáticos.

const TEXTS = {
  es: {
    badge: 'Anuncio de demostración',
    title: 'Anuncio simulado',
    note: 'Esto no es publicidad real: simula el anuncio recompensado de la versión final.',
    reward: 'Recompensa al terminar: {reward}',
    left: 'Quedan {s} s',
    done: 'Recompensa obtenida',
    cancel: 'Cancelar (sin recompensa)',
    rewards: {
      restart: 'reiniciar el nivel', undo: 'deshacer el último movimiento',
      'ability:scanner': '+1 carga de Escáner', 'ability:protection': '+1 carga de Protección',
    },
  },
  en: {
    badge: 'Demo ad',
    title: 'Simulated ad',
    note: 'This is not a real ad: it simulates the rewarded ad of the final version.',
    reward: 'Reward when it ends: {reward}',
    left: '{s} s left',
    done: 'Reward earned',
    cancel: 'Cancel (no reward)',
    rewards: {
      restart: 'restart the level', undo: 'undo the last move',
      'ability:scanner': '+1 Scanner charge', 'ability:protection': '+1 Protection charge',
    },
  },
};

export class SimulatedRewardedAds {
  /**
   * @param {{ container: HTMLElement, durationMs?: number, language?: () => string }} options
   *   `language` devuelve el idioma actual ('es' o 'en'); por defecto, el de <html lang>.
   */
  constructor({ container, durationMs = 3000, language } = {}) {
    this.container = container;
    this.durationMs = durationMs;
    this.language = language ?? (() => container?.ownerDocument?.documentElement.lang);
    this.current = null;
    this.shown = 0;
  }

  get available() { return Boolean(this.container) && !this.current; }

  /** Muestra el anuncio simulado. true solo si se completa; false si se cancela. */
  show(placement = '') {
    if (!this.available) return Promise.resolve(false);
    this.shown += 1;
    const doc = this.container.ownerDocument;
    const win = doc.defaultView;
    const t = TEXTS[this.language()] ?? TEXTS.es;
    const seconds = Math.ceil(this.durationMs / 1000);
    const el = doc.createElement('div');
    el.className = 'modal demo-ad';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', t.badge);
    el.innerHTML = `
      <div class="overlay-card modal-card demo-ad-card">
        <p class="demo-ad-badge"></p>
        <p class="overlay-title demo-ad-title"></p>
        <p class="overlay-text demo-ad-note"></p>
        <p class="demo-ad-reward"></p>
        <div class="demo-ad-bar" aria-hidden="true"><span class="demo-ad-fill"></span></div>
        <p class="demo-ad-left" aria-live="polite"></p>
        <button class="btn demo-ad-cancel" type="button"></button>
      </div>`;
    const $ = (sel) => el.querySelector(sel);
    $('.demo-ad-badge').textContent = t.badge;
    $('.demo-ad-title').textContent = t.title;
    $('.demo-ad-note').textContent = t.note;
    $('.demo-ad-reward').textContent = t.reward.replace('{reward}', t.rewards[placement] ?? '—');
    $('.demo-ad-left').textContent = t.left.replace('{s}', seconds);
    $('.demo-ad-cancel').textContent = t.cancel;
    const fill = $('.demo-ad-fill');
    fill.style.animationDuration = `${this.durationMs}ms`;
    this.container.append(el);
    this.container.dataset.ad = 'showing';
    $('.demo-ad-cancel').focus({ preventScroll: true });

    return new Promise((resolve) => {
      const started = win.performance.now();
      const finish = (rewarded) => {
        win.clearInterval(tick);
        win.clearTimeout(timer);
        doc.removeEventListener('keydown', onKey, true);
        el.remove();
        delete this.container.dataset.ad;
        this.current = null;
        resolve(rewarded);
      };
      const tick = win.setInterval(() => {
        const left = Math.max(0, Math.ceil((this.durationMs - (win.performance.now() - started)) / 1000));
        $('.demo-ad-left').textContent = left > 0 ? t.left.replace('{s}', left) : t.done;
      }, 200);
      // La recompensa se concede solo al completarse el anuncio.
      const timer = win.setTimeout(() => {
        $('.demo-ad-left').textContent = t.done;
        finish(true);
      }, this.durationMs);
      const onKey = (e) => {
        if (e.key !== 'Escape') return;
        e.stopPropagation();
        e.preventDefault();
        finish(false);
      };
      doc.addEventListener('keydown', onKey, true);
      $('.demo-ad-cancel').addEventListener('click', () => finish(false));
      this.current = { cancel: () => finish(false) };
    });
  }
}
