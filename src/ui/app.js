// Controlador de la interfaz: pantallas (menú, niveles, partida, ajustes y final), progreso,
// idioma y conexión de la lógica (Game) con el dibujo y los controles.
import { Game, STATUS } from '../core/game.js?v=a95e376';
import {
  continueLevel, emptyProgress, isCampaignComplete, isUnlocked, levelState, recordCompletion,
} from '../core/progress.js?v=a95e376';
import { attachPointerInput, cellFromPoint } from './input.js?v=a95e376';
import { fitGrid } from './layout.js?v=a95e376';
import { BoardView, buildShape, colorFor, fallSchedule, renderTarget } from './renderer.js?v=a95e376';
import { restoreGame, serializeGame } from '../core/savegame.js?v=a95e376';
import {
  createAbilityStore, createGameStore, createProgressStore, createSettingsStore, memoryStorage,
} from './storage.js?v=a95e376';
import { SilentAudio } from '../audio/engine.js?v=a95e376';
import { LANGUAGE_NAMES, LANGUAGES, levelName, normalizeLanguage, translate } from './i18n.js?v=a95e376';
import {
  ABILITY_IDS, abilitiesUsableOn, addCharges, consumeCharge, devAbilities, grantInitialCharges, markIntroSeen, UNLOCK_LEVEL,
} from '../core/abilities.js?v=a95e376';
import { abilityHint } from '../core/hints.js?v=a95e376';
import { ABILITY_ICONS } from './icons.js?v=a95e376';
import { NoRewardedAds } from './ads.js?v=a95e376';
import { attachBackdrop, LOGO_SVG, PRISM_DEFS } from './prism.js?v=a95e376';

// removeMs: desaparición de la pieza; fallCellMs: caída de una casilla (la duración crece con
// la raíz de la distancia: caída acelerada). Una caída de 8 casillas dura unos 370 ms.
const TIMING = { removeMs: 200, fallCellMs: 130 };

// Los textos se rellenan desde i18n.js según el idioma: data-i18n (texto), data-i18n-aria
// (aria-label) y data-i18n-title (title). El resto se escribe al mostrar cada pantalla.
const TEMPLATE = `
  <canvas class="backdrop" aria-hidden="true"></canvas>
  ${PRISM_DEFS}
  <section class="screen menu-screen" data-screen="menu" hidden>
    <div class="menu-hero">
      <div class="grid menu-art" aria-hidden="true"></div>
      <h1 class="title logo"><span class="logo-text">Shape Logic</span>${LOGO_SVG}</h1>
      <p class="subtitle" data-i18n="menu.subtitle"></p>
    </div>
    <div class="menu-actions">
      <button class="btn btn-primary play-btn" type="button">
        <span class="play-label"></span><span class="play-sub"></span>
      </button>
      <button class="btn levels-btn" type="button" data-i18n="menu.levels"></button>
      <button class="btn settings-btn" type="button" data-i18n="menu.settings"></button>
    </div>
    <p class="menu-progress"></p>
    <p class="notice menu-notice" hidden></p>
  </section>

  <section class="screen levels-screen" data-screen="levels" hidden>
    <header class="hud">
      <button class="btn back-btn" type="button" data-i18n="nav.menu"></button>
      <h2 class="screen-title" data-i18n="levels.title"></h2>
      <span class="levels-count"></span>
    </header>
    <div class="level-grid" role="list" data-i18n-aria="levels.list"></div>
    <p class="legend">
      <span class="legend-item"><span class="swatch is-completed"></span><span data-i18n="levels.completed"></span></span>
      <span class="legend-item"><span class="swatch is-available"></span><span data-i18n="levels.available"></span></span>
      <span class="legend-item"><span class="swatch is-locked"></span><span data-i18n="levels.locked"></span></span>
      <span class="legend-item"><span class="swatch is-unlock"></span><span data-i18n="levels.legendAbilities"></span></span>
    </p>
  </section>

  <section class="screen game-screen" data-screen="game" hidden>
    <header class="hud">
      <button class="btn pause-btn" type="button" data-i18n-aria="game.pause" data-i18n-title="game.pauseTitle">II</button>
      <div class="level-info"><span class="level-num"></span><span class="level-name"></span></div>
      <button class="btn undo-btn" type="button" data-i18n-aria="game.undoLabel" data-i18n-title="game.undoLabel" disabled>↶</button>
      <button class="btn restart" type="button" data-i18n="game.restart" data-i18n-aria="game.restartLabel" data-i18n-title="game.restartLabel"></button>
    </header>
    <p class="notice test-notice" hidden></p>
    <div class="target-row">
      <section class="target-area" data-i18n-aria="game.targetLabel">
        <div class="label" data-i18n="game.target"></div>
        <div class="fit target-fit"><div class="grid target"></div></div>
      </section>
      <div class="abilities" role="group" data-i18n-aria="abilities.group" hidden>
        ${ABILITY_IDS.map((id) => `
        <button class="btn ability-btn ${id}-btn" type="button" data-ability="${id}">
          ${ABILITY_ICONS[id]}<span class="ability-count"></span>
        </button>`).join('')}
      </div>
    </div>
    <section class="board-area">
      <div class="fit board-fit"><div class="grid board" data-i18n-aria="game.board"></div></div>
      <div class="overlay result-overlay" hidden>
        <div class="overlay-card">
          <p class="overlay-title"></p>
          <p class="overlay-text"></p>
          <button class="btn overlay-undo-btn" type="button" hidden></button>
          <button class="btn overlay-btn" type="button" hidden></button>
        </div>
      </div>
      <div class="overlay abilities-intro" role="dialog" data-i18n-aria="intro.title" hidden>
        <div class="overlay-card intro-card">
          <p class="overlay-title" data-i18n="intro.title"></p>
          <p class="intro-line intro-scanner">${ABILITY_ICONS.scanner}<span data-i18n="intro.scanner"></span></p>
          <p class="intro-line intro-protection">${ABILITY_ICONS.protection}<span data-i18n="intro.protection"></span></p>
          <p class="overlay-text" data-i18n="intro.charges"></p>
          <button class="btn btn-primary intro-ok-btn" type="button" data-i18n="intro.ok"></button>
        </div>
      </div>
    </section>
    <p class="hint" data-i18n="game.hint"></p>
    <p class="ability-message" role="status" aria-live="polite" hidden></p>
    <div class="modal pause-modal" role="dialog" aria-modal="true" data-i18n-aria="pause.title" hidden>
      <div class="overlay-card modal-card">
        <p class="overlay-title" data-i18n="pause.title"></p>
        <button class="btn btn-primary resume-btn" type="button" data-i18n="pause.resume"></button>
        <button class="btn pause-restart-btn" type="button" data-i18n="pause.restart"></button>
        <button class="btn pause-settings-btn" type="button" data-i18n="pause.settings"></button>
        <button class="btn pause-menu-btn" type="button" data-i18n="pause.menu"></button>
      </div>
    </div>
  </section>

  <section class="screen settings-screen" data-screen="settings" hidden>
    <header class="hud">
      <button class="btn settings-back-btn" type="button" data-i18n="nav.back"></button>
      <h2 class="screen-title" data-i18n="settings.title"></h2>
      <span class="hud-balance" aria-hidden="true"></span>
    </header>
    <div class="settings-body">
      <section class="settings-group">
        <h3 class="settings-heading" data-i18n="settings.sound"></h3>
        <div class="audio-toggles" role="group" data-i18n-aria="settings.sound">
          <button class="btn toggle music-toggle" type="button" data-setting="music" aria-pressed="true">
            <span class="toggle-light" aria-hidden="true"></span><span data-i18n="settings.music"></span><span class="toggle-state"></span>
          </button>
          <button class="btn toggle sfx-toggle" type="button" data-setting="sfx" aria-pressed="true">
            <span class="toggle-light" aria-hidden="true"></span><span data-i18n="settings.sfx"></span><span class="toggle-state"></span>
          </button>
        </div>
      </section>
      <section class="settings-group">
        <h3 class="settings-heading" data-i18n="settings.language"></h3>
        <div class="language-options" role="radiogroup" data-i18n-aria="settings.language">
          ${LANGUAGES.map((lang) => `
          <button class="btn toggle lang-btn" type="button" role="radio" aria-checked="false" data-lang="${lang}" lang="${lang}">
            <span class="toggle-light" aria-hidden="true"></span>${LANGUAGE_NAMES[lang]}
          </button>`).join('')}
        </div>
      </section>
    </div>
  </section>

  <section class="screen final-screen" data-screen="final" hidden>
    <div class="menu-hero">
      <div class="grid menu-art" aria-hidden="true"></div>
      <h1 class="title" data-i18n="final.title"></h1>
      <p class="subtitle final-text"></p>
    </div>
    <div class="menu-actions">
      <button class="btn btn-primary final-menu-btn" type="button" data-i18n="final.menu"></button>
      <button class="btn final-levels-btn" type="button" data-i18n="final.levels"></button>
    </div>
  </section>
`;

