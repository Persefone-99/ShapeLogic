// Controlador de la interfaz: pantallas (menú, niveles, partida, ajustes y final), progreso,
// idioma y conexión de la lógica (Game) con el dibujo y los controles.
import { Game, MAX_CHANCES, STATUS } from '../core/game.js?v=958748f';
import {
  continueLevel, emptyProgress, isCampaignComplete, isUnlocked, levelState, recordCompletion,
} from '../core/progress.js?v=958748f';
import { attachPointerInput, cellFromPoint } from './input.js?v=958748f';
import { fitGrid } from './layout.js?v=958748f';
import { BoardView, buildShape, colorFor, fallSchedule, renderTarget, wait } from './renderer.js?v=958748f';
import { levelFingerprint, migrateSavedGames, replayAttempt, restoreGame, serializeGame } from '../core/savegame.js?v=958748f';
import { levelStars, maxStars, starsForErrors } from '../core/stars.js?v=958748f';
import { attemptChances, DAILY_UNLOCK_LEVEL, dailyChallenge, dailyIndex, dayKey, evolutionIndex, formatTime, rewardFor, starsForTime } from '../core/daily.js?v=958748f';
import { DAILY_LEVELS } from '../core/daily-levels.js?v=958748f';
import { EVOLUTION_LEVELS } from '../core/evolution-levels.js?v=958748f';
import {
  createAbilityStore, createCosmeticsStore, createDailyStore, createFragmentStore, createGameStore, createProgressStore, createSettingsStore, createStarsStore, createTipsStore, memoryStorage, TIP_IDS,
} from './storage.js?v=958748f';
import { SilentAudio } from '../audio/engine.js?v=958748f';
import { levelMechanics } from '../core/level.js?v=958748f';
import { LANGUAGE_NAMES, LANGUAGES, levelName, normalizeLanguage, translate } from './i18n.js?v=958748f';
import {
  ABILITY_IDS, abilitiesUsableOn, addCharges, consumeCharge, devAbilities, grantInitialCharges, markIntroSeen, UNLOCK_LEVEL,
} from '../core/abilities.js?v=958748f';
import { abilityHint } from '../core/hints.js?v=958748f';
import { ABILITY_ICONS, ANCHOR_ICON, CHANCE_ICON, colorMarkIcon, FLAME_ICON, FRAGMENT_ICON, linkIcon, PLAY_ICON, RETRY_ICON, CLOCK_ICON, EVO_ICON, STAR_ICON, starsRow, TROPHY_ICON } from './icons.js?v=958748f';
import { NoRewardedAds } from './ads.js?v=958748f';
import { attachBackdrop, LOGO_SVG, PRISM_DEFS } from './prism.js?v=958748f';
import { COLLECTION_TEMPLATE, CollectionView } from './collection.js?v=958748f';

// removeMs: desaparición de la pieza; fallCellMs: caída de una casilla (la duración crece con
// la distancia elevada a FALL_EXPONENT: caída acelerada). Una caída de 8 casillas dura unos 310 ms.
// R5.5: la caída empieza cuando la pieza eliminada ya se está desvaneciendo (fallDelayMs), sin
// esperar al final de su animación, y las caídas son algo más cortas (fallCellMs y FALL_EXPONENT).
// rewindMs: regreso al estado anterior tras un movimiento incorrecto (R6.1).
const TIMING = { removeMs: 200, fallDelayMs: 120, fallCellMs: 120, rewindMs: 200 };
// Primer nivel del tramo final de la campaña (R6.3).
const FINALE_LEVEL = 95;
// Duración del rótulo de entrada del nivel (número y nombre).
const BANNER_MS = 1700;

