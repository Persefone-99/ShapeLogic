// Motor de audio: música generativa y efectos con Web Audio (sin archivos ni dependencias).
//
// - Respeta la reproducción automática: el AudioContext se crea y se reanuda solo tras la
//   primera interacción del jugador (unlock).
// - Una sola instancia, un solo programador de música: activar, reanudar o desbloquear varias
//   veces nunca duplica la reproducción.
// - Pausa (fundido de salida, sin efectos de juego), pestaña oculta (contexto suspendido) y
//   ajustes independientes de música y efectos.
// - Contra la saturación: compresor en la salida, límite de voces y agrupación de efectos
//   iguales muy seguidos (p. ej. varias piezas que aterrizan a la vez).
import { CHORDS, createComposer, midiToHz } from './music.js?v=e8c02fe';
import { SFX, roomImpulse } from './sfx.js?v=e8c02fe';

// `room`: envío de los efectos a la «sala de cristal» (reverberación breve de Crystal
// Resonance, M4.5). La música no pasa por ella.
export const LEVELS = Object.freeze({ music: 0.3, sfx: 0.7, master: 0.85, room: 0.2 });
const LOOKAHEAD = 1.5; // s de música programada por adelantado
const TICK_MS = 250;
const MAX_SFX_VOICES = 10;
// Agrupación (s): un mismo efecto no se repite antes de este intervalo. Las habilidades,
// con resonancias largas, no se apilan si se pulsa varias veces seguidas.
const MIN_GAP = { land: 0.045, remove: 0.03, click: 0.03, scanner: 0.25, protection: 0.25 };

const defaultContext = () => {
  const Ctor = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  return Ctor ? new Ctor({ latencyHint: 'interactive' }) : null;
};

export class AudioEngine {
  /**
   * @param {{ createContext?: () => BaseAudioContext | null, music?: boolean, sfx?: boolean,
   *           seed?: number, setInterval?: Function, clearInterval?: Function }} options
   */
  constructor({ createContext = defaultContext, music = true, sfx = true, seed, setInterval: si, clearInterval: ci } = {}) {
    this.createContext = createContext;
    this.musicOn = music;
    this.sfxOn = sfx;
    this.paused = false;
    this.hidden = false;
    this.ctx = null;
    this.timer = null;
    this.composer = createComposer(seed ?? Date.now());
    this.nextSegmentAt = 0;
    this.musicVoices = 0;
    this.voiceEnds = []; // fin (reloj de audio) de cada efecto programado
    this.lastPlayed = {};
    this.counts = { unlock: 0, contexts: 0, musicStarts: 0, segments: 0, sfx: {} };
    this.setIntervalFn = si ?? ((f, ms) => setInterval(f, ms));
    this.clearIntervalFn = ci ?? ((id) => clearInterval(id));
  }

  /** Estado observable (pruebas y diagnóstico). */
  get state() {
    return {
      context: this.ctx ? this.ctx.state : 'none',
      musicOn: this.musicOn,
      sfxOn: this.sfxOn,
      paused: this.paused,
      hidden: this.hidden,
      musicRunning: this.timer !== null,
      musicVoices: this.musicVoices,
      sfxVoices: this.activeSfxVoices(),
      counts: structuredClone(this.counts),
    };
  }

  /** Primera interacción (y siguientes): crea el contexto una sola vez y lo reanuda. */
  unlock() {
    this.counts.unlock += 1;
    if (!this.ctx) {
      this.ctx = this.createContext();
      if (!this.ctx) return; // navegador sin Web Audio: el juego sigue en silencio
      this.counts.contexts += 1;
      this.#buildGraph();
    }
    if (this.ctx.state === 'suspended' && !this.hidden && typeof this.ctx.resume === 'function') {
      this.ctx.resume().catch(() => {});
    }
    this.#updateMusic();
  }

