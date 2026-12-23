// Efectos de sonido sintetizados (Web Audio, sin archivos). Identidad «Crystal Resonance»
// (M4.5, D-24): objetos de cristal, vidrio y porcelana que se tocan y resuenan, afinados en la
// misma escala que la música (La menor pentatónica).
//
// - Síntesis modal: cada objeto es un conjunto de senos con las razones de sus modos de
//   vibración reales, cada uno con su caída; el modo principal puede desdoblarse unos hercios
//   (batido, el temblor del vidrio). Afinación fija: sin barridos de tono.
// - Contacto: un impulso de ruido brevísimo por un filtro de banda (el «tic» de la uña o la ficha).
// - El asentamiento y la derrota conservan las recetas de M4 (elección de la propietaria).
//
// Cada receta crea sus nodos en `dest` a partir de `t` y devuelve la duración aproximada (s)
// para llevar la cuenta de voces activas. La «sala de cristal» (reverberación breve) está en el
// bus de efectos del motor (src/audio/engine.js), no en las recetas.
import { midiToHz } from './music.js?v=8d1a634';

const SILENT = 0.0001;
const PENTA = [57, 60, 62, 64, 67, 69, 72, 74, 76, 79]; // La menor pentatónica

// Razones de los modos (frecuencia de cada modo / fundamental).
const GLASS_BOWL = [1, 2.83, 5.42, 8.88]; // copa de vidrio
const PORCELAIN = [1, 1.73, 2.33, 3.91]; // campana o cuenco de porcelana (placa circular)

/**
 * Al terminar la fuente se desconecta su cadena: sin esto, filtros y ganancias siguen
 * procesándose hasta que el recolector de basura los libera.
 */
export function releaseOnEnd(source, nodes) {
  source.addEventListener?.('ended', () => {
    for (const node of [source, ...nodes]) {
      try { node.disconnect(); } catch { /* ya desconectado */ }
    }
  }, { once: true });
}

// ---------- Recetas de M4 (asentamiento y derrota) ----------

/** Envolvente: ataque lineal corto y caída exponencial hasta el silencio. */
function envelope(gain, t, peak, attack, decay) {
  gain.gain.setValueAtTime(SILENT, t);
  gain.gain.linearRampToValueAtTime(peak, t + attack);
  gain.gain.exponentialRampToValueAtTime(SILENT, t + attack + decay);
}

function tone(ctx, dest, { t, type = 'sine', freq, toFreq = null, glide = 0.1, peak, attack = 0.005, decay, filter = null }) {
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (toFreq) osc.frequency.exponentialRampToValueAtTime(toFreq, t + glide);
  const gain = ctx.createGain();
  envelope(gain, t, peak, attack, decay);
  let out = osc;
  if (filter) {
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = filter;
    osc.connect(f);
    out = f;
  }
  out.connect(gain);
  gain.connect(dest);
  releaseOnEnd(osc, [out, gain]);
  osc.start(t);
  osc.stop(t + attack + decay + 0.05);
  return osc;
}

const noiseCache = new WeakMap();
function noiseBuffer(ctx) {
  if (!noiseCache.has(ctx)) {
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.3), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let seed = 12345;
    for (let i = 0; i < data.length; i++) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      data[i] = (seed / 4294967296) * 2 - 1;
    }
    noiseCache.set(ctx, buffer);
  }
  return noiseCache.get(ctx);
}

function noise(ctx, dest, { t, peak, decay, type = 'lowpass', freq }) {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(ctx);
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  const gain = ctx.createGain();
  envelope(gain, t, peak, 0.003, decay);
  src.connect(f);
  f.connect(gain);
  gain.connect(dest);
  releaseOnEnd(src, [f, gain]);
  src.start(t);
  src.stop(t + decay + 0.05);
  return src;
}

// ---------- Síntesis modal de Crystal Resonance ----------

/** Un modo: seno con ataque casi instantáneo (o frotado) y caída exponencial. */
function partial(ctx, out, t, { freq, peak, decay, attack = 0.0015 }) {
  if (freq > ctx.sampleRate / 2.2) return t; // por encima de Nyquist no suena (y aliasaría)
  const osc = ctx.createOscillator();
  osc.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(SILENT, t + attack + decay);
  osc.connect(g);
  g.connect(out);
  releaseOnEnd(osc, [g]);
  osc.start(t);
  osc.stop(t + attack + decay + 0.02);
  return t + attack + decay;
}

