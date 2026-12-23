// Punto de entrada: crea la aplicación con la campaña, el progreso, las partidas guardadas,
// las habilidades y el audio (música y efectos sintetizados con Web Audio, sin archivos).
// Parámetro de desarrollo: ?level=N abre directamente el nivel N en modo prueba
// (no desbloquea niveles ni modifica el progreso, las partidas ni las cargas reales).
// ?demo=N (R2) abre el nivel de prueba N de las mecánicas especiales (src/core/demo-levels.js),
// también en modo prueba y con las habilidades disponibles desde el primero.
// ?daily (R3.2) abre el reto diario de hoy, y ?daily=N el reto N del catálogo, en modo prueba
// (sin necesidad de haber superado el nivel 8; los resultados solo se guardan en memoria).
// ?shoptest=1 (revisión de la tienda): juego normal con almacenamiento propio, que empieza con
// 3.000 Fragmentos y los 100 niveles desbloqueados; se compra, equipa y guarda de verdad, sin
// tocar el progreso ni el saldo reales (ver seedShopTest en ui/storage.js).
// ?shoptest=1&date=AAAA-MM-DD (R6.2): el mismo almacenamiento de revisión con ese día como «hoy»,
// para revisar rachas, fines de semana y el límite de anuncios sin cambiar el reloj.
// En la versión de entrega (<html data-release="true">) ninguno de estos parámetros se activa.
import { LEVELS } from './core/levels.js?v=958748f';
import { DEMO_LEVELS } from './core/demo-levels.js?v=958748f';
import { devAbilities } from './core/abilities.js?v=958748f';
import { App, testLevelFromQuery } from './ui/app.js?v=958748f';
import { AudioEngine } from './audio/engine.js?v=958748f';
import { SimulatedRewardedAds } from './ui/ads-sim.js?v=958748f';
import { isDayKey } from './core/daily.js?v=958748f';
import { keepBuildFresh } from './ui/freshness.js?v=958748f';
import {
  browserStorage, createAbilityStore, createCosmeticsStore, createDailyStore, createFragmentStore, createGameStore, createProgressStore, createSettingsStore, createStarsStore, createTipsStore, memoryStorage,
  readSavedRewards, RELEASE, seedShopTest, SHOP_TEST,
} from './ui/storage.js?v=958748f';
import { AD_REWARD } from './core/fragments.js?v=958748f';

const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
// Versión de entrega: los parámetros de desarrollo se ignoran (como si la dirección no los tuviera).
const search = RELEASE ? '' : location.search;
const demoIndex = testLevelFromQuery(search, DEMO_LEVELS.length, 'demo');
const demo = demoIndex !== null;
const levels = demo ? DEMO_LEVELS : LEVELS;
// ?daily (reto de hoy) o ?daily=N (contrarreloj N); ?evo o ?evo=N (figura evolutiva N, R3.3).
// Siempre en modo prueba: no hace falta el nivel 8 y no se guarda nada.
const query = new URLSearchParams(search);
const evoParam = demo ? null : query.get('evo');
const dailyParam = demo ? null : evoParam ?? query.get('daily');
const dailyTest = dailyParam !== null;
const dailyMode = evoParam !== null ? 'evolution' : null;
const dailyStart = dailyTest && /^\d+$/.test(dailyParam.trim()) ? Number(dailyParam) - 1 : null;
const testIndex = demo ? demoIndex : dailyTest ? null : testLevelFromQuery(search, LEVELS.length);
const testMode = testIndex !== null || dailyTest;
const storage = browserStorage();
const reviewDay = SHOP_TEST && isDayKey(query.get('date')) ? query.get('date') : null;
// Revisión de la tienda: siembra su almacenamiento propio la primera vez (no en modo prueba).
if (SHOP_TEST && !testMode && !demo) seedShopTest(storage, { levelCount: LEVELS.length, adReward: AD_REWARD });
// Las preferencias de audio e idioma no son progreso: se comparten también en modo prueba.
const settings = createSettingsStore({ storage });
// Fragmentos (R4.1): saldo en localStorage. En modo prueba se lee el real y nunca se escribe.
const fragments = createFragmentStore({ storage, readOnly: testMode });

window.shapeLogic = new App(document.getElementById('app'), {
  levels,
  // Niveles de prueba: progreso propio en memoria (el real no se lee ni se escribe).
  store: demo ? createProgressStore({ storage: memoryStorage(), levelCount: levels.length })
    : createProgressStore({ storage, levelCount: LEVELS.length, readOnly: testMode }),
  // En modo prueba las partidas viven solo en memoria: aisladas de las reales.
  games: createGameStore({ storage: testMode ? null : storage }),
  // Cargas de las habilidades: en modo prueba, en memoria y con recargas de desarrollo
  // directas (sin simular anuncios); en modo normal, en localStorage y sin recargas hasta M5.
  abilities: testMode ? createAbilityStore({ storage: null, initial: devAbilities() }) : createAbilityStore({ storage }),
  // Explicaciones de las mecánicas (R2.2): en modo prueba, en memoria (se ven al abrir el nivel).
  tips: createTipsStore({ storage: testMode ? null : storage }),
  // Estrellas (R3.1): mejor resultado por nivel; en modo prueba, en memoria (aisladas de las reales).
  stars: createStarsStore({ storage: testMode ? null : storage }),
  // Reto diario (R3.2): mejor tiempo y puntuación por día y Fragmentos registrados (para R4).
  daily: createDailyStore({ storage: testMode ? null : storage }),
  dailyStart,
  dailyMode,
  ...(reviewDay ? { today: () => reviewDay } : {}),
  // La migración única de los Fragmentos lee el progreso, las estrellas y los retos guardados.
  fragments,
  // Colección (R4.2): material y fondo equipados (solo lo adquirido). En modo prueba se pueden
  // probar durante la sesión, pero no se guardan.
  cosmetics: createCosmeticsStore({ storage, owns: (key) => fragments.owns(key), readOnly: testMode }),
  savedRewards: () => readSavedRewards(storage, LEVELS),
  // Demostración: anuncios recompensados SIMULADOS (oportunidades, habilidades y Fragmentos).
  // Para la integración real de Monou basta con sustituir este objeto (mismo contrato que ui/ads.js).
  ads: new SimulatedRewardedAds({ container: document.getElementById('app') }),
  startScreen: dailyTest ? 'daily' : testMode ? 'game' : 'menu',
  startIndex: testIndex ?? 0,
  testMode,
  demo,
  animate: !reducedMotion,
  settings,
  // El contexto de audio no se crea hasta la primera interacción del jugador.
  audio: new AudioEngine(settings.get()),
});
document.documentElement.dataset.ready = 'true';
// Publicación: si esta copia (caché o pestaña restaurada) no es la última versión, recarga.
if (!testMode) keepBuildFresh();
