// Anuncios recompensados SIMULADOS para la demostración (no hay publicidad real).
//
// Implementa el mismo contrato que NoRewardedAds (src/ui/ads.js) y que tendrá la integración
// real de Monou: `available` y `show(placement)` → promesa que se resuelve a true solo si el
// anuncio se completa. Para sustituirlo basta con pasar otro objeto en `ads` (src/main.js); la
// lógica del juego no sabe nada de este simulador.
//
// Recompensas: recuperar una oportunidad (R6.1, D-58), tres en los retos diarios (R6.2.1) y recargar el Escáner o la Protección;
// reiniciar es gratuito (D-28).
// R4.1: también +10 Fragmentos, desde el menú (voluntario).
// La ventana dice claramente que es una demostración, dura unos 3 s, se puede cancelar (sin
// recompensa) y se puede usar tantas veces como se quiera. Sin banners ni anuncios automáticos.
import { CHANCE_ICON, FRAGMENT_ICON, PLAY_ICON, SCAN_ICON, SHIELD_ICON } from './icons.js?v=26749c4';

/** Icono de lo que da cada anuncio (R6.4). */
const REWARD_ICONS = {
  chance: CHANCE_ICON, 'daily-chances': CHANCE_ICON.repeat(3),
  'ability:scanner': SCAN_ICON, 'ability:protection': SHIELD_ICON, fragments: FRAGMENT_ICON,
};

const TEXTS = {
  es: {
    badge: 'Anuncio simulado',
    title: '{reward}',
    note: 'Demo · sin publicidad real',
    left: '{s} s',
    done: '✓',
    cancel: 'Cancelar',
    rewards: {
      chance: '+1 oportunidad', 'daily-chances': '+3 oportunidades',
      'ability:scanner': '+1 Escáner', 'ability:protection': '+1 Protección',
      fragments: '+10 Fragmentos',
    },
  },
  en: {
    badge: 'Simulated ad',
    title: '{reward}',
    note: 'Demo · not a real ad',
    left: '{s} s',
    done: '✓',
    cancel: 'Cancel',
    rewards: {
      chance: '+1 chance', 'daily-chances': '+3 chances',
      'ability:scanner': '+1 Scanner', 'ability:protection': '+1 Protection',
      fragments: '+10 Fragments',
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
        <div class="demo-ad-stage" aria-hidden="true"><span class="demo-ad-play">${PLAY_ICON}</span><span class="demo-ad-prize">${REWARD_ICONS[placement] ?? ''}</span></div>
        <p class="overlay-title demo-ad-title"></p>
        <p class="overlay-text demo-ad-note"></p>
        <div class="demo-ad-bar" aria-hidden="true"><span class="demo-ad-fill"></span></div>
        <p class="demo-ad-left" aria-live="polite"></p>
        <button class="btn demo-ad-cancel" type="button"></button>
      </div>`;
    el.dataset.placement = placement;
    const $ = (sel) => el.querySelector(sel);
    $('.demo-ad-badge').textContent = t.badge;
    $('.demo-ad-title').textContent = t.title.replace('{reward}', t.rewards[placement] ?? '—');
    $('.demo-ad-note').textContent = t.note;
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
