// Punto de entrada: crea la aplicación con la campaña, el progreso, las partidas guardadas,
// las habilidades y el audio (música y efectos sintetizados con Web Audio, sin archivos).
// Parámetro de desarrollo: ?level=N abre directamente el nivel N en modo prueba
// (no desbloquea niveles ni modifica el progreso, las partidas ni las cargas reales).
import { LEVELS } from './core/levels.js?v=a95e376';
import { devAbilities } from './core/abilities.js?v=a95e376';
import { App, testLevelFromQuery } from './ui/app.js?v=a95e376';
import { AudioEngine } from './audio/engine.js?v=a95e376';
import { SimulatedRewardedAds } from './ui/ads-sim.js?v=a95e376';
import { keepBuildFresh } from './ui/freshness.js?v=a95e376';
import {
  browserStorage, createAbilityStore, createGameStore, createProgressStore, createSettingsStore,
} from './ui/storage.js?v=a95e376';

const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
const testIndex = testLevelFromQuery(location.search, LEVELS.length);
const testMode = testIndex !== null;
const storage = browserStorage();
// Las preferencias de audio e idioma no son progreso: se comparten también en modo prueba.
const settings = createSettingsStore({ storage });

window.shapeLogic = new App(document.getElementById('app'), {
  levels: LEVELS,
  store: createProgressStore({ storage, levelCount: LEVELS.length, readOnly: testMode }),
  // En modo prueba las partidas viven solo en memoria: aisladas de las reales.
  games: createGameStore({ storage: testMode ? null : storage }),
  // Cargas de las habilidades: en modo prueba, en memoria y con recargas de desarrollo
  // directas (sin simular anuncios); en modo normal, en localStorage y sin recargas hasta M5.
  abilities: testMode ? createAbilityStore({ storage: null, initial: devAbilities() }) : createAbilityStore({ storage }),
  // Demostración: anuncios recompensados SIMULADOS (reiniciar, deshacer y recargar habilidades).
  // Para la integración real de Monou basta con sustituir este objeto (mismo contrato que ui/ads.js).
  ads: new SimulatedRewardedAds({ container: document.getElementById('app') }),
  startScreen: testMode ? 'game' : 'menu',
  startIndex: testIndex ?? 0,
  testMode,
  animate: !reducedMotion,
  settings,
  // El contexto de audio no se crea hasta la primera interacción del jugador.
  audio: new AudioEngine(settings.get()),
});
document.documentElement.dataset.ready = 'true';
// Publicación: si esta copia (caché o pestaña restaurada) no es la última versión, recarga.
if (!testMode) keepBuildFresh();