/**
 * Cuerpo resonante: un modo por razón, con su ganancia y su caída. `beat` (Hz) desdobla el
 * modo principal (batido del cristal); `attack` > 0,01 s lo convierte en cristal frotado.
 */
function body(ctx, out, t, { freq, ratios, gains, decays, peak, beat = 0, attack = 0.0015 }) {
  ratios.forEach((r, i) => {
    const g = gains[i] ?? 0;
    if (!g) return;
    const p = { freq: freq * r, peak: peak * g, decay: decays[i] ?? decays.at(-1), attack };
    if (i === 0 && beat) {
      partial(ctx, out, t, { ...p, peak: p.peak * 0.62 });
      partial(ctx, out, t, { ...p, freq: p.freq + beat, peak: p.peak * 0.45 });
    } else {
      partial(ctx, out, t, p);
    }
  });
}

const contactCache = new WeakMap();
function contactBuffer(ctx) {
  if (!contactCache.has(ctx)) {
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.25), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let seed = 0xc4157a1; // semilla propia de Crystal Resonance
    for (let i = 0; i < data.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      data[i] = (seed / 4294967296) * 2 - 1;
    }
    contactCache.set(ctx, buffer);
  }
  return contactCache.get(ctx);
}

/** Contacto: impulso de ruido brevísimo por un filtro de banda (uña, yema, ficha). */
function contact(ctx, out, t, { freq, q = 1, peak, decay }) {
  const src = ctx.createBufferSource();
  src.buffer = contactBuffer(ctx);
  const f = ctx.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = Math.min(freq, ctx.sampleRate / 2.3);
  f.Q.value = q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(peak, t + 0.0008);
  g.gain.exponentialRampToValueAtTime(SILENT, t + 0.0008 + decay);
  src.connect(f);
  f.connect(g);
  g.connect(out);
  releaseOnEnd(src, [f, g]);
  src.start(t);
  src.stop(t + decay + 0.02);
}

const removeFreq = (step) => midiToHz(PENTA[Math.abs(step) % PENTA.length] + 12);
const sizeFactor = (size) => Math.min(Math.max(size, 1), 6) / 6;

/**
 * Volumen de cada receta, medido con el motor real frente a la música (M4.5): el clic, la
 * eliminación y la victoria quedan a ±0,5 dB de la sonoridad de los efectos de M4; el clic
 * sigue discreto (unos 9 dB por debajo de la música) y las habilidades, cerca de ella.
 */
export const SFX_GAIN = Object.freeze({ click: 0.85, remove: 1, win: 1.6, scanner: 1.4, protection: 1 });