  #buildGraph() {
    const ctx = this.ctx;
    this.compressor = ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -16;
    this.compressor.knee.value = 12;
    this.compressor.ratio.value = 4;
    this.compressor.attack.value = 0.005;
    this.compressor.release.value = 0.2;
    this.master = ctx.createGain();
    this.master.gain.value = LEVELS.master;
    this.compressor.connect(this.master);
    this.master.connect(ctx.destination);

    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = LEVELS.sfx;
    this.sfxBus.connect(this.compressor);
    // Sala de cristal: un único convolver compartido por todos los efectos.
    if (typeof ctx.createConvolver === 'function') {
      this.roomSend = ctx.createGain();
      this.roomSend.gain.value = LEVELS.room;
      this.room = ctx.createConvolver();
      this.room.buffer = roomImpulse(ctx);
      this.sfxBus.connect(this.roomSend);
      this.roomSend.connect(this.room);
      this.room.connect(this.compressor);
    }

    // Música: bus con fundidos, filtro paso bajo suave y eco para las campanas.
    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = 0;
    this.musicTone = ctx.createBiquadFilter();
    this.musicTone.type = 'lowpass';
    this.musicTone.frequency.value = 2600;
    this.musicBus.connect(this.musicTone);
    this.musicTone.connect(this.compressor);
    this.delay = ctx.createDelay(1);
    this.delay.delayTime.value = 0.42;
    this.feedback = ctx.createGain();
    this.feedback.gain.value = 0.32;
    this.echoTone = ctx.createBiquadFilter();
    this.echoTone.type = 'lowpass';
    this.echoTone.frequency.value = 1800;
    this.delay.connect(this.echoTone);
    this.echoTone.connect(this.feedback);
    this.feedback.connect(this.delay);
    this.echoTone.connect(this.musicBus);
  }

  setMusic(on) {
    this.musicOn = Boolean(on);
    this.#updateMusic();
  }

  setSfx(on) {
    this.sfxOn = Boolean(on);
  }

  /** Pausa del juego: la música se funde y no suenan efectos de juego (sí los botones). */
  setPaused(paused) {
    this.paused = Boolean(paused);
    this.#updateMusic();
  }

  /** Pestaña oculta: se suspende todo el audio; al volver se reanuda. */
  setHidden(hidden) {
    this.hidden = Boolean(hidden);
    if (!this.ctx) return;
    if (this.hidden) {
      this.#stopScheduler();
      if (this.ctx.state === 'running' && typeof this.ctx.suspend === 'function') this.ctx.suspend().catch(() => {});
    } else {
      if (this.ctx.state === 'suspended' && typeof this.ctx.resume === 'function') this.ctx.resume().catch(() => {});
      this.#updateMusic();
    }
  }

  #wantsMusic() {
    return Boolean(this.ctx) && this.musicOn && !this.paused && !this.hidden;
  }

  #updateMusic() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const bus = this.musicBus.gain;
    bus.cancelScheduledValues(now);
    bus.setValueAtTime(bus.value, now);
    if (this.#wantsMusic()) {
      bus.linearRampToValueAtTime(LEVELS.music, now + 2.5); // entrada suave
      if (this.timer === null) {
        this.counts.musicStarts += 1;
        this.nextSegmentAt = Math.max(this.nextSegmentAt, now + 0.1);
        this.timer = this.setIntervalFn(() => this.scheduleMusic(), TICK_MS);
        this.scheduleMusic();
      }
    } else {
      bus.linearRampToValueAtTime(0, now + 0.6); // salida suave
      this.#stopScheduler();
    }
  }

  #stopScheduler() {
    if (this.timer !== null) this.clearIntervalFn(this.timer);
    this.timer = null;
  }

  /** Programa los tramos de música que empiecen antes de `until` (por defecto, ahora + margen). */
  scheduleMusic(until = this.ctx.currentTime + LOOKAHEAD) {
    if (!this.ctx) return;
    // Si el reloj ha avanzado sin programar (p. ej. tras suspender), se retoma desde ahora.
    if (this.nextSegmentAt < this.ctx.currentTime) this.nextSegmentAt = this.ctx.currentTime + 0.05;
    while (this.nextSegmentAt < until) {
      const segment = this.composer.next();
      this.#playSegment(segment, this.nextSegmentAt);
      this.nextSegmentAt += segment.duration;
      this.counts.segments += 1;
    }
  }

  /** Cuenta la voz y, al terminar, la descuenta y desconecta su cadena (libera el proceso). */
  #voice(node, end, kind, chain = []) {
    this[kind] += 1;
    node.onended = () => {
      this[kind] -= 1;
      for (const n of [node, ...chain]) {
        try { n.disconnect(); } catch { /* ya desconectado */ }
      }
    };
    node.stop(end);
  }

  #playSegment({ chord, duration, bells }, t) {
    const ctx = this.ctx;
    const { bass, pad } = CHORDS[chord];
    const end = t + duration + 3; // se solapa con el siguiente acorde (fundido cruzado)
    // Pad: dos osciladores ligeramente desafinados por nota, entrada y salida lentas.
    for (const note of pad) {
      for (const detune of [-6, 6]) {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.value = midiToHz(note);
        osc.detune.value = detune;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.022, t + 2.5);
        g.gain.setValueAtTime(0.022, t + duration - 0.5);
        g.gain.linearRampToValueAtTime(0.0001, end);
        osc.connect(g);
        g.connect(this.musicBus);
        osc.start(t);
        this.#voice(osc, end + 0.05, 'musicVoices', [g]);
      }
    }
    // Bajo: seno muy suave.
    const b = ctx.createOscillator();
    b.frequency.value = midiToHz(bass);
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0.0001, t);
    bg.gain.linearRampToValueAtTime(0.06, t + 3);
    bg.gain.setValueAtTime(0.06, t + duration - 1);
    bg.gain.linearRampToValueAtTime(0.0001, end - 1);
    b.connect(bg);
    bg.connect(this.musicBus);
    b.start(t);
    this.#voice(b, end, 'musicVoices', [bg]);
    // Campanas: seno con ataque rápido y cola larga, con eco.
    for (const { at, note, velocity } of bells) {
      const s = t + at;
      const o = ctx.createOscillator();
      o.frequency.value = midiToHz(note);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, s);
      g.gain.linearRampToValueAtTime(0.05 * velocity, s + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 2.4);
      o.connect(g);
      g.connect(this.musicBus);
      g.connect(this.delay);
      o.start(s);
      this.#voice(o, s + 2.5, 'musicVoices', [g]);
    }
  }

  /** Efectos sonando o programados que aún no han terminado. */
  activeSfxVoices() {
    if (!this.ctx) return 0;
    const now = this.ctx.currentTime;
    this.voiceEnds = this.voiceEnds.filter((end) => end > now);
    return this.voiceEnds.length;
  }

  /**
   * Efecto de sonido. `game: true` para los de juego (se silencian en pausa).
   * @returns {boolean} si ha sonado
   */
  play(name, { game = false, delay = 0, ...params } = {}) {
    // Solo con el contexto en marcha: si no, el sonido quedaría retenido y sonaría tarde.
    if (!this.sfxOn || !this.ctx || this.hidden || this.ctx.state !== 'running') return false;
    if (game && this.paused) return false;
    const recipe = SFX[name];
    if (!recipe) return false;
    const t = this.ctx.currentTime + delay;
    const gap = MIN_GAP[name];
    if (gap !== undefined && this.lastPlayed[name] !== undefined && Math.abs(t - this.lastPlayed[name]) < gap) return false;
    if (this.activeSfxVoices() >= MAX_SFX_VOICES) return false;
    this.lastPlayed[name] = t;
    const length = recipe(this.ctx, this.sfxBus, t, params);
    // Cuenta de voces activas (para limitar la polifonía), sin nodos de audio adicionales.
    this.voiceEnds.push(t + length);
    this.counts.sfx[name] = (this.counts.sfx[name] ?? 0) + 1;
    return true;
  }

  dispose() {
    this.#stopScheduler();
    if (this.ctx && this.ctx.state !== 'closed' && typeof this.ctx.close === 'function') this.ctx.close().catch(() => {});
    this.ctx = null;
  }
}

/** Sustituto silencioso con la misma interfaz (pruebas y navegadores sin audio). */
export class SilentAudio {
  constructor() { this.calls = []; }
  get state() { return { context: 'none' }; }
  unlock() { this.calls.push(['unlock']); }
  setMusic(on) { this.calls.push(['music', on]); }
  setSfx(on) { this.calls.push(['sfx', on]); }
  setPaused(p) { this.calls.push(['paused', p]); }
  setHidden(h) { this.calls.push(['hidden', h]); }
  play(name, opts = {}) { this.calls.push(['play', name, opts]); return true; }
  dispose() {}
}
