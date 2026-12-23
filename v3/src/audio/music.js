// Compositor de música ambiental generativa (lógica pura, sin Web Audio).
// Electrónica relajada y minimalista: acordes largos de pad en La menor / Do mayor con
// extensiones suaves (9.ª, 11.ª), un bajo muy discreto y notas sueltas de campana de la
// escala pentatónica. Nada se repite en bucle: la armonía avanza por una cadena de Markov
// (nunca repite acorde) y la melodía se elige al azar, con silencios frecuentes para no
// cansar ni distraer de la concentración.

/** Acordes: bajo y voces del pad (notas MIDI), con transiciones posibles y su peso. */
export const CHORDS = {
  Am9: { bass: 45, pad: [57, 60, 64, 71], next: { Fmaj9: 3, Dm11: 2, Em7: 2, Cmaj9: 1 } },
  Fmaj9: { bass: 41, pad: [57, 60, 64, 67], next: { Cmaj9: 3, G69: 2, Am9: 2, Dm11: 1 } },
  Cmaj9: { bass: 48, pad: [55, 59, 62, 64], next: { G69: 3, Am9: 2, Fmaj9: 2, Em7: 1 } },
  G69: { bass: 43, pad: [55, 59, 62, 69], next: { Am9: 3, Em7: 2, Cmaj9: 1, Fmaj9: 1 } },
  Dm11: { bass: 50, pad: [57, 60, 65, 67], next: { G69: 3, Am9: 2, Fmaj9: 1 } },
  Em7: { bass: 40, pad: [55, 59, 62, 67], next: { Am9: 3, Fmaj9: 2, Dm11: 1 } },
};

/** Pentatónica de La menor en registro agudo (campanas). */
export const BELL_NOTES = [69, 72, 74, 76, 79, 81, 84];

export const midiToHz = (n) => 440 * 2 ** ((n - 69) / 12);

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function weighted(rng, entries) {
  const total = entries.reduce((s, [, w]) => s + w, 0);
  let r = rng() * total;
  for (const [key, w] of entries) {
    r -= w;
    if (r < 0) return key;
  }
  return entries[entries.length - 1][0];
}

/**
 * Compositor: cada llamada a next() devuelve el siguiente tramo musical:
 * { chord, duration (s), bells: [{ at (s desde el inicio del tramo), note, velocity }] }.
 */
export function createComposer(seed = Date.now()) {
  const rng = mulberry32(seed);
  let chord = 'Am9';
  let lastBell = null;
  let first = true;

  return {
    next() {
      if (!first) chord = weighted(rng, Object.entries(CHORDS[chord].next));
      first = false;
      const duration = rng() < 0.6 ? 10 : 14;
      const bells = [];
      // Alrededor de un tercio de los tramos solo tienen pad (respiro).
      if (rng() > 0.35) {
        let at = 1.5 + rng() * 2.5;
        const count = 1 + Math.floor(rng() * 4); // 1–4 notas
        const chordTones = new Set(CHORDS[chord].pad.map((n) => n % 12));
        for (let i = 0; i < count && at < duration - 2; i++) {
          // Preferir notas del acorde; nunca repetir la nota anterior.
          const options = BELL_NOTES.filter((n) => n !== lastBell);
          const preferred = options.filter((n) => chordTones.has(n % 12));
          const pool = preferred.length && rng() < 0.7 ? preferred : options;
          const note = pool[Math.floor(rng() * pool.length)];
          bells.push({ at: Number(at.toFixed(3)), note, velocity: 0.55 + rng() * 0.45 });
          lastBell = note;
          at += 1.2 + rng() * 2.6;
        }
      }
      return { chord, duration, bells };
    },
  };
}