// Los textos se rellenan desde i18n.js según el idioma: data-i18n (texto), data-i18n-aria
// (aria-label) y data-i18n-title (title). El resto se escribe al mostrar cada pantalla.
const TEMPLATE = `
  <canvas class="backdrop" aria-hidden="true"></canvas>
  <div class="backdrop-fx bfx" aria-hidden="true"></div>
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
      <button class="btn daily-btn" type="button" hidden>
        <span class="daily-label"><span data-i18n="menu.daily"></span><span class="daily-flame" hidden>${FLAME_ICON}<span class="daily-flame-n"></span></span></span><span class="daily-sub"></span>
      </button>
      <button class="btn levels-btn" type="button" data-i18n="menu.levels"></button>
      <div class="menu-row">
        <button class="btn collection-btn" type="button" data-i18n="menu.collection"></button>
        <button class="btn settings-btn" type="button" data-i18n="menu.settings"></button>
      </div>
    </div>
    <div class="menu-status">
      <p class="menu-progress"></p>
      <div class="menu-totals">
        <p class="stars-total menu-stars"><span class="stars-total-icon" aria-hidden="true">${STAR_ICON}</span><span class="stars-total-value"></span></p>
        <div class="menu-wallet">
          <p class="fragments-total menu-fragments"><span class="fragments-total-icon" aria-hidden="true">${FRAGMENT_ICON}</span><span class="fragments-value"></span></p>
          <button class="fragments-ad-btn" type="button" hidden><span class="fragments-ad-play" aria-hidden="true">▶</span><span class="fragments-ad-text" data-i18n="fragments.ad"></span><span class="fragments-ad-left"></span></button>
        </div>
      </div>
      <p class="fragments-note" aria-live="polite" hidden></p>
    </div>
    <p class="notice menu-notice" hidden></p>
  </section>

  <section class="screen levels-screen" data-screen="levels" hidden>
    <header class="hud">
      <button class="btn back-btn" type="button" data-i18n="nav.menu"></button>
      <h2 class="screen-title" data-i18n="levels.title"></h2>
      <span class="levels-count"></span>
    </header>
    <div class="stars-summary">
      <p class="stars-total levels-stars"><span class="stars-total-icon" aria-hidden="true">${STAR_ICON}</span><span class="stars-total-value"></span></p>
      <p class="stars-rule" data-i18n="stars.rule"></p>
    </div>
    <div class="level-grid" role="list" data-i18n-aria="levels.list"></div>
    <p class="legend">
      <span class="legend-item"><span class="swatch is-completed"></span><span data-i18n="levels.completed"></span></span>
      <span class="legend-item"><span class="swatch is-available"></span><span data-i18n="levels.available"></span></span>
      <span class="legend-item"><span class="swatch is-locked"></span><span data-i18n="levels.locked"></span></span>
      <span class="legend-item"><span class="swatch is-unlock is-daily"></span><span data-i18n="levels.legendDaily"></span></span>
      <span class="legend-item"><span class="swatch is-unlock"></span><span data-i18n="levels.legendAbilities"></span></span>
      <span class="legend-item"><span class="swatch is-finale"></span><span data-i18n="levels.legendFinale"></span></span>
    </p>
  </section>

  <section class="screen game-screen" data-screen="game" hidden>
    <header class="hud">
      <button class="btn pause-btn" type="button" data-i18n-aria="game.pause" data-i18n-title="game.pauseTitle">II</button>
      <div class="level-info"><span class="level-num"></span></div>
      <div class="daily-clock" role="timer" hidden><span class="daily-time">0:00</span>${starsRow(3, 'stars daily-goal')}</div>
      <div class="chances" role="img">${`<span class="chance">${CHANCE_ICON}</span>`.repeat(MAX_CHANCES)}</div>
      <button class="btn restart" type="button" data-i18n="game.restart" data-i18n-aria="game.restartLabel" data-i18n-title="game.restartLabel"></button>
    </header>
    <p class="notice test-notice" hidden></p>
    <div class="target-row">
      <p class="daily-tag" hidden><span class="daily-tag-text"></span><span class="daily-tag-bonus" hidden>+5${FRAGMENT_ICON}</span></p>
      <section class="target-area" data-i18n-aria="game.targetLabel">
        <div class="label" data-i18n="game.target"></div>
        <div class="fit target-fit"><div class="grid target"></div></div>
        <div class="evo-row" role="list" data-i18n-aria="evo.group" hidden>
          ${[1, 2, 3].map((n) => `<div class="evo-fig" role="listitem" data-stage="${n}"><div class="fit evo-fit"><div class="evo-frame"><span class="evo-num" aria-hidden="true">${n}</span><div class="grid target evo-target"></div></div></div></div>`).join('')}
        </div>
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
          <p class="overlay-chances" aria-hidden="true" hidden>${`<span class="chance">${CHANCE_ICON}</span>`.repeat(MAX_CHANCES)}</p>
          <p class="overlay-stars" role="img" hidden></p>
          <p class="overlay-text"></p>
          <p class="overlay-reward" hidden></p>
          <p class="overlay-note" hidden></p>
          <p class="overlay-streak" role="img" hidden>${FLAME_ICON}<b></b></p>
          <button class="btn btn-primary overlay-btn" type="button" hidden></button>
          <button class="btn overlay-alt-btn" type="button" hidden></button>
        </div>
      </div>
      <div class="level-banner" aria-hidden="true" hidden>
        <span class="level-banner-num"></span><span class="level-name"></span>
      </div>
      <div class="overlay abilities-intro" role="dialog" data-i18n-aria="intro.title" hidden>
        <div class="overlay-card intro-card">
          <p class="overlay-title" data-i18n="intro.title"></p>
          <div class="intro-tiles">${ABILITY_IDS.map((id) => `
            <p class="intro-line intro-${id}">${ABILITY_ICONS[id]}<b data-i18n="ability.${id}"></b><span data-i18n="intro.${id}"></span></p>`).join('')}
          </div>
          <p class="overlay-text" data-i18n="intro.charges"></p>
          <button class="btn btn-primary intro-ok-btn" type="button" data-i18n="intro.ok"></button>
        </div>
      </div>
      <div class="overlay mechanic-intro" role="dialog" hidden>
        <div class="overlay-card intro-card mechanic-card">
          <p class="overlay-title mechanic-title"></p>
          <div class="mechanic-demo" aria-hidden="true"></div>
          <p class="intro-line mechanic-line"><span class="mechanic-icon" aria-hidden="true"></span><span class="mechanic-text"></span></p>
          <p class="color-legend" hidden>${['c', 'm', 'a', 'v'].map((c) => `<span class="legend-mark" data-color="${c}">${colorMarkIcon(c)}<span data-i18n="color.${c}"></span></span>`).join('')}</p>
          <button class="btn btn-primary mechanic-ok-btn" type="button" data-i18n="intro.ok"></button>
        </div>
      </div>
    </section>
    <div class="overlay daily-intro" role="dialog" data-i18n-aria="daily.title" hidden>
      <div class="overlay-card daily-card">
        <div class="card-body">
          <div class="daily-head">
            <span class="daily-mode-icon" aria-hidden="true"></span>
            <div class="daily-heading"><p class="overlay-title"></p><p class="daily-date"></p></div>
            <span class="daily-kind" hidden></span>
          </div>
          <div class="daily-prizes" role="list" data-i18n-aria="daily.prizes"></div>
          <p class="daily-bonus" hidden><span class="daily-bonus-gem" aria-hidden="true">${FRAGMENT_ICON}</span><b class="daily-bonus-n" aria-hidden="true">+5</b><span class="daily-bonus-text"></span><small class="daily-bonus-once" data-i18n="daily.once"></small></p>
          <div class="daily-rule"><span class="daily-chances" role="img">${`<span class="chance">${CHANCE_ICON}</span>`.repeat(MAX_CHANCES)}</span><div><p class="overlay-text"></p><p class="daily-resume" data-i18n="daily.resume"></p></div></div>
          <p class="daily-best" hidden></p>
          <div class="daily-streak">
            <div class="streak-line">
              <span class="streak-now" role="img"><span class="streak-flame">${FLAME_ICON}</span><b class="streak-now-n"></b><span class="streak-now-text"></span></span>
              <span class="streak-best" role="img">${TROPHY_ICON}<b class="streak-best-n"></b></span>
            </div>
            <div class="streak-week" role="list" data-i18n-aria="streak.week"></div>
            <p class="streak-weekend">${EVO_ICON}<span data-i18n="streak.weekend"></span></p>
          </div>
        </div>
        <button class="btn btn-primary daily-start-btn" type="button" data-i18n="daily.start"></button>
      </div>
    </div>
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
    <div class="modal confirm-modal" role="alertdialog" aria-modal="true" data-i18n-aria="confirm.title" hidden>
      <div class="overlay-card modal-card">
        <p class="overlay-title" data-i18n="confirm.title"></p>
        <p class="overlay-text" data-i18n="confirm.text"></p>
        <button class="btn btn-primary confirm-stay-btn" type="button" data-i18n="confirm.stay"></button>
        <button class="btn confirm-restart-btn" type="button" data-i18n="confirm.restart"></button>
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
        <h3 class="settings-heading" data-i18n="settings.display"></h3>
        <div class="display-toggles" role="group" data-i18n-aria="settings.display">
          <button class="btn toggle decor-toggle" type="button" data-setting="decor" aria-pressed="true">
            <span class="toggle-light" aria-hidden="true"></span><span data-i18n="settings.decor"></span><span class="toggle-state"></span>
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

  ${COLLECTION_TEMPLATE}

  <section class="screen final-screen" data-screen="final" hidden>
    <div class="menu-hero">
      <div class="final-art" aria-hidden="true"><span class="final-rays"></span><div class="grid final-figure"></div></div>
      <h1 class="title" data-i18n="final.title"></h1>
      <p class="subtitle final-text"></p>
      <div class="final-stats">
        <p class="final-stat final-levels"><b class="final-levels-value"></b><span data-i18n="final.count"></span></p>
        <p class="final-stat final-stars" role="img"><b><span class="stars-total-icon" aria-hidden="true">${STAR_ICON}</span><span class="stars-total-value"></span></b><span data-i18n="final.stars"></span></p>
      </div>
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
   *   demo?: boolean,          // niveles de prueba de R2 (?demo=N): habilidades en todos los niveles
   *   tips?: ReturnType<typeof createTipsStore>,              // explicaciones de mecánicas ya vistas
   *   stars?: ReturnType<typeof createStarsStore>,            // mejor resultado de cada nivel (R3.1)
   *   daily?: ReturnType<typeof createDailyStore>,            // resultados del reto diario (R3.2)
   *   dailyLevels?: object[],  // catálogo del reto diario (por defecto, core/daily-levels.js)
   *   dailyStart?: number | null, // ?daily=N: reto N del catálogo (null: el de hoy)
   *   dailyMode?: 'timed' | 'evolution' | null, // ?evo=N: figura evolutiva N (con dailyStart)
   *   evolutionLevels?: object[], // catálogo de la figura evolutiva (core/evolution-levels.js)
   *   today?: () => string,    // día local AAAA-MM-DD (pruebas)
   *   now?: () => number,      // reloj en ms para el cronómetro (pruebas)
   *   fragments?: ReturnType<typeof createFragmentStore>,     // monedero de Fragmentos (R4.1)
   *   savedRewards?: () => object, // progreso guardado para la migración única de R4.1
   *   cosmetics?: ReturnType<typeof createCosmeticsStore>,    // material y fondo equipados (R4.2)
   * }} options
   */
  constructor(root, {
    levels, store, games, startScreen = 'menu', startIndex = 0, testMode = false, animate = true, autoAdvanceMs = 1400,
    audio, settings, abilities, ads, demo = false, tips, stars,
    daily, dailyLevels = DAILY_LEVELS, dailyStart = null, today = () => dayKey(), now = () => performance.now(),
    dailyMode = null, evolutionLevels = EVOLUTION_LEVELS, fragments, savedRewards = null, cosmetics,
  }) {
    this.root = root;
    this.levels = levels;
    this.testMode = testMode;
    this.demo = demo;
    this.store = store ?? createProgressStore({ storage: memoryStorage(), levelCount: levels.length });
    this.games = games ?? createGameStore({ storage: memoryStorage() });
    // Estrellas (R3.1): mejor resultado por nivel. Sin almacén indicado, en memoria.
    this.stars = stars ?? createStarsStore({ storage: memoryStorage() });
    // Reto diario (R3.2): resultados por día, catálogo, día local y reloj del cronómetro.
    this.dailyStore = daily ?? createDailyStore({ storage: memoryStorage() });
    this.dailyLevels = dailyLevels;
    this.today = today;
    this.now = now;
    this.daily = null; // reto en curso, o null en la campaña
    this.dailyTest = testMode && startScreen === 'daily'; // ?daily: modo prueba del reto
    // Figura evolutiva (R3.3): los fines de semana (o con ?evo=N, en modo prueba).
    this.evolutionLevels = evolutionLevels;
    this.dailyStartMode = dailyMode;
    if (!testMode) this.#migrateSavedGames();
    this.audio = audio ?? new SilentAudio();
    this.settings = settings ?? createSettingsStore({ storage: memoryStorage() });
    this.timing = animate ? TIMING : { removeMs: 0, fallDelayMs: 0, fallCellMs: 0, rewindMs: 0 };
    this.autoAdvanceMs = autoAdvanceMs;
    this.token = 0;
    this.timer = null;
    this.paused = false;

    const loaded = this.store.load();
    this.progress = loaded.progress ?? emptyProgress();
    this.loadIssue = loaded.issue;
    // Fragmentos (R4.1). Migración única desde lo guardado antes de R4.1 (main.js indica de dónde
    // leerlo; sin indicarlo, de los almacenes de esta aplicación). En modo prueba, solo en memoria.
    this.fragments = fragments ?? createFragmentStore({ storage: memoryStorage() });
    this.recovered = 0;
    if (!this.fragments.migrated) {
      const out = this.fragments.migrate(savedRewards ? savedRewards() : this.#savedRewards());
      if (!testMode) this.recovered = out.amount;
    }
    // R5.7: Fragmentos devueltos por los materiales retirados (una vez; aviso en el menú).
    this.refunded = testMode ? 0 : (this.fragments.refunded ?? 0);
    this.lastReward = 0;
    // Colección (R4.2): solo se equipa lo adquirido (las compras están en el monedero).
    this.cosmetics = cosmetics ?? createCosmeticsStore({ storage: memoryStorage(), owns: (key) => this.fragments.owns(key) });
    // Habilidades. En modo prueba, cargas en memoria y recargas de desarrollo directas,
    // aisladas de las reales; en modo normal no hay anuncios ni recargas en este hito.
    this.abilityStore = abilities ?? (testMode
      ? createAbilityStore({ storage: null, initial: devAbilities() })
      : createAbilityStore({ storage: memoryStorage() }));
    this.ads = ads ?? new NoRewardedAds();
    // Sin almacén indicado (pruebas), explicaciones ya vistas; main.js pasa el real.
    this.tips = tips ?? createTipsStore({ storage: null, initial: TIP_IDS });
    this.abilities = this.abilityStore.get();
    this.hint = null;
    this.messageKeys = null;
    this.justUnlocked = false;
    // Quien ya había superado el nivel 15 recibe aquí sus cargas iniciales (una sola vez).
    this.#grantAbilities();

    root.classList.add('app');
    root.dataset.mode = 'campaign';
    root.classList.toggle('no-motion', !animate);
    root.innerHTML = TEMPLATE;
    // Material y fondo equipados (variables CSS heredadas por todas las piezas y el tablero).
    this.#applyCosmetics(false);
    // Fondo (Canvas): se dibuja una vez por fondo y tamaño de ventana.
    // Prism Collection (R5.3): capas animadas del fondo, dibujadas una vez; las mueve CSS.
    this.detachBackdrop = attachBackdrop(root.querySelector('.backdrop'), () => this.cosmetics.backdrop, root.querySelector('.backdrop-fx'));
    const $ = (sel) => root.querySelector(sel);
    this.els = {
      screens: [...root.querySelectorAll('.screen')],
      playBtn: $('.play-btn'), playLabel: $('.play-label'), playSub: $('.play-sub'),
      levelsBtn: $('.levels-btn'), settingsBtn: $('.settings-btn'),
      collectionBtn: $('.collection-btn'), collectionBackBtn: $('.collection-back-btn'),
      menuProgress: $('.menu-progress'), menuNotice: $('.menu-notice'),
      menuFragments: $('.menu-fragments'), fragmentsValue: $('.fragments-value'), fragmentsAdBtn: $('.fragments-ad-btn'), fragmentsAdText: $('.fragments-ad-text'), fragmentsAdLeft: $('.fragments-ad-left'), fragmentsNote: $('.fragments-note'),
      backBtn: $('.back-btn'), levelGrid: $('.level-grid'), levelsCount: $('.levels-count'),
      menuStars: $('.menu-stars'), levelsStars: $('.levels-stars'), finalStars: $('.final-stars'),
      overlayStars: $('.overlay-stars'), overlayNote: $('.overlay-note'), overlayReward: $('.overlay-reward'),
      dailyBtn: $('.daily-btn'), dailySub: $('.daily-sub'), dailyTag: $('.daily-tag'), dailyTagText: $('.daily-tag-text'), dailyTagBonus: $('.daily-tag-bonus'), dailyFlame: $('.daily-flame'), dailyFlameN: $('.daily-flame-n'),
      streakNow: $('.streak-now'), streakNowN: $('.streak-now-n'), streakNowText: $('.streak-now-text'), streakBest: $('.streak-best'), streakBestN: $('.streak-best-n'), streakWeek: $('.streak-week'),
      confirmModal: $('.confirm-modal'), confirmStayBtn: $('.confirm-stay-btn'), confirmRestartBtn: $('.confirm-restart-btn'), dailyClock: $('.daily-clock'), dailyTime: $('.daily-time'),
      dailyIntro: $('.daily-intro'), dailyDate: $('.daily-date'), dailyPrizes: $('.daily-prizes'), dailyBest: $('.daily-best'),
      dailyModeIcon: $('.daily-mode-icon'), dailyKind: $('.daily-kind'), dailyBonus: $('.daily-bonus'), dailyBonusText: $('.daily-bonus-text'), dailyChances: $('.daily-chances'),
      overlayChances: $('.overlay-chances'), overlayStreak: $('.overlay-streak'), tipDemo: $('.mechanic-demo'), finalFigure: $('.final-figure'), finalLevels: $('.final-levels-value'),
      dailyStartBtn: $('.daily-start-btn'), dailyRules: $('.daily-intro .overlay-text'), dailyTitle: $('.daily-intro .overlay-title'),
      evoRow: $('.evo-row'), evoFigs: [...root.querySelectorAll('.evo-fig')], targetLabel: $('.target-area .label'),
      pauseBtn: $('.pause-btn'), levelInfo: $('.level-info'), levelNum: $('.level-num'), levelName: $('.level-name'),
      banner: $('.level-banner'), bannerNum: $('.level-banner-num'), restart: $('.restart'), chances: $('.chances'), overlayAlt: $('.overlay-alt-btn'),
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
      tip: $('.mechanic-intro'), tipTitle: $('.mechanic-title'), tipText: $('.mechanic-text'), tipIcon: $('.mechanic-icon'),
      tipLegend: $('.color-legend'), tipOk: $('.mechanic-ok-btn'),
      hint: $('.hint'), message: $('.ability-message'),
    };
    this.view = new BoardView(this.els.board);
    this.collection = new CollectionView($('.collection-screen'), {
      t: (key, params) => this.t(key, params),
      fragments: this.fragments,
      cosmetics: this.cosmetics,
      testMode,
      onEquip: () => this.#applyCosmetics(),
      onPurchase: () => this.#renderFragments(),
    });
    for (const art of root.querySelectorAll('.menu-art')) drawMenuArt(art);

    const on = (el, fn) => el.addEventListener('click', fn);
    on(this.els.playBtn, () => this.startLevel(continueLevel(this.progress, this.levels.length) - 1));
    on(this.els.levelsBtn, () => this.openLevels());
    on(this.els.dailyBtn, () => this.openDaily());
    on(this.els.fragmentsAdBtn, () => this.watchFragmentsAd());
    on(this.els.dailyStartBtn, () => this.startDaily());
    on(this.els.backBtn, () => this.openMenu());
    on(this.els.levelGrid, (e) => {
      const btn = e.target.closest('.level-btn');
      if (btn && !btn.disabled) this.startLevel(Number(btn.dataset.level) - 1);
    });
    on(this.els.restart, () => this.requestRestart());
    // Botón secundario del mensaje: continuar con un anuncio (campaña) o volver al menú (reto diario).
    on(this.els.overlayAlt, () => this.overlaySecondary?.());
    on(this.els.overlayBtn, () => this.overlayAction?.());
    on(this.els.pauseBtn, () => this.pause());
    on(this.els.resumeBtn, () => this.resume());
    on(this.els.pauseRestartBtn, () => {
      if (this.daily?.live) return void this.requestRestart(); // pide confirmación sin reanudar el cronómetro
      this.resume();
      this.requestRestart();
    });
    on(this.els.confirmStayBtn, () => this.resume());
    on(this.els.confirmRestartBtn, () => this.confirmRestart());
    on(this.els.pauseSettingsBtn, () => this.openSettings());
    on(this.els.pauseMenuBtn, () => this.openMenu());
    on(this.els.settingsBtn, () => this.openSettings());
    on(this.els.settingsBackBtn, () => this.closeSettings());
    on(this.els.collectionBtn, () => this.openCollection());
    on(this.els.collectionBackBtn, () => this.openMenu());
    on(this.els.finalMenuBtn, () => this.openMenu());
    on(this.els.finalLevelsBtn, () => this.openLevels());
    for (const btn of this.els.abilityBtns) on(btn, () => this.useAbility(btn.dataset.ability));
    on(this.els.introOk, () => this.dismissIntro());
    on(this.els.tipOk, () => this.dismissTip());

    this.onKey = (e) => {
      if (e.key !== 'Escape' || this.adPending) return; // el anuncio gestiona su propio Escape
      if (this.screen === 'settings') this.closeSettings();
      else if (this.screen === 'collection') {
        if (this.collection.confirming) this.collection.cancelPurchase();
        else this.openMenu();
      } else if (this.screen !== 'game') return;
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
    this.onVisibility = () => this.setPageHidden(doc.visibilityState === 'hidden');
    doc.addEventListener('visibilitychange', this.onVisibility);
    // Intento oficial (R6.2): al cerrar o recargar se guarda el tiempo exacto.
    this.onPageHide = () => this.#saveAttempt();
    doc.defaultView.addEventListener('pagehide', this.onPageHide);
    // Con el menú abierto al cambiar de día se renuevan el reto y los anuncios.
    this.dayTimer = setInterval(() => this.#refreshDay(), 30000);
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
      onPress: (p) => this.handlePress(p),
    });
    this.resizeObserver = new ResizeObserver(() => this.layout());
    this.resizeObserver.observe(this.els.targetFit);
    this.resizeObserver.observe(this.els.boardFit);

    this.els.testNotice.hidden = !testMode;
    if (startScreen === 'daily') {
      if (!this.openDaily(dailyStart, dailyMode)) this.openMenu();
    } else if (startScreen !== 'game' || !this.startLevel(startIndex)) this.openMenu();
  }

  get level() {
    return this.daily ? this.daily.level : this.levels[this.index];
  }

  /** Texto de la interfaz en el idioma actual. */
  t(key, params) {
    return translate(this.lang, key, params);
  }

  // ---------- Ajustes (audio, animaciones decorativas e idioma) ----------

  /**
   * Activa o desactiva la música (`music`), los efectos (`sfx`) o las animaciones decorativas
   * de la Prism Collection (`decor`, R5.3) y guarda la preferencia.
   */
  setAudioSetting(name, on) {
    if (name !== 'music' && name !== 'sfx' && name !== 'decor') return;
    this.applyAudioSettings(this.settings.set({ [name]: on }));
  }

  applyAudioSettings({ music, sfx, decor = true }) {
    this.audio.setMusic(music);
    this.audio.setSfx(sfx);
    this.root.dataset.music = String(music);
    this.root.dataset.sfx = String(sfx);
    // Sin animaciones decorativas, los fondos animados quedan con su acabado estático.
    this.root.dataset.decor = String(decor);
    this.#renderAudioToggles();
  }

  #renderAudioToggles() {
    const values = { music: this.root.dataset.music === 'true', sfx: this.root.dataset.sfx === 'true', decor: this.root.dataset.decor === 'true' };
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
    this.els.testNotice.textContent = this.t(this.demo ? 'notice.demo' : !this.dailyTest ? 'notice.test' : this.dailyStartMode === 'evolution' ? 'notice.evoTest' : 'notice.dailyTest');
    this.#renderMenu();
    this.#renderLevelLabels();
    this.#renderFinal();
    if (this.level) this.#renderLevelInfo();
    if (this.overlayKeys) this.#renderOverlay();
    if (this.level) this.#renderAbilities();
    if (this.level) this.#renderChances();
    if (this.daily) this.#renderDailyIntro();
    if (this.daily) this.#renderEvolution();
    if (this.messageKeys) this.#renderMessage();
    if (this.screen === 'collection') this.collection.render();
  }

  /** Abre la Colección (R4.2) desde el menú. */
  openCollection() {
    this.#leaveGame();
    this.showScreen('collection');
    this.collection.open();
  }

  /** Equipa un material o un fondo adquirido (gratis) y lo aplica al momento. */
  equip(kind, id) {
    const ok = this.cosmetics.equip(kind, id);
    if (ok) this.#applyCosmetics();
    return ok;
  }

  /**
   * Aplica el material y el fondo equipados: data-material y data-backdrop en la raíz (las
   * piezas, las fichas del menú y el marco del tablero los heredan) y el fondo del lienzo.
   */
  #applyCosmetics(repaint = true) {
    this.root.dataset.material = this.cosmetics.material;
    this.root.dataset.backdrop = this.cosmetics.backdrop;
    if (repaint) this.detachBackdrop?.repaint?.();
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

  /** Pestaña o aplicación oculta o visible otra vez (visibilitychange). */
  setPageHidden(hidden) {
    this.audio.setHidden(hidden);
    // Las animaciones decorativas se detienen mientras la página está oculta (R5.3).
    this.root.dataset.hidden = String(hidden);
    // Reto diario: al ocultarse, se pausa (y el cronómetro se detiene).
    if (hidden && this.daily?.since != null) this.pause();
    if (!hidden) this.#refreshDay();
  }

  /** Menú abierto y día nuevo: se vuelve a dibujar. */
  #refreshDay() {
    if (this.screen === 'menu' && this.menuDay !== this.today()) this.#renderMenu();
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
    this.els.confirmModal.hidden = true;
    this.root.dataset.paused = 'false';
    this.setBusy(false);
    this.#clearHint();
    this.#hideBanner();
    this.els.intro.hidden = true;
    this.#hideTip();
    this.#endDaily();
  }

  openMenu() {
    this.#leaveGame();
    this.#renderMenu();
    this.showScreen('menu');
  }

  #renderMenu() {
    this.menuDay = this.today();
    const total = this.levels.length;
    const next = continueLevel(this.progress, total);
    const started = this.progress.completed > 0;
    this.els.playLabel.textContent = this.t(started ? 'menu.continue' : 'menu.play');
    this.els.playSub.textContent = this.t('level.short', { n: next });
    this.els.playBtn.dataset.level = String(next);
    this.els.menuProgress.textContent = isCampaignComplete(this.progress, total)
      ? this.t('menu.complete', { total })
      : this.t('menu.progress', { done: this.progress.completed, total });
    this.#renderStarsTotal(this.els.menuStars);
    this.#renderFragments();
    this.#renderDailyButton();
    const notice = this.#notice();
    const [key, params] = Array.isArray(notice) ? notice : [notice, {}];
    this.els.menuNotice.textContent = key ? this.t(key, params) : '';
    this.els.menuNotice.hidden = !key;
    this.els.menuNotice.classList.toggle('is-info', Array.isArray(notice));
  }

  // ---------- Fragmentos (R4.1) ----------

  /** Lo guardado antes de R4.1 que da Fragmentos, según los almacenes de esta aplicación. */
  #savedRewards() {
    const levels = this.levels.map((level, i) => ({ id: level.id, stars: levelStars(this.stars.get(level.id), this.progress, i + 1) }))
      .filter((entry) => entry.stars > 0);
    const days = {};
    for (const entry of this.dailyStore.ledger) days[entry.day] = (days[entry.day] ?? 0) + entry.amount;
    return { levels, days };
  }

  /** Saldo del menú. `gained`: destello al sumar. */
  #renderFragments(gained = false) {
    const n = this.fragments.balance;
    this.els.fragmentsValue.textContent = String(n);
    this.els.menuFragments.setAttribute('aria-label', this.t('fragments.balance', { n }));
    this.els.menuFragments.title = this.t('fragments.balance', { n });
    // Anuncio voluntario y discreto: solo si hay servicio de anuncios y fuera del modo prueba.
    this.els.fragmentsAdBtn.hidden = this.testMode || !this.ads.available;
    // Máximo de 3 por día (R6.2): quedan N o, al llegar al límite, desactivado hasta mañana.
    const left = this.fragments.adsLeft(this.today());
    this.els.fragmentsAdBtn.disabled = !left;
    this.els.fragmentsAdText.textContent = this.t(left ? 'fragments.ad' : 'fragments.adLimit');
    this.els.fragmentsAdLeft.textContent = left ? this.t('fragments.adLeft', { n: left }) : '';
    this.els.fragmentsAdBtn.setAttribute('aria-label', this.t(left ? 'fragments.adAria' : 'fragments.adLimitAria', { n: left }));
    if (gained) {
      this.els.menuFragments.classList.remove('is-gain');
      void this.els.menuFragments.offsetWidth; // reinicia la animación
      this.els.menuFragments.classList.add('is-gain');
    }
  }

  #showWalletNote(key, params, tone) {
    clearTimeout(this.walletNoteTimer);
    const el = this.els.fragmentsNote;
    el.textContent = this.t(key, params);
    el.dataset.tone = tone;
    el.hidden = false;
    this.walletNoteTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  /**
   * Anuncio recompensado voluntario desde el menú: +10 Fragmentos solo si se completa. Cancelado
   * o fallido: nada. En modo prueba no se ofrece (el saldo real no cambia). Máximo de 3 por día
   * (R6.2): cuenta para el día en que se inicia, aunque termine después de medianoche.
   * @returns {Promise<number>} Fragmentos concedidos
   */
  async watchFragmentsAd() {
    if (this.testMode || this.adPending || !this.ads.available) return 0;
    const day = this.today();
    if (!this.fragments.adsLeft(day)) { this.#renderFragments(); return 0; }
    this.adPending = true;
    let ok = false;
    try { ok = await this.ads.show('fragments'); } catch { ok = false; } finally { this.adPending = false; }
    const amount = ok ? this.fragments.ad(day) : 0;
    if (!this.els) return amount;
    // El aviso de los Fragmentos recuperados (una vez) deja sitio al resultado del anuncio.
    if (this.recovered || this.refunded) { this.recovered = 0; this.refunded = 0; this.#renderMenu(); }
    if (amount) this.#showWalletNote(this.fragments.adsLeft(this.today()) ? 'fragments.got' : 'fragments.gotLast', { n: amount }, 'ok');
    else this.#showWalletNote('ad.cancelled', {}, 'warn');
    this.#renderFragments(amount > 0);
    return amount;
  }

  /** Clave del aviso del menú, o '' si no hay ninguno. */
  #notice() {
    if (this.testMode) return this.demo ? 'notice.demo' : 'notice.test';
    if (!this.store.available) return 'notice.noStorage';
    if (this.loadIssue === 'dañado') return 'notice.progressDamaged';
    if (this.games.issue === 'dañado') return 'notice.gamesDamaged';
    // Una vez, tras la migración de R4.1 (hasta empezar a jugar).
    if (this.recovered) return ['notice.fragments', { n: this.recovered }];
    if (this.refunded) return ['notice.refund', { n: this.refunded }];
    return '';
  }

  openLevels() {
    this.#leaveGame();
    const total = this.levels.length;
    const buttons = this.levels.map((level, i) => {
      const n = i + 1;
      // Niveles de prueba (R2): todos disponibles.
      const state = this.demo ? 'available' : levelState(this.progress, n);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn level-btn is-${state}`;
      btn.dataset.level = String(n);
      btn.dataset.state = state;
      btn.setAttribute('role', 'listitem');
      btn.textContent = String(n);
      btn.disabled = state === 'locked';
      // Estrellas (R3.1) debajo del número: el mejor resultado (superados) o vacías (disponible).
      if (state !== 'locked') {
        const earned = this.#levelStars(n);
        btn.dataset.stars = String(earned);
        btn.insertAdjacentHTML('beforeend', starsRow(earned, 'stars level-stars'));
      }
      // Los niveles 8 y 15 llevan un pequeño indicador: al superarlos se desbloquean el reto
      // diario (R6.2) y las habilidades.
      if (n === UNLOCK_LEVEL || (n === DAILY_UNLOCK_LEVEL && !this.demo)) {
        const daily = n === DAILY_UNLOCK_LEVEL;
        btn.classList.add(daily ? 'unlocks-daily' : 'unlocks-abilities');
        btn.insertAdjacentHTML('beforeend', `<span class="unlock-badge${daily ? ' is-daily' : ''}" aria-hidden="true"></span>`);
      }
      // Tramo final (R6.3): filo prismático en 95–100 y un cristal en el último nivel.
      if (n >= FINALE_LEVEL && !this.demo) {
        btn.classList.add('is-finale');
        btn.insertAdjacentHTML('beforeend', `<span class="finale-mark${n === total ? ' is-last' : ''}" aria-hidden="true"></span>`);
      }
      return btn;
    });
    this.els.levelGrid.replaceChildren(...buttons);
    this.#renderLevelLabels();
    this.els.levelsCount.textContent = `${this.progress.completed}/${total}`;
    this.#renderStarsTotal(this.els.levelsStars);
    this.showScreen('levels');
    this.els.levelGrid.querySelector('.is-available')?.scrollIntoView?.({ block: 'nearest' });
  }

  #renderLevelLabels() {
    for (const btn of this.els.levelGrid.querySelectorAll('.level-btn')) {
      const state = this.t(`levels.${btn.dataset.state}`);
      const daily = btn.classList.contains('unlocks-daily');
      const unlocks = daily || btn.classList.contains('unlocks-abilities');
      let label = this.t(daily ? 'levels.buttonUnlockDaily' : unlocks ? 'levels.buttonUnlock' : 'levels.button', { n: btn.dataset.level, state });
      if (btn.classList.contains('is-finale')) label += `. ${this.t(Number(btn.dataset.level) === this.levels.length ? 'levels.last' : 'levels.finale')}`;
      if (btn.dataset.state === 'completed') label += `. ${this.t('stars.of', { n: btn.dataset.stars })}`;
      btn.setAttribute('aria-label', label);
      if (unlocks) btn.title = label;
    }
  }

  /** Abre un nivel. Fuera del modo de prueba solo se pueden abrir niveles desbloqueados. */
  startLevel(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.levels.length) return false;
    if (!this.testMode && !isUnlocked(this.progress, index + 1)) return false;
    this.#leaveGame();
    this.recovered = 0; // el aviso de los Fragmentos recuperados se ve hasta empezar a jugar
    this.refunded = 0;
    this.loadLevel(index);
    this.showScreen('game');
    this.#showBanner();
    return true;
  }

  showFinal() {
    this.#leaveGame();
    renderTarget(this.els.finalFigure, this.levels[this.levels.length - 1]); // la figura del último nivel (R6.4)
    this.#renderFinal();
    this.showScreen('final');
  }

  #renderFinal() {
    const total = this.levels.length;
    this.els.finalText.textContent = this.t(this.demo ? 'final.demoText' : 'final.text', { total });
    this.els.finalLevels.textContent = `${total}/${total}`; // esta pantalla solo aparece al superar el último nivel
    this.#renderStarsTotal(this.els.finalStars);
  }

  // ---------- Estrellas (R3.1) ----------

  /** Estrellas del nivel n: el mejor resultado guardado, con 1 como mínimo si está superado. */
  #levelStars(n) {
    // Niveles de prueba (R2): no hay progreso que dé el mínimo; solo lo conseguido en la sesión.
    return levelStars(this.stars.get(this.levels[n - 1].id), this.demo ? { completed: 0 } : this.progress, n);
  }

  /** Total de estrellas sobre las disponibles (300 en la campaña de 100 niveles): «★ 37/300». */
  #renderStarsTotal(el) {
    if (!el) return;
    const total = this.levels.reduce((sum, _, i) => sum + this.#levelStars(i + 1), 0);
    const max = maxStars(this.levels.length);
    el.querySelector('.stars-total-value').textContent = `${total}/${max}`;
    el.setAttribute('aria-label', this.t('stars.total', { n: total, total: max }));
    el.title = this.t('stars.total', { n: total, total: max });
    el.dataset.stars = String(total);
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
    return Boolean(this.level) && !this.daily && (this.demo || abilitiesUsableOn(this.index + 1)) && this.abilities.granted;
  }

  #renderAbilities() {
    const available = this.#abilitiesAvailable();
    this.els.abilities.hidden = !available;
    this.root.dataset.abilities = String(available);
    if (!available) return;
    const playing = this.#canPlay();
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
    if (this.screen !== 'game' || this.paused || this.busy || !this.#canPlay()) {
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
    // Una pareja vinculada se resalta entera: el Escáner la evalúa como una sola acción.
    const group = this.game.groupOf(piece);
    this.hint = { ability: id, piece };
    this.root.dataset.hint = id;
    this.root.dataset.hintPiece = group.join(',');
    this.view.setHint(group, id, ABILITY_ICONS[id]);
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

  /**
   * Escudos de las piezas protegidas, también las vinculadas a una protegida (permanentes en el
   * intento; no son una pista).
   */
  #renderProtection() {
    const ids = this.game.status === STATUS.WON ? [] : this.game.protectedIds();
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
    const show = this.#abilitiesAvailable() && !this.abilities.introSeen && this.#canPlay();
    this.els.intro.hidden = !show;
  }

  dismissIntro() {
    this.els.intro.hidden = true;
    this.#saveAbilities(markIntroSeen(this.abilities));
    this.#maybeShowTip();
  }

  /**
   * Explicación breve de una mecánica especial (R2.2) la primera vez que aparece: pieza fija,
   * patrón de colores o piezas vinculadas. Si el nivel trae varias nuevas, una tras otra.
   * No bloquea la partida; espera a que se cierre la de las habilidades.
   */
  #maybeShowTip() {
    this.tipShown = null;
    const next = this.#canPlay() && this.els.intro.hidden && !this.daily
      ? levelMechanics(this.level).find((id) => !this.tips.has(id)) : undefined;
    this.els.tip.hidden = !next;
    this.els.tipDemo.replaceChildren();
    if (!next) return;
    this.tipShown = next;
    const icons = { fixed: ANCHOR_ICON, colors: colorMarkIcon('c'), links: linkIcon(0) };
    this.els.tip.dataset.mechanic = next;
    this.els.tipTitle.dataset.i18n = `tip.${next}.title`;
    this.els.tipText.dataset.i18n = `tip.${next}.text`;
    this.els.tipTitle.textContent = this.t(`tip.${next}.title`);
    this.els.tipText.textContent = this.t(`tip.${next}.text`);
    this.els.tip.setAttribute('aria-label', this.t(`tip.${next}.title`));
    this.els.tipIcon.innerHTML = icons[next];
    drawMechanicDemo(this.els.tipDemo, next);
    this.els.tipLegend.hidden = next !== 'colors';
    this.#hideBanner();
  }

  #hideTip() {
    this.tipShown = null;
    if (this.els) this.els.tip.hidden = true;
  }

  dismissTip() {
    if (this.tipShown) this.tips.markSeen(this.tipShown);
    this.#maybeShowTip();
  }

  // ---------- Pausa ----------

  pause() {
    if (this.screen !== 'game' || this.game.status === STATUS.WON) return;
    this.paused = true;
    this.audio.setPaused(true);
    this.root.dataset.paused = 'true';
    if (this.daily) this.#stopClock();
    this.els.pauseModal.hidden = false;
    this.els.resumeBtn.focus({ preventScroll: true });
  }

  resume() {
    this.paused = false;
    this.audio.setPaused(false);
    this.root.dataset.paused = 'false';
    this.els.pauseModal.hidden = true;
    this.els.confirmModal.hidden = true;
    if (this.#expireAttempt()) return;
    if (this.daily?.started && !this.daily.finished && this.#canPlay()) this.#startClock();
  }

  // ---------- Partida ----------

  loadLevel(index) {
    this.index = index;
    this.game = this.#resumeOrStart(this.level);
    this.#renderLevelInfo();
    renderTarget(this.els.target, this.level);
    this.view.setup(this.level);
    this.#reset();
    this.#maybeShowTip();
    this.layout();
    // Una partida recuperada en derrota vuelve a mostrar su mensaje (sin repetir el sonido).
    if (this.game.status === STATUS.LOST) this.onLose({ silent: true });
    else if (this.game.exhausted) this.#onExhausted({ silent: true });
  }

  /** Encabezado: solo «Nivel N/100». El nombre aparece en el rótulo de entrada y en la etiqueta accesible. */
  #renderLevelInfo() {
    if (this.daily) {
      const practice = this.daily.mode === 'timed' && !this.daily.official;
      const title = this.t(practice ? 'daily.practiceTag' : 'daily.title');
      const date = this.#dailyDate();
      this.root.dataset.practice = String(practice);
      this.els.levelNum.textContent = title;
      // Contrarreloj: junto al objetivo, si el intento es oficial o de práctica y si esta aún puede
      // dar sus 5 Fragmentos (R6.2.1).
      const bonus = practice && this.#practiceDue(this.daily.day);
      this.els.dailyTag.hidden = this.daily.mode !== 'timed';
      this.els.dailyTagText.textContent = this.t(practice ? 'daily.practiceTag' : 'daily.officialTag');
      this.els.dailyTagBonus.hidden = !bonus;
      this.els.dailyTag.title = this.t(bonus ? 'daily.rulesBonus' : practice ? 'daily.rulesPractice' : 'daily.rules');
      this.els.levelName.textContent = date;
      this.els.levelInfo.setAttribute('aria-label', `${title} · ${date}`);
      this.els.levelInfo.title = date;
      return;
    }
    const num = this.t(this.demo ? 'demo.of' : 'level.of', { n: this.index + 1, total: this.levels.length });
    const name = levelName(this.level, this.lang);
    this.els.levelNum.textContent = num;
    this.els.levelName.textContent = name;
    this.els.bannerNum.textContent = this.t(this.demo ? 'demo.short' : 'level.short', { n: this.index + 1 });
    this.els.levelInfo.setAttribute('aria-label', `${num} · ${name}`);
    this.els.levelInfo.title = name;
  }

  /** Rótulo de entrada del nivel (número y nombre) durante un instante; no bloquea el tablero. */
  #showBanner() {
    clearTimeout(this.bannerTimer);
    const show = this.#canPlay() && this.els.intro.hidden && this.els.tip.hidden;
    this.els.banner.hidden = !show;
    if (!show) return;
    this.els.banner.classList.remove('is-in');
    void this.els.banner.offsetWidth;
    this.els.banner.classList.add('is-in');
    this.bannerTimer = setTimeout(() => this.#hideBanner(), BANNER_MS);
  }

  #hideBanner() {
    clearTimeout(this.bannerTimer);
    if (this.els) this.els.banner.hidden = true;
  }

  /**
   * Partidas guardadas de una versión anterior de la campaña (R2.2): las de niveles reutilizados
   * que han cambiado de posición se trasladan a su nuevo número; las de diseños que ya no están,
   * se descartan. Sin cambios, no escribe nada.
   */
  #migrateSavedGames() {
    const before = Object.fromEntries(this.games.ids().map((id) => [id, this.games.get(id)]));
    const { games, moved, dropped } = migrateSavedGames(before, this.levels);
    if (!moved.length && !dropped.length) return;
    for (const id of Object.keys(before)) if (!Object.hasOwn(games, id)) this.games.set(id, null);
    for (const [id, data] of Object.entries(games)) if (before[id] !== data) this.games.set(id, data);
    this.migratedGames = { moved, dropped };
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
   * Reinicio del nivel (gratuito, D-28): restaura el tablero, quita las protecciones, limpia
   * el historial del intento, interrumpe animaciones y descarta la partida guardada. Las cargas
   * de habilidades gastadas no se devuelven.
   */
  restart() {
    // Reiniciar el intento oficial en curso lo termina; ganado, perdido o reiniciado, lo que sigue
    // es práctica (R6.2). La interfaz lo confirma antes (requestRestart).
    if (this.daily?.mode === 'timed') {
      if (this.daily.live) this.dailyStore.endAttempt(this.daily.day, 'abandoned', this.#elapsed());
      if (this.daily.started || this.daily.live) this.daily.official = false;
      this.daily.live = false;
      this.#renderLevelInfo();
    }
    if (this.daily) this.daily.adUsed = false; // un anuncio de oportunidades por intento
    this.game.restart();
    if (!this.daily) this.games.set(this.level.id, null);
    this.view.setup(this.level);
    this.#reset();
    // Reto diario: cada reinicio es un intento nuevo y el cronómetro vuelve a 0 (si ya había
    // empezado). En la figura evolutiva, vuelve a la primera figura.
    if (this.daily?.started) this.#resetClock(true);
    else if (this.daily) { this.#resetClock(false); this.#renderDailyIntro(); }
    this.#renderEvolution();
  }

  #reset() {
    this.token += 1;
    clearTimeout(this.timer);
    this.hideOverlay();
    this.view.render(this.game.pieces);
    this.#renderProtection();
    this.setBusy(false);
    this.setStatus(this.game.status);
    this.root.dataset.level = this.daily ? 'daily' : String(this.index + 1);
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
    if (this.daily?.mode === 'evolution') {
      for (const fig of this.els.evoFigs) fitInto(fig.querySelector('.evo-fit'), fig.querySelector('.evo-target'));
    }
  }

  setBusy(busy) {
    this.busy = busy;
    this.root.dataset.busy = String(busy);
  }

  /** `data-status`: el estado de la partida, o 'out' si se han agotado las oportunidades (R6.1). */
  setStatus(status) {
    this.root.dataset.status = status === STATUS.PLAYING && this.game.exhausted ? 'out' : status;
    this.#renderAbilities();
    this.#renderChances();
  }

  // ---------- Oportunidades (R6.1, D-58) y reinicio gratuito (D-28) ----------

  /** ¿Admite movimientos la partida? (en juego y con oportunidades) */
  #canPlay() {
    return this.game?.status === STATUS.PLAYING && !this.game.exhausted;
  }

  /** Cristales del encabezado: encendidos los disponibles. `lost`: señal breve en el que se apaga. */
  #renderChances(lost = false) {
    if (!this.els || !this.game) return;
    const n = this.game.chances;
    this.els.chances.dataset.chances = String(n);
    this.els.chances.setAttribute('aria-label', this.t('chances.label', { n, total: MAX_CHANCES }));
    [...this.els.chances.children].forEach((el, i) => {
      el.classList.toggle('is-on', i < n);
      // La señal dura lo que su animación; se retira al recuperar el cristal, no al redibujar.
      el.classList.toggle('is-lost', i >= n && ((lost && i === n) || el.classList.contains('is-lost')));
    });
  }

  /** Movimiento incorrecto: el tablero vuelve a su estado anterior con un aviso breve. */
  async #rejectMove(result, token) {
    const { rewindMs } = this.timing;
    this.view.rewind(this.game.pieces, result.falls, rewindMs);
    this.#renderProtection();
    this.#renderChances(true);
    const n = this.game.chances;
    if (n > 0) this.#showMessage(n === 1 ? 'mistake.one' : 'mistake.many', { n }, 'warn');
    await wait(rewindMs);
    if (token !== this.token) return;
    this.view.setMoving();
    this.setBusy(false);
    if (n > 0) return;
    this.setStatus(this.game.status);
    this.#onExhausted();
  }

  /** Sin oportunidades: reintentar gratis o recuperar una con un anuncio, con el mismo tablero. */
  #onExhausted({ silent = false } = {}) {
    if (!silent) this.audio.play('lose', { game: true });
    if (this.daily) return this.#onDailyExhausted();
    this.showOverlay({ title: 'out.title', out: true, text: 'out.text', button: 'out.retry', alt: 'out.continue' },
      () => this.requestRestart(), () => this.requestContinue());
  }

  /**
   * Continuar (R6.1): un anuncio completado devuelve una sola oportunidad. El tablero y los
   * errores acumulados (las estrellas) no cambian; cancelarlo no concede nada.
   * Retos diarios (R6.2.1): devuelve tres, una vez por intento (oficial o figura evolutiva).
   * @returns {Promise<boolean>}
   */
  async requestContinue() {
    if (this.screen !== 'game' || this.adPending || !this.game.exhausted) return false;
    const d = this.daily;
    if (d && !this.#canWatchDailyAd()) return false;
    if (this.#expireAttempt()) return false;
    if (!(await this.#rewarded(d ? 'daily-chances' : 'chance')) || this.daily !== d) return false;
    if (!this.game.grantChance(d ? MAX_CHANCES : 1)) return false;
    if (d) d.adUsed = true;
    this.#persist(this.game.status);
    this.hideOverlay();
    this.setStatus(this.game.status);
    this.#showMessage(d ? 'out.backDaily' : 'out.back');
    if (d) {
      this.#startClock(); // el cronómetro sigue donde estaba
      if (this.root.dataset.hidden === 'true') this.pause();
    }
    return true;
  }

  /**
   * Muestra un anuncio recompensado y devuelve true solo si se completó y el jugador sigue en
   * la misma partida. Sin servicio de anuncios no hay recompensa.
   */
  async #rewarded(placement) {
    if (this.adPending) return false;
    if (!this.ads.available) {
      this.#showMessage('ad.unavailable', {}, 'warn');
      return false;
    }
    const level = this.level;
    this.adPending = true;
    let ok = false;
    try { ok = await this.ads.show(placement); } catch { ok = false; } finally { this.adPending = false; }
    if (!ok && this.screen === 'game') this.#showMessage('ad.cancelled', {}, 'warn');
    return ok && this.screen === 'game' && this.level === level;
  }

  /**
   * Reiniciar desde la interfaz (encabezado, pausa o derrota): siempre gratuito, sin anuncio. Con
   * el intento oficial del contrarreloj en curso (R6.2) pide antes confirmación, con el tablero
   * oculto y el cronómetro parado como en la pausa.
   */
  requestRestart() {
    if (this.screen !== 'game' || this.adPending) return false;
    if (this.daily?.live) {
      this.pause();
      this.els.pauseModal.hidden = true;
      this.els.confirmModal.hidden = false;
      this.els.confirmStayBtn.focus({ preventScroll: true });
      return false;
    }
    this.restart();
    return true;
  }

  /** «Reiniciar» en la confirmación: termina el intento oficial y empieza una práctica. */
  confirmRestart() {
    if (!this.daily?.live || this.els.confirmModal.hidden) return false;
    this.restart(); // antes de reanudar: el cronómetro del intento oficial ya no corre
    this.resume();
    return true;
  }

  pieceAtPoint({ clientX, clientY }) {
    const cell = cellFromPoint(this.els.board.getBoundingClientRect(), this.level.width, this.level.height, clientX, clientY);
    return cell ? this.game.pieceAt(cell.x, cell.y) : null;
  }

  handleHover(point) {
    if (this.busy || this.paused || !this.#canPlay()) return this.view.setHover(null);
    const id = point ? this.pieceAtPoint(point) : null;
    const fixed = Boolean(id) && this.game.isFixed(id);
    this.view.setHover(fixed ? null : id);
    this.els.board.style.cursor = id && !fixed ? 'pointer' : '';
  }

  /**
   * Respuesta inmediata al pulsar (R5.5): la pieza que se eliminaría se ilumina desde que el dedo
   * toca la pantalla (el mismo realce que al pasar el ratón); el movimiento sigue ocurriendo al
   * soltar, y un toque ignorado (caída en curso, pausa) no se ilumina ni se guarda para después.
   * @param {{clientX: number, clientY: number, pointerType: string}|null} point null al soltar
   */
  handlePress(point) {
    if (point?.pointerType === 'mouse') return; // el ratón ya tiene su realce al pasar
    if (!point || this.busy || this.paused || this.screen !== 'game' || !this.#canPlay()) return this.view?.setPressed(null);
    if (this.daily && !this.daily.started) return;
    const id = this.pieceAtPoint(point);
    this.view.setPressed(id && !this.game.isLocked(id) ? id : null);
  }

  async handleTap(point) {
    // Durante la caída o la pausa se ignoran los toques.
    if (this.busy || this.paused || this.screen !== 'game' || !this.#canPlay()) return;
    if (this.daily && !this.daily.started) return; // el tablero está oculto hasta «Empezar»
    const id = this.pieceAtPoint(point);
    if (!id) return;
    // El rótulo de entrada se retira con la primera interacción: nunca tapa un movimiento ni un aviso.
    this.#hideBanner();
    // Pieza fija (R2): no se elimina; late el ancla y un mensaje breve lo explica.
    if (this.game.isFixed(id)) {
      this.view.pulseAnchor(id);
      this.audio.play('click');
      this.#showMessage('hint.fixed');
      return;
    }
    // Pieza protegida (o vinculada a una protegida): no se elimina; laten los escudos.
    if (this.game.isLocked(id)) {
      for (const g of this.game.groupOf(id)) this.view.pulseShield(g);
      this.audio.play('click');
      return;
    }
    const token = this.token;
    const { removeMs, fallDelayMs, fallCellMs } = this.timing;
    // R5.5: lo primero es la respuesta visual. La pieza (y su pareja vinculada, en el mismo
    // fotograma) empieza a desvanecerse antes de cualquier otro trabajo de este toque.
    const tapAt = performance.now();
    const removal = this.view.removeGroup(this.game.groupOf(id), removeMs);
    // Las piezas que se mueven (eliminadas y las que caerán) se preparan unos fotogramas después
    // de la respuesta (que así no se retrasa) y mucho antes de que empiece la caída.
    const prepare = wait(Math.min(40, fallDelayMs));
    this.setBusy(true);
    this.view.setHover(null);
    // Las indicaciones de las habilidades desaparecen al hacer un movimiento.
    this.#clearHint();
    // Un movimiento que hace imposible la figura (o, en la figura evolutiva, alguna de las que
    // faltan) se restaura y cuesta una oportunidad: campaña (R6.1) y retos diarios (R6.2.1).
    const step = this.game.moves;
    const result = this.game.attempt(id);
    clearTimeout(this.movingTimer);
    // El estado lógico ya es estable (y el error, si lo hay, contado): se guarda antes de la
    // animación (sobrevive a salir, recargar o cerrar mientras las piezas caen).
    this.#persist(result.status, result);
    // Una pareja vinculada desaparece a la vez (un solo sonido) y después actúa la gravedad.
    const size = result.group.reduce((n, g) => n + (this.level.pieces.find((p) => p.id === g)?.cells.length ?? 0), 0);
    this.audio.play('remove', { game: true, step, size });
    await prepare;
    if (token !== this.token) return;
    this.view.setMoving([...result.group, ...Object.keys(result.falls).filter((p) => result.falls[p] > 0)]);
    // R5.6: la caída empieza mientras la pieza eliminada se desvanece, a fallDelayMs del toque.
    // Se programa ya, con su espera, para que el compositor la inicie a su hora: no depende de
    // un temporizador ni de un fotograma del hilo principal en ese instante (antes, el trabajo
    // del toque y de la eliminación la retrasaban).
    const lead = Math.max(0, Math.min(fallDelayMs, removeMs) - (performance.now() - tapAt));
    // Un golpe por cada momento de aterrizaje; las piezas que llegan a la vez suenan una vez.
    for (const { at, count } of fallSchedule(result.falls, fallCellMs)) {
      this.audio.play('land', { game: true, delay: (lead + at) / 1000, weight: count });
    }
    await Promise.all([removal, this.view.animateFalls(result.pieces ?? this.game.pieces, result.falls, fallCellMs, lead)]);
    if (token !== this.token) return;
    if (result.mistake) return this.#rejectMove(result, token);
    // Las piezas movidas vuelven a la normalidad tras el destello de aterrizaje (280 ms), no en
    // el mismo fotograma en que termina la caída y se redibuja el tablero.
    clearTimeout(this.movingTimer);
    this.movingTimer = setTimeout(() => this.view.setMoving(), removeMs ? 320 : 0);
    this.view.render(this.game.pieces);
    this.#renderProtection();
    this.setBusy(false);
    this.setStatus(result.status);
    this.#renderEvolution();
    if (result.status === STATUS.WON) this.onWin();
    else if (result.status === STATUS.LOST) this.onLose();
    else if (result.advanced) this.#onStageComplete();
  }

  /**
   * Guarda el resultado de un movimiento. Al ganar: progreso (fuera del modo prueba) y se
   * cierra la partida guardada; si no, se guarda la partida incompleta, con sus errores y
   * oportunidades.
   */
  #persist(status, result = null) {
    // Figura evolutiva: cada figura formada se registra al momento (salir a mitad no la pierde).
    if (this.daily?.mode === 'evolution') {
      if (result?.advanced) this.#recordEvolution();
      return;
    }
    // Reto diario: sin partida guardada ni estrellas de la campaña; al ganar, el tiempo se
    // mide en el toque final (no espera a la animación).
    if (this.daily) {
      if (status === STATUS.WON) this.#finishDaily();
      else {
        this.#saveAttempt();
        // Sin oportunidades y con el anuncio ya usado, el intento oficial termina (R6.2.1).
        if (this.game.exhausted && this.daily.adUsed) this.#endOfficial();
      }
      return;
    }
    if (status === STATUS.WON) {
      // Estrellas del intento (R6.1): según los errores acumulados. Se guarda el mejor resultado; el anterior cuenta con el mínimo de 1 de los niveles ya superados.
      const n = this.index + 1;
      const before = this.#levelStars(n);
      const earned = starsForErrors(this.game.errors);
      this.stars.record(this.level.id, earned);
      this.lastStars = { earned, before };
      if (!this.testMode) {
        const updated = recordCompletion(this.progress, this.index + 1, this.levels.length);
        if (updated !== this.progress) {
          this.progress = updated;
          this.store.save(this.progress);
          // Al superar el nivel 15 se desbloquean las habilidades (cargas iniciales, una vez).
          this.justUnlocked = this.#grantAbilities();
          this.justDaily = n === DAILY_UNLOCK_LEVEL; // y al superar el 8, el reto diario (R6.2)
        }
      }
      // Fragmentos (R4.1): 5 la primera vez y 2 por cada estrella más; solo la diferencia con
      // lo ya pagado por este nivel (repetirlo no suma nada).
      this.lastReward = this.fragments.level(this.level.id, this.#levelStars(n));
      this.games.set(this.level.id, null);
    } else {
      this.games.set(this.level.id, serializeGame(this.game));
    }
  }

  onWin() {
    this.view.setProtected([]); // al completar el nivel, la protección desaparece
    this.view.celebrate();
    this.audio.play('win', { game: true });
    if (this.daily) return this.#onDailyWin();
    const last = this.index === this.levels.length - 1;
    // Al desbloquear las habilidades, el mensaje lo dice sin retrasar el paso al siguiente nivel.
    const text = last ? '' : this.justUnlocked ? 'win.unlocked' : this.justDaily ? 'win.unlockedDaily' : '';
    this.justUnlocked = false;
    this.justDaily = false;
    const { earned = 3, before = 0 } = this.lastStars ?? {};
    this.lastStars = null;
    // Nota breve: nuevo récord (si mejora un resultado anterior) o el mejor resultado, si es mayor.
    const note = before > 0 && earned > before ? 'win.record' : before > earned ? 'win.best' : '';
    const reward = this.lastReward;
    this.lastReward = 0;
    this.showOverlay({ title: 'win.title', text, stars: earned, note, best: Math.max(before, earned), reward });
    const token = this.token;
    this.timer = setTimeout(() => {
      if (token !== this.token) return;
      if (last) this.showFinal();
      else this.startLevel(this.index + 1);
    }, this.autoAdvanceMs);
  }

  onLose({ silent = false } = {}) {
    if (!silent) this.audio.play('lose', { game: true });
    // Solo con una partida guardada en derrota antes de R6.1 (ahora el tablero nunca queda
    // sin solución). Se ofrece un reinicio gratuito.
    this.showOverlay({ title: 'lose.title', text: 'lose.oldText', button: 'out.retry' }, () => this.requestRestart());
  }

  /** Muestra el mensaje del tablero. Se guardan las claves de texto para traducirlo al cambiar de idioma. */
  showOverlay({ title, text = '', button = '', alt = '', stars = 0, note = '', best = 0, showStars = false, params = {}, reward = 0, out = false, streak = 0 }, action = null, secondary = null) {
    this.overlayKeys = { title, text, button, alt, stars, note, best, showStars, params, reward, out, streak };
    this.overlayAction = action;
    this.overlaySecondary = secondary;
    // Las estrellas se dibujan al mostrar el mensaje (su entrada escalonada solo se ve entonces).
    this.els.overlayStars.innerHTML = stars || showStars ? starsRow(stars, 'stars win-stars') : '';
    this.els.overlayStars.dataset.stars = String(stars);
    this.#renderOverlay();
    this.els.overlay.hidden = false;
  }

  #renderOverlay() {
    const { title, text, button, alt, stars, note, best, showStars, params, reward, out, streak } = this.overlayKeys;
    // Tiempos (claves …Ms) con el formato del idioma: «0:24,3» o «0:24.3».
    const p = { n: best };
    for (const [k, v] of Object.entries(params)) p[k.endsWith('Ms') ? k.slice(0, -2) : k] = k.endsWith('Ms') ? this.#time(v, true) : v;
    // Estrellas del intento (al ganar; en el reto diario también 0, fuera de tiempo).
    const starsShown = Boolean(stars) || showStars;
    this.els.overlayStars.hidden = !starsShown;
    if (starsShown) this.els.overlayStars.setAttribute('aria-label', this.t('stars.of', { n: stars }));
    this.els.overlayNote.innerHTML = ['win.record', 'win.best', 'evo.record', 'evo.bestToday'].includes(note) ? TROPHY_ICON : '';
    if (note) this.els.overlayNote.append(this.t(note, p));
    this.els.overlayChances.hidden = !out;
    // La racha acaba de subir (R6.4): la llama y los días seguidos.
    this.els.overlayStreak.hidden = !streak;
    this.els.overlayStreak.querySelector('b').textContent = streak ? String(streak) : '';
    if (streak) this.els.overlayStreak.setAttribute('aria-label', this.t('streak.current', { n: streak }));
    this.els.overlayNote.hidden = !note;
    // Fragmentos ganados con el cristal de Refraction delante: «◆ +5 Fragmentos».
    this.els.overlayReward.innerHTML = reward ? FRAGMENT_ICON : '';
    if (reward) this.els.overlayReward.append(this.t('daily.reward', { n: reward }));
    this.els.overlayReward.hidden = !reward;
    this.#overlayButton(this.els.overlayAlt, alt);
    this.els.overlayAlt.hidden = !alt;
    this.els.overlayTitle.textContent = this.t(title);
    this.els.overlayText.textContent = text ? this.t(text, p) : '';
    this.els.overlayText.hidden = !text;
    this.els.overlayText.classList.toggle('is-time', text === 'daily.time');
    this.#overlayButton(this.els.overlayBtn, button);
    this.els.overlayBtn.hidden = !button;
  }

  /** Botón del mensaje: el anuncio lleva el icono de reproducción y lo que da; el reintento gratuito, su flecha. */
  #overlayButton(el, key) {
    const ad = key === 'out.continue';
    el.innerHTML = ad ? PLAY_ICON : key === 'out.retry' ? RETRY_ICON : '';
    if (key) el.append(this.t(key));
    el.classList.toggle('is-ad', ad);
    if (ad) {
      el.dataset.gain = `+${this.daily ? MAX_CHANCES : 1}`;
      el.insertAdjacentHTML('beforeend', CHANCE_ICON);
    } else delete el.dataset.gain;
  }

  hideOverlay() {
    this.els.overlay.hidden = true;
    this.overlayAction = null;
    this.overlaySecondary = null;
    this.overlayKeys = null;
  }

  // ---------- Reto diario contrarreloj (R3.2; intento oficial y rachas, R6.2) ----------

  /** Se accede tras superar el nivel 8 (en modo prueba, siempre). */
  #dailyUnlocked() {
    return this.testMode || this.progress.completed >= DAILY_UNLOCK_LEVEL;
  }

  #time(ms, tenths = false) {
    return formatTime(ms, { tenths, decimal: this.lang === 'en' ? '.' : ',' });
  }

  #dailyDate() {
    const [y, m, d] = this.daily.day.split('-').map(Number);
    return new Intl.DateTimeFormat(this.lang, { day: 'numeric', month: 'long' }).format(new Date(y, m - 1, d));
  }

  /** ¿Ha cambiado el día desde que se abrió el reto? (En modo prueba no caduca.) */
  #dayChanged() {
    return !this.testMode && this.daily.day !== this.today();
  }

  /**
   * Intento oficial de un día anterior (pausado o sin oportunidades al cambiar la fecha): solo se
   * podía retomar durante el mismo día. Abre el reto de hoy y devuelve true.
   */
  #expireAttempt() {
    if (!this.daily?.live || !this.#dayChanged()) return false;
    this.openDaily();
    this.#showMessage('daily.expired', {}, 'warn');
    return true;
  }

  /** ¿Puede dar la práctica de ese día sus 5 Fragmentos? Solo si el intento oficial terminó sin recompensa. */
  #practiceDue(day) {
    const { status } = this.dailyStore.official(day);
    return status !== 'none' && status !== 'active' && !this.dailyStore.get(day)?.fragments && this.fragments.practiceDue(day);
  }

  /** ¿Se ofrece el anuncio de tres oportunidades? Una vez por intento; en la práctica, no. */
  #canWatchDailyAd() {
    const d = this.daily;
    return !d.adUsed && (d.live || d.mode === 'evolution');
  }

  /** Termina el intento oficial sin superarlo. */
  #endOfficial() {
    if (!this.daily.live) return;
    this.dailyStore.endAttempt(this.daily.day, 'lost', this.#elapsed());
    this.daily.live = false;
  }

  /**
   * Reto diario sin oportunidades (R6.2.1). El cronómetro se detiene y, en el contrarreloj, el
   * tablero se oculta (como en la pausa) mientras se decide y durante el anuncio.
   */
  #onDailyExhausted() {
    const d = this.daily;
    this.#stopClock();
    if (d.mode === 'evolution') return this.#onEvolutionEnd(false);
    if (d.adUsed) this.#endOfficial();
    if (d.live) {
      this.showOverlay({ title: 'out.title', out: true, text: 'daily.outText', button: 'out.continue', alt: 'daily.endPractice' },
        () => this.requestContinue(), () => this.endAndPractice());
    } else {
      this.showOverlay({
        title: 'out.title', out: true, text: d.official ? 'daily.officialLost' : '', button: d.official ? 'daily.practice' : 'out.retry', alt: 'daily.menu',
      }, () => this.requestRestart(), () => this.openMenu());
    }
  }

  /** «Terminar y practicar»: cierra el intento oficial y empieza una práctica. */
  endAndPractice() {
    if (!this.daily?.live || this.adPending || !this.game.exhausted || this.#expireAttempt()) return false;
    this.#endOfficial();
    this.restart();
    return true;
  }

  /** Guarda el tiempo, el tablero, los errores y el anuncio usado del intento oficial en curso. */
  #saveAttempt() {
    const d = this.daily;
    if (!d?.live || !d.started) return;
    d.savedMs = this.#elapsed();
    this.dailyStore.saveAttempt(d.day, { ms: d.savedMs, removed: this.game.removed, errors: this.game.errors, ad: d.adUsed });
  }

  /** Botón del menú: bloqueado hasta el nivel 8; si no, el resultado de hoy o el reto disponible. */
  #renderDailyButton() {
    const btn = this.els.dailyBtn;
    btn.hidden = this.demo;
    if (this.demo) return;
    const unlocked = this.#dailyUnlocked();
    const today = unlocked ? this.dailyStore.get(this.today()) : null;
    btn.disabled = !unlocked;
    btn.classList.toggle('is-locked', !unlocked);
    const mode = unlocked ? this.#todayChallenge().mode : 'timed';
    // Contrarreloj: el intento oficial puede estar en curso o haber terminado sin superarse.
    const official = unlocked && mode === 'timed' && !today ? this.dailyStore.official(this.today()).status : 'none';
    btn.dataset.state = !unlocked ? 'locked' : official === 'active' ? 'active' : today || official !== 'none' ? 'done' : 'new';
    btn.dataset.dailyMode = mode;
    const streak = unlocked ? this.dailyStore.streak(this.today()).current : 0;
    this.els.dailyFlame.hidden = !streak;
    this.els.dailyFlameN.textContent = streak ? String(streak) : '';
    const sub = !unlocked ? this.t('daily.locked', { n: DAILY_UNLOCK_LEVEL })
      : mode === 'timed' && this.#practiceDue(this.today()) ? this.t('daily.overBonus')
      : !today ? this.t(mode === 'evolution' ? 'evo.new' : official === 'none' ? 'daily.new' : official === 'active' ? 'daily.active' : 'daily.over')
        : today.mode === 'evolution' ? this.t('evo.today', { stars: today.bestStars })
          : today.bestStars ? this.t('daily.today', { stars: today.bestStars, time: this.#time(today.bestMs) })
            : this.t('daily.todaySolved', { time: this.#time(today.bestMs) });
    this.els.dailySub.textContent = sub;
    btn.setAttribute('aria-label', `${this.t('menu.daily')} · ${sub}${streak ? ` · ${this.t('streak.current', { n: streak })}` : ''}`);
  }

  /** Reto de hoy: contrarreloj de lunes a viernes y figura evolutiva el fin de semana. */
  #todayChallenge() {
    return dailyChallenge(this.today(), { timed: this.dailyLevels.length, evolution: this.evolutionLevels.length });
  }

  /**
   * Abre el reto del día o, en modo prueba, el reto `index` de una modalidad (?daily=N: el
   * contrarreloj N; ?evo=N: la figura evolutiva N). Contrarreloj: el tablero queda oculto hasta
   * pulsar «Empezar», que pone en marcha el cronómetro. Figura evolutiva: las tres figuras y el
   * tablero se ven desde el principio, bajo la explicación; sin cronómetro.
   *
   * Contrarreloj (R6.2): el primer intento del día es el oficial. Si está en curso, se recupera su
   * tablero y su tiempo (parado hasta «Continuar»); si ya terminó, el reto se abre como práctica.
   * `official`: el intento que se juega (o se acaba de jugar) es el oficial; `live`: además está
   * en curso y guardado.
   */
  openDaily(index = null, mode = null) {
    if (this.demo || !this.#dailyUnlocked() || !this.dailyLevels.length) return false;
    this.recovered = 0;
    this.refunded = 0;
    const day = this.today();
    const today = this.#todayChallenge();
    const kind = mode ?? (Number.isInteger(index) ? 'timed' : today.mode);
    const catalog = kind === 'evolution' ? this.evolutionLevels : this.dailyLevels;
    if (!catalog.length) return false;
    const fallback = kind === today.mode ? today.index
      : kind === 'evolution' ? evolutionIndex(day, catalog.length) : dailyIndex(day, catalog.length);
    const i = Number.isInteger(index) && index >= 0 && index < catalog.length ? index : fallback;
    this.#leaveGame();
    const attempt = kind === 'timed' ? this.dailyStore.official(day) : { status: 'none' };
    const live = attempt.status === 'active';
    const level = (live && catalog.find((l) => l.id === attempt.challenge)) || catalog[i];
    this.daily = {
      day, mode: kind, level, times: level.times ?? null, base: live ? attempt.ms : 0, since: null, started: false, finished: false,
      attemptReward: 0, streakUp: 0, bestBefore: this.dailyStore.get(day),
      official: kind === 'timed' && (live || attempt.status === 'none'), live, savedMs: 0,
      adUsed: live && attempt.ad, // anuncio de tres oportunidades ya usado en este intento
    };
    this.root.dataset.mode = 'daily';
    this.root.dataset.dailyMode = kind;
    this.root.dataset.daily = 'ready';
    this.root.dataset.dailyChallenge = level.id;
    const resumed = live ? replayAttempt(level, attempt) : null;
    this.game = resumed ?? new Game(level);
    if (live) {
      this.game.errors = attempt.errors;
      this.game.chances = attemptChances(attempt);
    }
    this.root.dataset.resumed = String(Boolean(resumed));
    this.#renderLevelInfo();
    renderTarget(this.els.target, level);
    const evolution = kind === 'evolution';
    this.els.evoRow.hidden = !evolution;
    if (evolution) {
      this.els.evoFigs.forEach((fig, k) => renderTarget(fig.querySelector('.evo-target'), { ...level, target: level.targets[k] }));
    }
    this.view.setup(level);
    this.#reset();
    this.els.dailyClock.hidden = evolution;
    this.#renderClock();
    this.#renderDailyIntro();
    this.#renderEvolution();
    this.els.dailyIntro.hidden = false;
    this.showScreen('game');
    this.layout();
    this.els.dailyStartBtn.focus({ preventScroll: true });
    if (!evolution) this.clockTimer = setInterval(() => this.#tick(), 200);
    return true;
  }

  /** «Empezar», «Continuar» o «Practicar»: muestra el tablero y pone en marcha el cronómetro. */
  startDaily() {
    if (!this.daily || this.daily.started || this.paused) return false;
    if (this.daily.mode === 'timed') return this.#startTimed();
    this.els.dailyIntro.hidden = true;
    this.#resetClock(true);
    return true;
  }

  #startTimed() {
    const d = this.daily;
    // La tarjeta quedó abierta hasta otro día, o el intento cambió en otra pestaña: se vuelve a abrir.
    const { status } = this.dailyStore.official(d.day);
    const stale = d.official && status !== (d.live ? 'active' : 'none');
    if (this.#dayChanged() || stale) {
      this.openDaily();
      return false;
    }
    if (d.official && !d.live) {
      d.live = this.dailyStore.begin({ day: d.day, challenge: d.level.id, fingerprint: levelFingerprint(d.level) });
    }
    this.els.dailyIntro.hidden = true;
    d.started = true;
    // Retomado sin oportunidades: vuelve a la misma decisión, con el cronómetro parado.
    if (this.game.exhausted) this.#onExhausted({ silent: true });
    else this.#startClock();
    return true;
  }

  /** Cronómetro en pantalla; el del intento oficial se guarda cada segundo. */
  #tick() {
    this.#renderClock();
    if (this.daily?.live && this.daily.since !== null && this.#elapsed() - this.daily.savedMs >= 1000) this.#saveAttempt();
  }

  /** Si el resultado que se acaba de registrar ha subido la racha, el mensaje del intento lo celebra (R6.4). */
  #noteStreak(before) {
    const { current } = this.dailyStore.streak(this.daily.day);
    if (current > before) this.daily.streakUp = current;
  }

  /** Racha actual, mejor racha y los siete días de la semana (R6.2). */
  #renderStreak() {
    const { current, best } = this.dailyStore.streak(this.daily.day);
    this.els.streakNow.classList.toggle('is-on', current > 0);
    this.els.streakNow.setAttribute('aria-label', this.t('streak.current', { n: current }));
    this.els.streakNowN.textContent = String(current);
    this.els.streakNowText.textContent = this.t(current === 1 ? 'streak.day' : 'streak.days');
    this.els.streakBest.setAttribute('aria-label', this.t('streak.best', { n: best }));
    this.els.streakBest.title = this.t('streak.best', { n: best });
    this.els.streakBestN.textContent = String(best);
    this.els.streakWeek.replaceChildren(...this.dailyStore.week(this.daily.day).map((w) => {
      const [y, m, day] = w.day.split('-').map(Number);
      const name = (weekday) => new Intl.DateTimeFormat(this.lang, { weekday }).format(new Date(y, m - 1, day));
      const el = document.createElement('span');
      el.className = `week-day${w.today ? ' is-today' : ''}`;
      el.dataset.state = w.state;
      el.dataset.mode = w.mode;
      el.setAttribute('role', 'listitem');
      el.setAttribute('aria-label', `${name('long')}${w.mode === 'evolution' ? ` · ${this.t('evo.title')}` : ''}: ${this.t(`streak.${w.state}`)}`);
      el.innerHTML = `<span class="week-letter" aria-hidden="true">${name('narrow')}${w.mode === 'evolution' ? EVO_ICON : ''}</span><span class="week-mark" aria-hidden="true">${w.state === 'star' ? STAR_ICON : ''}</span>`;
      return el;
    }));
  }

  #renderDailyIntro() {
    if (!this.daily) return;
    this.#renderStreak();
    const d = this.daily;
    const evolution = d.mode === 'evolution';
    const practice = !evolution && !d.official;
    const due = practice && this.#practiceDue(d.day);
    this.els.dailyIntro.dataset.dailyMode = d.mode;
    this.els.dailyIntro.dataset.kind = evolution ? 'evolution' : practice ? 'practice' : 'official';
    this.els.dailyModeIcon.innerHTML = evolution ? EVO_ICON : CLOCK_ICON;
    this.els.dailyTitle.textContent = this.t(evolution ? 'evo.title' : 'daily.mode');
    this.els.dailyIntro.setAttribute('aria-label', `${this.t('daily.title')} · ${this.els.dailyTitle.textContent}`);
    this.els.dailyDate.textContent = this.#dailyDate();
    this.els.dailyKind.hidden = evolution;
    this.els.dailyKind.textContent = this.t(practice ? 'daily.practiceTag' : 'daily.officialTag');
    this.els.dailyRules.textContent = this.t(evolution ? 'evo.rules' : practice ? 'daily.free' : 'daily.rules');
    // Oportunidades reales del intento (uno retomado puede tener menos).
    const chances = this.game.chances;
    [...this.els.dailyChances.children].forEach((el, i) => el.classList.toggle('is-on', i < chances));
    this.els.dailyChances.setAttribute('aria-label', this.t('chances.label', { n: chances, total: MAX_CHANCES }));
    // Práctica: solo sus 5 Fragmentos, o que hoy ya no hay más.
    this.els.dailyBonus.hidden = !practice;
    this.els.dailyBonus.dataset.due = String(due);
    this.els.dailyBonusText.textContent = this.t(due ? 'daily.rulesBonus' : 'daily.rulesPractice');
    this.els.dailyStartBtn.textContent = this.t(practice ? 'daily.practice' : d.live ? 'daily.continue' : 'daily.start');
    const stored = this.dailyStore.get(d.day);
    // Mejor resultado de hoy, si es de este reto.
    const best = stored && stored.challenge === d.level.id && stored.mode === d.mode ? stored : null;
    this.els.dailyPrizes.hidden = practice;
    if (evolution) {
      // Tres etapas encadenadas con el total de Fragmentos al llegar a cada una.
      this.els.dailyPrizes.innerHTML = [1, 2, 3].map((n) => `<div class="prize stage${n <= (best?.bestStars ?? 0) ? ' is-done' : ''}" role="listitem" aria-label="${this.t('evo.prize', { stage: n, n: rewardFor(n) })}">`
        + `<span class="stage-num">${n}</span><span class="prize-gain">${FRAGMENT_ICON}${rewardFor(n)}</span></div>`).join('');
      this.els.dailyBest.hidden = !best;
      if (best) this.els.dailyBest.textContent = this.t('evo.best', { n: best.bestStars });
      return;
    }
    // Los límites reales de este reto; retomado, los que ya no se alcanzan quedan apagados.
    const reachable = starsForTime(this.#elapsed(), d.times);
    this.els.dailyPrizes.innerHTML = practice ? '' : [3, 2, 1].map((stars) => {
      const time = this.#time(d.times[3 - stars] * 1000);
      return `<div class="prize${stars > reachable ? ' is-gone' : ''}" role="listitem" aria-label="${this.t('daily.prize', { stars, time, n: rewardFor(stars) })}">${starsRow(stars)}`
        + `<span class="prize-time"><small>${this.t('daily.upTo')}</small> ${time}</span><span class="prize-gain">${FRAGMENT_ICON}+${rewardFor(stars)}</span></div>`;
    }).join('');
    // Estado del intento oficial: en curso, su resultado o terminado sin superar.
    const { status, ms = 0 } = this.dailyStore.official(d.day);
    const key = status === 'active' || status === 'won' ? status : 'over';
    this.els.dailyBest.hidden = status === 'none';
    this.els.dailyBest.dataset.official = status === 'none' ? 'none' : key;
    this.els.dailyBest.textContent = status === 'none' ? '' : this.t(`daily.official.${key}`, { time: this.#time(ms, key === 'won'), stars: stored?.bestStars ?? 0 });
  }

  #elapsed() {
    const d = this.daily;
    return d.base + (d.since !== null ? this.now() - d.since : 0);
  }

  #startClock() {
    if (this.daily?.mode !== 'timed') return;
    if (this.daily.since === null) this.daily.since = this.now();
    this.root.dataset.daily = 'running';
    this.#renderClock();
  }

  #stopClock() {
    const d = this.daily;
    if (!d || d.mode !== 'timed') return;
    if (d.since !== null) { d.base = this.#elapsed(); d.since = null; }
    this.#saveAttempt();
    this.#renderClock();
  }

  /** Intento nuevo: cronómetro a 0 y, si `run`, en marcha (figura evolutiva: sin cronómetro). */
  #resetClock(run) {
    const d = this.daily;
    d.attemptReward = 0;
    d.streakUp = 0;
    d.bestBefore = this.dailyStore.get(d.day);
    if (d.mode === 'evolution') {
      d.finished = false;
      d.started = d.started || run;
      this.root.dataset.daily = d.started ? 'running' : 'ready';
      return;
    }
    d.base = 0;
    d.since = null;
    d.finished = false;
    d.started = d.started || run;
    if (run) this.#startClock();
    else this.#renderClock();
  }

  /** Cronómetro del encabezado y las estrellas que aún se pueden conseguir. */
  #renderClock() {
    if (this.daily?.mode !== 'timed') return;
    const ms = this.#elapsed();
    this.els.dailyTime.textContent = this.#time(ms);
    const reachable = starsForTime(ms, this.daily.times);
    const stars = this.els.dailyClock.querySelectorAll('.star');
    stars.forEach((s, i) => s.classList.toggle('is-on', i < reachable));
    this.els.dailyClock.dataset.stars = String(reachable);
    this.els.dailyClock.setAttribute('aria-label', this.t('daily.timerLabel', { time: this.#time(ms) }));
  }

  /**
   * Reto superado. Intento oficial: se registran el tiempo, las estrellas y los Fragmentos.
   * Práctica: solo se muestra el tiempo y, si el intento oficial no dio nada, paga 5 Fragmentos
   * una vez al día (R6.2.1), sin tocar el registro del reto.
   */
  #finishDaily() {
    this.#stopClock();
    const d = this.daily;
    d.finished = true;
    this.root.dataset.daily = 'done';
    const ms = Math.round(d.base);
    const stars = starsForTime(ms, d.times);
    const streak = this.dailyStore.streak(d.day).current;
    const out = d.live ? this.dailyStore.finish({ day: d.day, challenge: d.level.id, ms, stars }) : null;
    this.#noteStreak(streak);
    d.live = false;
    this.lastDaily = { ms, stars, official: Boolean(out), reward: out?.reward ?? 0 };
    if (!out && this.#practiceDue(d.day)) {
      this.lastDaily.reward = this.fragments.practice(d.day);
      this.#renderLevelInfo(); // ya no quedan Fragmentos por ganar
    }
    if (out) this.fragments.daily(d.day, out.entry.fragments); // R4.1: al saldo, solo la diferencia
  }

  #onDailyWin() {
    if (this.daily.mode === 'evolution') return this.#onEvolutionEnd(true);
    const { ms, stars, official, reward } = this.lastDaily;
    this.lastDaily = null;
    const note = !official ? 'daily.practiceNote' : !stars ? 'daily.slow' : '';
    this.showOverlay({
      title: 'daily.winTitle', text: 'daily.time', stars: official ? stars : 0, showStars: official, note, reward, streak: this.daily.streakUp,
      params: { timeMs: ms }, button: official ? 'daily.practice' : 'daily.retry', alt: 'daily.menu',
    }, () => this.requestRestart(), () => this.openMenu());
  }

  // ---------- Figura evolutiva (R3.3) ----------

  /** Las tres figuras: formadas, la actual (destacada) y las siguientes; y «Figura N de 3». */
  #renderEvolution() {
    const d = this.daily;
    if (!d || d.mode !== 'evolution') return;
    const stage = this.game.stage;
    const total = this.game.stageCount;
    this.els.evoFigs.forEach((fig, i) => {
      const state = i < stage ? 'done' : i === stage ? 'current' : 'next';
      fig.dataset.state = state;
      const key = state === 'done' ? 'evo.figDone' : state === 'current' ? 'evo.figCurrent' : 'evo.figNext';
      fig.setAttribute('aria-label', this.t(key, { n: i + 1 }));
    });
    this.root.dataset.stage = String(stage);
    this.els.targetLabel.textContent = this.t('evo.stage', { n: Math.min(stage + 1, total), total });
  }

  /** Figura formada: 1 estrella por figura; se registra solo la diferencia de Fragmentos. */
  #recordEvolution() {
    const d = this.daily;
    const streak = this.dailyStore.streak(d.day).current;
    const out = this.dailyStore.record({ day: d.day, challenge: d.level.id, mode: 'evolution', stars: this.game.stage });
    this.#noteStreak(streak);
    d.attemptReward += out.reward;
    this.fragments.daily(d.day, out.entry.fragments); // R4.1: al saldo, solo la diferencia
    if (this.game.status === STATUS.WON) {
      d.finished = true;
      this.root.dataset.daily = 'done';
    }
  }

  /** Figura formada (no la última): el objetivo pasa a la siguiente, sin reiniciar el tablero. */
  #onStageComplete() {
    this.audio.play('win', { game: true });
    this.#showMessage('evo.stageDone', { n: this.game.stage, next: this.game.stage + 1 });
  }

  /**
   * Fin del intento (las tres figuras o sin oportunidades): figuras formadas, estrellas y
   * Fragmentos. Sin oportunidades, el tablero sigue en su último estado válido: reintentar gratis
   * o, una vez por intento, continuar con un anuncio.
   */
  #onEvolutionEnd(won) {
    const d = this.daily;
    const n = this.game.stage;
    const prev = d.bestBefore;
    const before = prev && prev.challenge === d.level.id && prev.mode === 'evolution' ? prev.bestStars : 0;
    const note = before && n > before ? 'evo.record' : before > n ? 'evo.bestToday' : '';
    const ad = !won && this.#canWatchDailyAd();
    this.showOverlay({
      title: won ? 'evo.winTitle' : 'out.title', out: !won, streak: d.streakUp, text: 'evo.formed', stars: n, showStars: true, note,
      reward: d.attemptReward, params: { n, best: before }, button: won ? 'daily.retry' : 'out.retry', alt: ad ? 'out.continue' : 'daily.menu',
    }, () => this.requestRestart(), () => (ad ? this.requestContinue() : this.openMenu()));
  }

  /** Fin del modo diario (al salir de la partida): vuelve el modo campaña. */
  #endDaily() {
    clearInterval(this.clockTimer);
    if (!this.daily) return;
    this.#saveAttempt(); // salir no termina el intento oficial: se retoma durante el mismo día
    this.daily = null;
    this.root.dataset.mode = 'campaign';
    delete this.root.dataset.practice;
    delete this.root.dataset.daily;
    delete this.root.dataset.dailyChallenge;
    delete this.root.dataset.dailyMode;
    delete this.root.dataset.stage;
    if (this.els) {
      this.els.dailyTag.hidden = true;
      this.els.dailyClock.hidden = true;
      this.els.dailyIntro.hidden = true;
      this.els.evoRow.hidden = true;
      this.els.targetLabel.textContent = this.t('game.target');
    }
  }

  destroy() {
    this.token += 1;
    clearTimeout(this.timer);
    clearTimeout(this.movingTimer);
    clearTimeout(this.messageTimer);
    clearTimeout(this.bannerTimer);
    clearInterval(this.clockTimer);
    clearInterval(this.dayTimer);
    this.root.ownerDocument.defaultView?.removeEventListener('pagehide', this.onPageHide);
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

// Demostraciones de las mecánicas (R6.4) con las piezas del propio juego: una fija que sostiene a
// otra en el aire, el objetivo de dos colores con sus piezas y una pareja con el mismo símbolo.
const cellsOf = (x, y, w, h) => Array.from({ length: w * h }, (_, i) => [x + (i % w), y + Math.floor(i / w)]);
const MECHANIC_DEMOS = {
  fixed: { width: 4, height: 3, pieces: [
    { id: 'demo-1', index: 0, cells: cellsOf(1, 0, 2, 1) }, { id: 'demo-2', index: 1, fixed: true, cells: cellsOf(0, 1, 4, 1) }] },
  colors: { width: 4, height: 2, colors: true, pieces: [
    { id: 'demo-1', index: 0, color: 'c', cells: cellsOf(0, 0, 2, 2) }, { id: 'demo-2', index: 1, color: 'm', cells: cellsOf(2, 0, 2, 2) }] },
  links: { width: 5, height: 2, pieces: [
    { id: 'demo-1', index: 0, link: 'demo-3', cells: cellsOf(0, 0, 1, 2) }, { id: 'demo-2', index: 3, cells: cellsOf(1, 1, 3, 1) }, { id: 'demo-3', index: 4, link: 'demo-1', cells: cellsOf(4, 0, 1, 2) }] },
};
function drawMechanicDemo(el, id) {
  const { width, height, pieces, colors } = MECHANIC_DEMOS[id];
  const make = (className) => {
    const grid = document.createElement('div');
    grid.className = `grid ${className}`;
    grid.style.aspectRatio = `${width} / ${height}`;
    el.append(grid);
    return grid;
  };
  el.dataset.demo = id;
  const target = { cells: pieces.flatMap((p) => p.cells), colors: colors ? pieces.flatMap((p) => p.cells.map(() => p.color)) : null };
  if (colors) {
    renderTarget(make('demo-target'), { width, height, target });
    el.insertAdjacentHTML('beforeend', '<span class="demo-equals"></span>');
  }
  const view = new BoardView(make('demo-board'));
  view.setup({ width, height, pieces, target });
  view.render(pieces);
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
export function testLevelFromQuery(search, count, param = 'level') {
  const value = new URLSearchParams(search).get(param);
  if (value === null || !/^\d+$/.test(value.trim())) return null;
  const n = Number(value);
  return n >= 1 && n <= count ? n - 1 : null;
}