// Composición decorativa del menú (piezas de la propia estética del juego).
const MENU_ART = { cols: 7, rows: 3, pieces: [
  [[0, 2], [1, 2], [0, 1]], [[1, 1], [2, 1], [2, 2]], [[3, 0], [3, 1], [3, 2]],
  [[4, 2], [5, 2], [6, 2]], [[4, 1], [5, 1], [5, 0]], [[6, 1]],
] };

export class App {
  /**
   * @param {HTMLElement} root
   * @param {{
   *   levels: object[],
   *   store?: ReturnType<typeof createProgressStore>,
   *   games?: ReturnType<typeof createGameStore>,   // partidas incompletas por nivel
   *   startScreen?: 'menu' | 'game',
   *   startIndex?: number,
   *   testMode?: boolean,      // acceso directo ?level=N: no guarda ni desbloquea
   *   animate?: boolean,
   *   autoAdvanceMs?: number,
   *   audio?: import('../audio/engine.js').AudioEngine,      // por defecto, silencioso
   *   settings?: ReturnType<typeof createSettingsStore>,     // ajustes de audio e idioma
   *   abilities?: ReturnType<typeof createAbilityStore>,     // cargas de las habilidades
   *   ads?: NoRewardedAds,                                   // anuncios recompensados (interfaz para M5)
   * }} options
   */
  constructor(root, {
    levels, store, games, startScreen = 'menu', startIndex = 0, testMode = false, animate = true, autoAdvanceMs = 1400,
    audio, settings, abilities, ads,
  }) {
    this.root = root;
    this.levels = levels;
    this.testMode = testMode;
    this.store = store ?? createProgressStore({ storage: memoryStorage(), levelCount: levels.length });
    this.games = games ?? createGameStore({ storage: memoryStorage() });
    this.audio = audio ?? new SilentAudio();
    this.settings = settings ?? createSettingsStore({ storage: memoryStorage() });
    this.timing = animate ? TIMING : { removeMs: 0, fallCellMs: 0 };
    this.autoAdvanceMs = autoAdvanceMs;
    this.token = 0;
    this.timer = null;
    this.paused = false;

    const loaded = this.store.load();
    this.progress = loaded.progress ?? emptyProgress();
    this.loadIssue = loaded.issue;
    // Habilidades. En modo prueba, cargas en memoria y recargas de desarrollo directas,
    // aisladas de las reales; en modo normal no hay anuncios ni recargas en este hito.
    this.abilityStore = abilities ?? (testMode
      ? createAbilityStore({ storage: null, initial: devAbilities() })
      : createAbilityStore({ storage: memoryStorage() }));
    this.ads = ads ?? new NoRewardedAds();
    this.abilities = this.abilityStore.get();
    this.hint = null;
    this.messageKeys = null;
    this.justUnlocked = false;
    // Quien ya había superado el nivel 15 recibe aquí sus cargas iniciales (una sola vez).
    this.#grantAbilities();

    root.classList.add('app');
    root.classList.toggle('no-motion', !animate);
    root.innerHTML = TEMPLATE;
    // Fondo Prism (Canvas): se dibuja una vez por tamaño de ventana.
    this.detachBackdrop = attachBackdrop(root.querySelector('.backdrop'));
    const $ = (sel) => root.querySelector(sel);
    this.els = {
      screens: [...root.querySelectorAll('.screen')],
      playBtn: $('.play-btn'), playLabel: $('.play-label'), playSub: $('.play-sub'),
      levelsBtn: $('.levels-btn'), settingsBtn: $('.settings-btn'),
      menuProgress: $('.menu-progress'), menuNotice: $('.menu-notice'),
      backBtn: $('.back-btn'), levelGrid: $('.level-grid'), levelsCount: $('.levels-count'),
      pauseBtn: $('.pause-btn'), levelNum: $('.level-num'), levelName: $('.level-name'), restart: $('.restart'), undo: $('.undo-btn'), overlayUndo: $('.overlay-undo-btn'),
      testNotice: $('.test-notice'),
      target: $('.target'), targetFit: $('.target-fit'), board: $('.board'), boardFit: $('.board-fit'),
      overlay: $('.result-overlay'), overlayTitle: $('.result-overlay .overlay-title'),
      overlayText: $('.result-overlay .overlay-text'), overlayBtn: $('.result-overlay .overlay-btn'),
      pauseModal: $('.pause-modal'), resumeBtn: $('.resume-btn'),
      pauseRestartBtn: $('.pause-restart-btn'), pauseSettingsBtn: $('.pause-settings-btn'),
      pauseMenuBtn: $('.pause-menu-btn'),
      settingsBackBtn: $('.settings-back-btn'),
      finalText: $('.final-text'), finalMenuBtn: $('.final-menu-btn'), finalLevelsBtn: $('.final-levels-btn'),
      abilities: $('.abilities'), abilityBtns: [...root.querySelectorAll('.ability-btn')],
      intro: $('.abilities-intro'), introOk: $('.intro-ok-btn'),
      hint: $('.hint'), message: $('.ability-message'),
    };
    this.view = new BoardView(this.els.board);
    for (const art of root.querySelectorAll('.menu-art')) drawMenuArt(art);

    const on = (el, fn) => el.addEventListener('click', fn);
    on(this.els.playBtn, () => this.startLevel(continueLevel(this.progress, this.levels.length) - 1));
    on(this.els.levelsBtn, () => this.openLevels());
    on(this.els.backBtn, () => this.openMenu());
    on(this.els.levelGrid, (e) => {
      const btn = e.target.closest('.level-btn');
      if (btn && !btn.disabled) this.startLevel(Number(btn.dataset.level) - 1);
    });
    on(this.els.restart, () => this.requestRestart());
    on(this.els.undo, () => this.requestUndo());
    on(this.els.overlayUndo, () => this.requestUndo());
    on(this.els.overlayBtn, () => this.overlayAction?.());
    on(this.els.pauseBtn, () => this.pause());
    on(this.els.resumeBtn, () => this.resume());
    on(this.els.pauseRestartBtn, () => { this.resume(); this.requestRestart(); });
    on(this.els.pauseSettingsBtn, () => this.openSettings());
    on(this.els.pauseMenuBtn, () => this.openMenu());
    on(this.els.settingsBtn, () => this.openSettings());
    on(this.els.settingsBackBtn, () => this.closeSettings());
    on(this.els.finalMenuBtn, () => this.openMenu());
    on(this.els.finalLevelsBtn, () => this.openLevels());
    for (const btn of this.els.abilityBtns) on(btn, () => this.useAbility(btn.dataset.ability));
    on(this.els.introOk, () => this.dismissIntro());

    this.onKey = (e) => {
      if (e.key !== 'Escape' || this.adPending) return; // el anuncio gestiona su propio Escape
      if (this.screen === 'settings') this.closeSettings();
      else if (this.screen !== 'game') return;
      else if (this.paused) this.resume();
      else this.pause();
    };
    root.ownerDocument.addEventListener('keydown', this.onKey);

    // ---------- Audio ----------
    // Los navegadores solo permiten sonar tras una interacción: cada gesto intenta
    // desbloquear (crear o reanudar) el audio; repetirlo no duplica nada.
    const doc = root.ownerDocument;
    this.onGesture = () => this.audio.unlock();
    this.gestureEvents = ['pointerdown', 'pointerup', 'touchend', 'keydown', 'click'];
    for (const type of this.gestureEvents) doc.addEventListener(type, this.onGesture, { capture: true, passive: true });
    this.onVisibility = () => this.audio.setHidden(doc.visibilityState === 'hidden');
    doc.addEventListener('visibilitychange', this.onVisibility);
    // Sonido de los botones de la interfaz (los del tablero tienen los suyos). Las habilidades
    // suenan en useAbility: con su sonido propio si muestran una pista y con el clic si no.
    root.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn');
      if (btn && !btn.disabled && !btn.classList.contains('ability-btn')) this.audio.play('click');
    });
    for (const btn of root.querySelectorAll('.toggle[data-setting]')) {
      on(btn, () => this.setAudioSetting(btn.dataset.setting, btn.getAttribute('aria-pressed') !== 'true'));
    }
    for (const btn of root.querySelectorAll('.lang-btn')) on(btn, () => this.setLanguage(btn.dataset.lang));
    // El idioma se aplica antes de mostrar la primera pantalla.
    this.lang = normalizeLanguage(this.settings.get().language);
    this.applyAudioSettings(this.settings.get());
    this.applyLanguage(this.lang);
    this.onVisibility();

    this.detachInput = attachPointerInput(this.els.board, {
      onTap: (p) => this.handleTap(p),
      onHover: (p) => this.handleHover(p),
    });
    this.resizeObserver = new ResizeObserver(() => this.layout());
    this.resizeObserver.observe(this.els.targetFit);
    this.resizeObserver.observe(this.els.boardFit);

    this.els.testNotice.hidden = !testMode;
    if (startScreen !== 'game' || !this.startLevel(startIndex)) this.openMenu();
  }

  get level() {
    return this.levels[this.index];
  }

  /** Texto de la interfaz en el idioma actual. */
  t(key, params) {
    return translate(this.lang, key, params);
  }

  // ---------- Ajustes (audio e idioma) ----------

  /** Activa o desactiva la música (`music`) o los efectos (`sfx`) y guarda la preferencia. */
  setAudioSetting(name, on) {
    if (name !== 'music' && name !== 'sfx') return;
    this.applyAudioSettings(this.settings.set({ [name]: on }));
  }

  applyAudioSettings({ music, sfx }) {
    this.audio.setMusic(music);
    this.audio.setSfx(sfx);
    this.root.dataset.music = String(music);
    this.root.dataset.sfx = String(sfx);
    this.#renderAudioToggles();
  }

  #renderAudioToggles() {
    const values = { music: this.root.dataset.music === 'true', sfx: this.root.dataset.sfx === 'true' };
    for (const btn of this.root.querySelectorAll('.toggle[data-setting]')) {
      const value = values[btn.dataset.setting];
      btn.setAttribute('aria-pressed', String(value));
      btn.querySelector('.toggle-state').textContent = this.t(value ? 'settings.on' : 'settings.off');
    }
  }

  /** Cambia el idioma, lo guarda y lo aplica al momento (sin tocar la partida ni el progreso). */
  setLanguage(lang) {
    if (!LANGUAGES.includes(lang)) return;
    this.applyLanguage(this.settings.set({ language: lang }).language);
  }

  /** Escribe todos los textos visibles en `lang`, también los de la pantalla y el mensaje actuales. */
  applyLanguage(lang) {
    this.lang = normalizeLanguage(lang);
    this.root.lang = this.lang;
    this.root.dataset.lang = this.lang;
    this.root.ownerDocument.documentElement.lang = this.lang;
    for (const el of this.root.querySelectorAll('[data-i18n]')) el.textContent = this.t(el.dataset.i18n);
    for (const el of this.root.querySelectorAll('[data-i18n-aria]')) el.setAttribute('aria-label', this.t(el.dataset.i18nAria));
    for (const el of this.root.querySelectorAll('[data-i18n-title]')) el.title = this.t(el.dataset.i18nTitle);
    for (const btn of this.root.querySelectorAll('.lang-btn')) {
      btn.setAttribute('aria-checked', String(btn.dataset.lang === this.lang));
    }
    this.#renderAudioToggles();
    this.els.testNotice.textContent = this.t('notice.test');
    this.#renderMenu();
    this.#renderLevelLabels();
    this.#renderFinal();
    if (this.level) this.#renderLevelInfo();
    if (this.overlayKeys) this.#renderOverlay();
    if (this.level) this.#renderAbilities();
    if (this.messageKeys) this.#renderMessage();
  }

  /** Abre los ajustes desde el menú o desde la pausa (la partida sigue en pausa debajo). */
  openSettings() {
    const fromGame = this.screen === 'game';
    if (!fromGame) this.#leaveGame();
    this.settingsFrom = fromGame ? 'game' : 'menu';
    this.root.dataset.settingsFrom = this.settingsFrom;
    this.showScreen('settings');
  }

  /** Vuelve de los ajustes a donde se abrieron: al menú o a la pausa de la partida. */
  closeSettings() {
    if (this.screen !== 'settings') return;
    if (this.settingsFrom === 'game') {
      this.showScreen('game');
      this.els.pauseSettingsBtn.focus({ preventScroll: true });
    } else {
      this.openMenu();
    }
  }

  // ---------- Pantallas ----------

  showScreen(name) {
    const changed = this.screen !== name;
    this.screen = name;
    this.root.dataset.screen = name;
    // Los ajustes abiertos desde la pausa tapan la partida sin ocultarla (display): así no se
    // reinician sus animaciones ni su disposición al volver.
    const covered = name === 'settings' && this.settingsFrom === 'game' ? 'game' : null;
    if (name !== 'settings') delete this.root.dataset.settingsFrom;
    for (const s of this.els.screens) {
      const isCovered = s.dataset.screen === covered;
      s.hidden = s.dataset.screen !== name && !isCovered;
      s.inert = isCovered;
      s.classList.toggle('is-covered', isCovered);
      // Transición suave entre pantallas (solo opacidad: no desplaza los elementos).
      if (!s.hidden && !isCovered && changed) {
        s.classList.remove('screen-in');
        void s.offsetWidth;
        s.classList.add('screen-in');
      }
    }
    if (name === 'game') this.layout();
  }

  /** Detiene la partida en curso (animaciones y paso automático). */
  #leaveGame() {
    this.token += 1;
    clearTimeout(this.timer);
    this.paused = false;
    this.audio.setPaused(false);
    this.els.pauseModal.hidden = true;
    this.root.dataset.paused = 'false';
    this.setBusy(false);
    this.#clearHint();
    this.els.intro.hidden = true;
  }

  openMenu() {
    this.#leaveGame();
    this.#renderMenu();
    this.showScreen('menu');
  }

  #renderMenu() {
    const total = this.levels.length;
    const next = continueLevel(this.progress, total);
    const started = this.progress.completed > 0;
    this.els.playLabel.textContent = this.t(started ? 'menu.continue' : 'menu.play');
    this.els.playSub.textContent = this.t('level.short', { n: next });
    this.els.playBtn.dataset.level = String(next);
    this.els.menuProgress.textContent = isCampaignComplete(this.progress, total)
      ? this.t('menu.complete', { total })
      : this.t('menu.progress', { done: this.progress.completed, total });
    const notice = this.#notice();
    this.els.menuNotice.textContent = notice ? this.t(notice) : '';
    this.els.menuNotice.hidden = !notice;
  }

  /** Clave del aviso del menú, o '' si no hay ninguno. */
  #notice() {
    if (this.testMode) return 'notice.test';
    if (!this.store.available) return 'notice.noStorage';
    if (this.loadIssue === 'dañado') return 'notice.progressDamaged';
    if (this.games.issue === 'dañado') return 'notice.gamesDamaged';
    return '';
  }

  openLevels() {
    this.#leaveGame();
    const total = this.levels.length;
    const buttons = this.levels.map((level, i) => {
      const n = i + 1;
      const state = levelState(this.progress, n);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn level-btn is-${state}`;
      btn.dataset.level = String(n);
      btn.dataset.state = state;
      btn.setAttribute('role', 'listitem');
      btn.textContent = String(n);
      btn.disabled = state === 'locked';
      // El nivel 15 lleva un pequeño indicador: al superarlo se desbloquean las habilidades.
      if (n === UNLOCK_LEVEL) {
        btn.classList.add('unlocks-abilities');
        btn.insertAdjacentHTML('beforeend', '<span class="unlock-badge" aria-hidden="true"></span>');
      }
      return btn;
    });
    this.els.levelGrid.replaceChildren(...buttons);
    this.#renderLevelLabels();
    this.els.levelsCount.textContent = `${this.progress.completed}/${total}`;
    this.showScreen('levels');
    this.els.levelGrid.querySelector('.is-available')?.scrollIntoView?.({ block: 'nearest' });
  }

  #renderLevelLabels() {
    for (const btn of this.els.levelGrid.querySelectorAll('.level-btn')) {
      const state = this.t(`levels.${btn.dataset.state}`);
      const unlocks = Number(btn.dataset.level) === UNLOCK_LEVEL;
      const label = this.t(unlocks ? 'levels.buttonUnlock' : 'levels.button', { n: btn.dataset.level, state });
      btn.setAttribute('aria-label', label);
      if (unlocks) btn.title = label;
    }
  }

  /** Abre un nivel. Fuera del modo de prueba solo se pueden abrir niveles desbloqueados. */
  startLevel(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.levels.length) return false;
    if (!this.testMode && !isUnlocked(this.progress, index + 1)) return false;
    this.#leaveGame();
    this.loadLevel(index);
    this.showScreen('game');
    return true;
  }

  showFinal() {
    this.#leaveGame();
    this.#renderFinal();
    this.showScreen('final');
  }

  #renderFinal() {
    this.els.finalText.textContent = this.t('final.text', { total: this.levels.length });
  }

  // ---------- Habilidades (Escáner y Protección) ----------

  /**
   * Concede las cargas iniciales si corresponde (nivel 15 superado y aún no concedidas) y
   * las guarda. Devuelve true si se acaban de conceder.
   */
  #grantAbilities() {
    const next = grantInitialCharges(this.abilities, this.progress);
    if (next === this.abilities) return false;
    this.#saveAbilities(next);
    return true;
  }

  #saveAbilities(next) {
    this.abilities = this.abilityStore.set(next);
    if (this.els) this.#renderAbilities();
  }

  /** ¿Se pueden usar las habilidades en el nivel actual? (desbloqueadas y desde el nivel 16) */
  #abilitiesAvailable() {
    return Boolean(this.level) && abilitiesUsableOn(this.index + 1) && this.abilities.granted;
  }

  #renderAbilities() {
    const available = this.#abilitiesAvailable();
    this.els.abilities.hidden = !available;
    this.root.dataset.abilities = String(available);
    if (!available) return;
    const playing = this.game?.status === STATUS.PLAYING;
    for (const btn of this.els.abilityBtns) {
      const id = btn.dataset.ability;
      const count = this.abilities.charges[id];
      const name = this.t(`ability.${id}`);
      const label = count === 0 ? this.t('ability.empty', { name })
        : this.t(count === 1 ? 'ability.chargesOne' : 'ability.chargesMany', { name, count });
      btn.dataset.charges = String(count);
      btn.classList.toggle('is-empty', count === 0);
      btn.classList.toggle('is-active', this.hint?.ability === id);
      btn.setAttribute('aria-label', label);
      btn.title = label;
      btn.disabled = !playing;
      btn.querySelector('.ability-count').textContent = count === 0 ? this.t('ability.adBadge') : String(count);
    }
  }

  /**
   * Usa una habilidad: resalta la pieza de la pista y gasta una carga. Si no hay ninguna
   * pista válida no se gasta nada. Sin cargas, ofrece la recarga (anuncio en M5).
   */
  async useAbility(id) {
    if (!ABILITY_IDS.includes(id) || !this.#abilitiesAvailable()) return false;
    if (this.screen !== 'game' || this.paused || this.busy || this.game.status !== STATUS.PLAYING) {
      this.audio.play('click');
      return false;
    }
    // La misma pista ya está a la vista: no se gasta otra carga.
    if (this.hint?.ability === id) {
      this.audio.play(id);
      this.#showMessage(`hint.${id}`);
      return true;
    }
    if (this.abilities.charges[id] <= 0) {
      this.audio.play('click');
      return this.#rechargeAbility(id);
    }
    const piece = abilityHint(id, this.game.state, this.level.target, this.game.protected);
    if (!piece) {
      this.audio.play('click');
      this.#showMessage(id === 'protection' && this.game.protected.size ? 'hint.allProtected' : 'hint.none', {}, 'warn');
      return false;
    }
    this.audio.play(id);
    this.#saveAbilities(consumeCharge(this.abilities, id));
    // Protección: la pieza queda protegida de verdad durante todo el intento (se guarda).
    if (id === 'protection') {
      this.game.protect(piece);
      this.#persist(this.game.status);
      this.#renderProtection();
      this.#renderAbilities();
      this.#showMessage('hint.protection', {}, id);
      return true;
    }
    this.hint = { ability: id, piece };
    this.root.dataset.hint = id;
    this.root.dataset.hintPiece = piece;
    this.view.setHint(piece, id, ABILITY_ICONS[id]);
    this.#renderAbilities();
    this.#showMessage(`hint.${id}`, {}, id);
    return true;
  }

  /**
   * Recarga sin cargas. Modo prueba: recarga de desarrollo directa (en memoria, aislada de las
   * cargas reales; no simula ningún anuncio). Modo normal: anuncio recompensado (M5); en este
   * hito no hay anuncios, así que solo se indica que se podrá recargar y no se concede nada.
   */
  async #rechargeAbility(id) {
    const name = { key: `ability.${id}` };
    if (this.testMode) {
      this.#saveAbilities(addCharges(this.abilities, id, 1));
      this.#showMessage('hint.devRecharge', { name }, id);
      return true;
    }
    if (!this.ads.available) {
      this.#showMessage('hint.empty', { name }, 'warn');
      return false;
    }
    if (this.adPending) return false;
    this.adPending = true;
    let rewarded = false;
    try { rewarded = await this.ads.show(`ability:${id}`); } catch { rewarded = false; } finally { this.adPending = false; }
    const stillHere = this.screen === 'game';
    if (!rewarded) {
      if (stillHere) this.#showMessage('hint.adFailed', {}, 'warn');
      return false;
    }
    // La recompensa se concede aunque el jugador haya cambiado de pantalla mientras tanto.
    this.#saveAbilities(addCharges(this.abilities, id, 1));
    if (stillHere) this.#showMessage('hint.recharged', { name }, id);
    return true;
  }

  /** Escudos de las piezas protegidas (permanentes en el intento; no son una pista). */
  #renderProtection() {
    const ids = this.game.status === STATUS.WON ? [] : [...this.game.protected];
    this.view.setProtected(ids, ABILITY_ICONS.protection);
    if (ids.length) this.root.dataset.protected = ids.join(',');
    else delete this.root.dataset.protected;
  }

  #clearHint() {
    this.hint = null;
    delete this.root.dataset.hint;
    delete this.root.dataset.hintPiece;
    this.view.setHint(null);
    this.#hideMessage();
    if (this.els && this.level) this.#renderAbilities();
  }

  /**
   * Mensaje breve en la línea de ayuda (se traduce si cambia el idioma). Los parámetros
   * { key } se traducen al mostrarlo. Desaparece con el siguiente movimiento o a los 6 s.
   */
  #showMessage(key, params = {}, tone = 'info') {
    this.messageKeys = { key, params, tone };
    this.#renderMessage();
    clearTimeout(this.messageTimer);
    this.messageTimer = setTimeout(() => this.#hideMessage(), 6000);
  }

  #renderMessage() {
    const { key, params, tone } = this.messageKeys;
    const resolved = Object.fromEntries(Object.entries(params).map(([k, v]) => [k, v?.key ? this.t(v.key) : v]));
    this.els.message.textContent = this.t(key, resolved);
    this.els.message.dataset.tone = tone;
    this.els.message.hidden = false;
    this.els.hint.hidden = true;
  }

  #hideMessage() {
    clearTimeout(this.messageTimer);
    this.messageKeys = null;
    if (!this.els) return;
    this.els.message.hidden = true;
    this.els.hint.hidden = false;
  }

  /** Explicación breve de las habilidades, una sola vez, al llegar al primer nivel en que se usan. */
  #maybeShowIntro() {
    const show = this.#abilitiesAvailable() && !this.abilities.introSeen && this.game.status === STATUS.PLAYING;
    this.els.intro.hidden = !show;
  }

  dismissIntro() {
    this.els.intro.hidden = true;
    this.#saveAbilities(markIntroSeen(this.abilities));
  }

  // ---------- Pausa ----------

  pause() {
    if (this.screen !== 'game' || this.game.status === STATUS.WON) return;
    this.paused = true;
    this.audio.setPaused(true);
    this.root.dataset.paused = 'true';
    this.els.pauseModal.hidden = false;
    this.els.resumeBtn.focus({ preventScroll: true });
  }

  resume() {
    this.paused = false;
    this.audio.setPaused(false);
    this.root.dataset.paused = 'false';
    this.els.pauseModal.hidden = true;
  }

  // ---------- Partida ----------

  loadLevel(index) {
    this.index = index;
    this.game = this.#resumeOrStart(this.level);
    this.#renderLevelInfo();
    renderTarget(this.els.target, this.level);
    this.view.setup(this.level);
    this.#reset();
    this.layout();
    // Una partida recuperada en derrota vuelve a mostrar su mensaje (sin repetir el sonido).
    if (this.game.status === STATUS.LOST) this.onLose({ silent: true });
  }

  #renderLevelInfo() {
    this.els.levelNum.textContent = this.t('level.of', { n: this.index + 1, total: this.levels.length });
    this.els.levelName.textContent = levelName(this.level, this.lang);
  }

  /** Recupera la partida incompleta guardada del nivel, o empieza una nueva. */
  #resumeOrStart(level) {
    const saved = this.games.get(level.id);
    const { game } = saved ? restoreGame(level, saved) : { game: null };
    if (saved && !game) this.games.set(level.id, null); // dañada o de otra versión del nivel
    this.root.dataset.resumed = String(Boolean(game));
    return game ?? new Game(level);
  }

  /**
   * Reinicio del nivel; también interrumpe animaciones en curso y descarta la partida
   * guardada. PROVISIONAL (desarrollo): en M5 requerirá ver un anuncio recompensado.
   */
  restart() {
    this.game.restart();
    this.games.set(this.level.id, null);
    this.view.setup(this.level);
    this.#reset();
  }

  #reset() {
    this.token += 1;
    clearTimeout(this.timer);
    this.hideOverlay();
    this.view.render(this.game.pieces);
    this.#renderProtection();
    this.setBusy(false);
    this.setStatus(this.game.status);
    this.root.dataset.level = String(this.index + 1);
    this.#clearHint();
    this.#renderAbilities();
    this.#maybeShowIntro();
  }

  layout() {
    if (!this.level) return;
    const fitInto = (container, grid) => {
      const { width, height } = container.getBoundingClientRect();
      if (!width || !height) return;
      const size = fitGrid(width, height, this.level.width, this.level.height);
      grid.style.width = `${size.width}px`;
      grid.style.height = `${size.height}px`;
    };
    fitInto(this.els.targetFit, this.els.target);
    fitInto(this.els.boardFit, this.els.board);
  }

  setBusy(busy) {
    this.busy = busy;
    this.root.dataset.busy = String(busy);
    this.#renderUndo();
  }

  setStatus(status) {
    this.root.dataset.status = status;
    this.#renderAbilities();
    this.#renderUndo();
  }

  // ---------- Reiniciar y deshacer con anuncio recompensado (D-09) ----------

  #canUndo() {
    return this.screen === 'game' && !this.busy && Boolean(this.game?.history.length) && this.game.status !== STATUS.WON;
  }

  #renderUndo() {
    if (this.els?.undo) this.els.undo.disabled = !this.#canUndo();
  }

  /**
   * Muestra un anuncio recompensado y devuelve true solo si se completó y el jugador sigue en
   * la misma partida. Sin servicio de anuncios (pruebas y desarrollo) no hay anuncio: true.
   */
  async #rewarded(placement) {
    if (!this.ads.available) return !this.adPending;
    const level = this.level;
    this.adPending = true;
    let ok = false;
    try { ok = await this.ads.show(placement); } catch { ok = false; } finally { this.adPending = false; }
    if (!ok && this.screen === 'game') this.#showMessage('ad.cancelled', {}, 'warn');
    return ok && this.screen === 'game' && this.level === level;
  }

  /**
   * Reiniciar desde la interfaz: requiere un anuncio, salvo si aún no se ha movido nada. Sin
   * servicio de anuncios (pruebas y desarrollo) se reinicia al momento, como antes.
   * @returns {boolean | Promise<boolean>}
   */
  requestRestart() {
    if (this.screen !== 'game' || this.adPending) return false;
    const needsAd = this.game.moves > 0 || this.game.status !== STATUS.PLAYING;
    if (!needsAd || !this.ads.available) {
      this.restart();
      return true;
    }
    return this.#rewarded('restart').then((ok) => {
      if (ok) this.restart();
      return ok;
    });
  }

  /** Deshacer el último movimiento (también tras una derrota) con un anuncio. */
  requestUndo() {
    if (!this.#canUndo() || this.adPending) return false;
    if (!this.ads.available) return this.undo();
    return this.#rewarded('undo').then((ok) => ok && this.undo());
  }

  /** Restaura el estado anterior al último movimiento y lo guarda. */
  undo() {
    if (!this.#canUndo() || !this.game.undo()) return false;
    this.#persist(this.game.status);
    this.#reset();
    return true;
  }

  pieceAtPoint({ clientX, clientY }) {
    const cell = cellFromPoint(this.els.board.getBoundingClientRect(), this.level.width, this.level.height, clientX, clientY);
    return cell ? this.game.pieceAt(cell.x, cell.y) : null;
  }

  handleHover(point) {
    if (this.busy || this.paused || this.game.status !== STATUS.PLAYING) return this.view.setHover(null);
    const id = point ? this.pieceAtPoint(point) : null;
    this.view.setHover(id);
    this.els.board.style.cursor = id ? 'pointer' : '';
  }

  async handleTap(point) {
    // Durante la caída o la pausa se ignoran los toques.
    if (this.busy || this.paused || this.screen !== 'game' || this.game.status !== STATUS.PLAYING) return;
    const id = this.pieceAtPoint(point);
    if (!id) return;
    // Pieza protegida: no se elimina; solo late el escudo.
    if (this.game.isProtected(id)) {
      this.view.pulseShield(id);
      this.audio.play('click');
      return;
    }
    const token = this.token;
    this.setBusy(true);
    this.view.setHover(null);
    // Las indicaciones de las habilidades desaparecen al hacer un movimiento.
    this.#clearHint();
    const result = this.game.remove(id);
    // El estado lógico ya es estable: se guarda antes de la animación (sobrevive a salir,
    // recargar o cerrar mientras las piezas caen).
    this.#persist(result.status);
    const removed = this.level.pieces.find((p) => p.id === id);
    this.audio.play('remove', { game: true, step: this.game.moves - 1, size: removed?.cells.length });
    await this.view.animateRemoval(id, this.timing.removeMs);
    if (token !== this.token) return;
    // Un golpe por cada momento de aterrizaje; las piezas que llegan a la vez suenan una vez.
    for (const { at, count } of fallSchedule(result.falls, this.timing.fallCellMs)) {
      this.audio.play('land', { game: true, delay: at / 1000, weight: count });
    }
    await this.view.animateFalls(this.game.pieces, result.falls, this.timing.fallCellMs);
    if (token !== this.token) return;
    this.view.render(this.game.pieces);
    this.#renderProtection();
    this.setBusy(false);
    this.setStatus(result.status);
    if (result.status === STATUS.WON) this.onWin();
    else if (result.status === STATUS.LOST) this.onLose();
  }

  /**
   * Guarda el resultado de un movimiento. Al ganar: progreso (fuera del modo prueba) y se
   * cierra la partida guardada; si no, se guarda la partida incompleta (también en derrota).
   */
  #persist(status) {
    if (status === STATUS.WON) {
      if (!this.testMode) {
        const updated = recordCompletion(this.progress, this.index + 1, this.levels.length);
        if (updated !== this.progress) {
          this.progress = updated;
          this.store.save(this.progress);
          // Al superar el nivel 15 se desbloquean las habilidades (cargas iniciales, una vez).
          this.justUnlocked = this.#grantAbilities();
        }
      }
      this.games.set(this.level.id, null);
    } else {
      this.games.set(this.level.id, serializeGame(this.game));
    }
  }

  onWin() {
    this.view.setProtected([]); // al completar el nivel, la protección desaparece
    this.view.celebrate();
    this.audio.play('win', { game: true });
    const last = this.index === this.levels.length - 1;
    // Al desbloquear las habilidades, el mensaje lo dice sin retrasar el paso al siguiente nivel.
    const text = last ? '' : this.justUnlocked ? 'win.unlocked' : 'win.next';
    this.justUnlocked = false;
    this.showOverlay({ title: 'win.title', text });
    const token = this.token;
    this.timer = setTimeout(() => {
      if (token !== this.token) return;
      if (last) this.showFinal();
      else this.startLevel(this.index + 1);
    }, this.autoAdvanceMs);
  }

  onLose({ silent = false } = {}) {
    if (!silent) this.audio.play('lose', { game: true });
    this.showOverlay({ title: 'lose.title', text: 'lose.text', button: 'lose.restart', undo: 'lose.undo' }, () => this.requestRestart());
  }

  /** Muestra el mensaje del tablero. Se guardan las claves de texto para traducirlo al cambiar de idioma. */
  showOverlay({ title, text = '', button = '', undo = '' }, action = null) {
    this.overlayKeys = { title, text, button, undo };
    this.overlayAction = action;
    this.#renderOverlay();
    this.els.overlay.hidden = false;
  }

  #renderOverlay() {
    const { title, text, button, undo } = this.overlayKeys;
    this.els.overlayUndo.textContent = undo ? this.t(undo) : '';
    this.els.overlayUndo.hidden = !undo;
    this.els.overlayTitle.textContent = this.t(title);
    this.els.overlayText.textContent = text ? this.t(text) : '';
    this.els.overlayText.hidden = !text;
    this.els.overlayBtn.textContent = button ? this.t(button) : '';
    this.els.overlayBtn.hidden = !button;
  }

  hideOverlay() {
    this.els.overlay.hidden = true;
    this.overlayAction = null;
    this.overlayKeys = null;
  }

  destroy() {
    this.token += 1;
    clearTimeout(this.timer);
    clearTimeout(this.messageTimer);
    this.detachInput();
    this.detachBackdrop();
    this.resizeObserver.disconnect();
    const doc = this.root.ownerDocument;
    doc.removeEventListener('keydown', this.onKey);
    for (const type of this.gestureEvents) doc.removeEventListener(type, this.onGesture, { capture: true });
    doc.removeEventListener('visibilitychange', this.onVisibility);
    this.audio.setPaused(false);
    this.root.replaceChildren();
  }
}

function drawMenuArt(el) {
  el.style.setProperty('--cols', MENU_ART.cols);
  el.style.setProperty('--rows', MENU_ART.rows);
  el.replaceChildren(...MENU_ART.pieces.map((cells, i) =>
    buildShape(cells, MENU_ART.cols, MENU_ART.rows, { className: 'art-piece', color: colorFor(i) })));
}

/**
 * Acceso directo de pruebas (?level=N, 1..count). Devuelve el índice del nivel o null
 * si el parámetro no existe o no es válido (en ese caso se abre el menú).
 */
export function testLevelFromQuery(search, count) {
  const value = new URLSearchParams(search).get('level');
  if (value === null || !/^\d+$/.test(value.trim())) return null;
  const n = Number(value);
  return n >= 1 && n <= count ? n - 1 : null;
}