export const SFX = {
  /** Clic de botón · «Borde de copa»: golpecito en el borde de una copa fina, con leve temblor. */
  click(ctx, dest, t) {
    const k = SFX_GAIN.click;
    contact(ctx, dest, t, { freq: 7000, q: 5, peak: 0.03 * k, decay: 0.008 });
    body(ctx, dest, t, { freq: midiToHz(93), ratios: GLASS_BOWL, gains: [1, 0.22], decays: [0.16, 0.06], peak: 0.045 * k, beat: 3 });
    return 0.18;
  },

  /** Eliminación · «Copa afinada»: nota clara con batido que sube por la escala con cada movimiento. */
  remove(ctx, dest, t, { step = 0, size = 3 } = {}) {
    const k = SFX_GAIN.remove;
    const f = removeFreq(step);
    const s = sizeFactor(size);
    contact(ctx, dest, t, { freq: Math.min(f * 4, 9000), q: 3, peak: 0.05 * k, decay: 0.014 });
    body(ctx, dest, t, { freq: f, ratios: GLASS_BOWL, gains: [1, 0.42, 0.2, 0.08], decays: [0.5 + 0.15 * s, 0.28, 0.13, 0.06], peak: 0.085 * k, beat: 2.2 });
    return 0.7;
  },

  /** Asentamiento (M4): golpe grave y amortiguado; `weight` (1–3) según cuántas piezas aterrizan. */
  land(ctx, dest, t, { weight = 1 } = {}) {
    const w = Math.min(Math.max(weight, 1), 3);
    tone(ctx, dest, { t, freq: 120, toFreq: 58, glide: 0.11, peak: 0.16 + 0.05 * w, decay: 0.14 });
    noise(ctx, dest, { t, peak: 0.04 + 0.015 * w, decay: 0.06, freq: 420 });
    return 0.2;
  },

  /** Victoria · «Armónica de cristal»: arpegio de copas y un acorde de cristal frotado que se abre. */
  win(ctx, dest, t) {
    const k = SFX_GAIN.win;
    [81, 84, 88, 93, 96].forEach((n, i) => {
      const s = t + i * 0.085;
      contact(ctx, dest, s, { freq: 6000, q: 3, peak: 0.025 * k, decay: 0.01 });
      body(ctx, dest, s, { freq: midiToHz(n), ratios: GLASS_BOWL, gains: [1, 0.3, 0.12], decays: [1.1, 0.4, 0.15], peak: 0.06 * k, beat: 2.5 });
    });
    [69, 76, 81].forEach((n, i) => body(ctx, dest, t + 0.42, {
      freq: midiToHz(n), ratios: [1, 2.83], gains: [1, 0.1], decays: [1.4, 0.5], peak: 0.032 * k, beat: 1.4 + i * 0.4, attack: 0.35,
    }));
    return 2.2;
  },

  /** Derrota (M4): tres notas descendentes, graves y apagadas (sin estridencias). */
  lose(ctx, dest, t) {
    [[64, 0], [60, 0.22], [52, 0.44]].forEach(([n, d]) => tone(ctx, dest, {
      t: t + d, freq: midiToHz(n), toFreq: midiToHz(n) * 0.985, glide: 0.3, peak: 0.14, attack: 0.01, decay: 0.55,
    }));
    return 1.05;
  },

  /** Habilidad Escáner · «Resonancia de copa»: dedo húmedo en el borde de una copa. */
  scanner(ctx, dest, t) {
    const k = SFX_GAIN.scanner;
    contact(ctx, dest, t, { freq: 4500, q: 2, peak: 0.015 * k, decay: 0.01 });
    body(ctx, dest, t, { freq: midiToHz(81), ratios: [1, 2.83], gains: [1, 0.15], decays: [0.45, 0.2], peak: 0.045 * k, beat: 2.6, attack: 0.12 });
    return 0.6;
  },

  /** Habilidad Protección · «Campana de porcelana»: campana pequeña con un apoyo grave (escudo cálido). */
  protection(ctx, dest, t) {
    const k = SFX_GAIN.protection;
    contact(ctx, dest, t, { freq: 2200, q: 1, peak: 0.04 * k, decay: 0.014 });
    body(ctx, dest, t, { freq: midiToHz(76), ratios: PORCELAIN, gains: [1, 0.5, 0.35, 0.12], decays: [0.7, 0.35, 0.2, 0.1], peak: 0.065 * k });
    partial(ctx, dest, t, { freq: midiToHz(57), peak: 0.04 * k, decay: 0.5, attack: 0.004 });
    return 0.75;
  },
};

export const SFX_NAMES = Object.keys(SFX);

/** Sala de cristal: respuesta al impulso breve (1,2 s), estéreo, generada aquí (sin archivos). */
export function roomImpulse(ctx, seconds = 1.2) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const ir = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = ir.getChannelData(ch);
    let a = (0x51a + ch) >>> 0;
    const rnd = () => { a = (Math.imul(a, 1664525) + 1013904223) >>> 0; return a / 4294967296; };
    let low = 0;
    for (let i = 0; i < length; i++) {
      const x = i / length;
      low += 0.35 * ((rnd() * 2 - 1) - low); // ruido algo suavizado: cola menos sibilante
      data[i] = low * (1 - x) ** 3.2 * (i < ctx.sampleRate * 0.004 ? i / (ctx.sampleRate * 0.004) : 1);
    }
  }
  return ir;
}
