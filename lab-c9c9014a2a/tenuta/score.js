// Prova di tenuta: fase 0 della «Modalità in auto e camminando» (questione 99, studio a mani libere).
// Pagina fuori dall'app: non tocca il nucleo né il motore audio dell'app.
// Qui stanno solo le parti pure: che cosa suona, quando, e come diventa un file WAV.
// Prova tecnica, non una lezione: conta solo che il suono non si fermi a telefono bloccato.

export const SR = 22050;
export const BEAT = 0.75;

// Specchio di src/core/degrees.ts (CADENCE, MAJOR, pathToTonic): tests/tenuta.test.js verifica che coincidano.
export const CADENCE = [
  { bass: -12, upper: [4, 7, 12] },
  { bass: -7, upper: [5, 9, 12] },
  { bass: -17, upper: [2, 7, 11] },
  { bass: -12, upper: [4, 7, 12] },
];
export const MAJOR_SEMIS = [0, 2, 4, 5, 7, 9, 11];

/** Riscontro a scala (questione 68): dal grado alla tonica per gradi congiunti; il 5 salta all'1. */
export function pathToTonic(d) {
  if (d === 1) return [0];
  if (d === 5) return [7, 0];
  if (d === 6 || d === 7) return MAJOR_SEMIS.slice(d - 1).concat(12);
  return MAJOR_SEMIS.slice(0, d).reverse();
}

/** Toniche dei blocchi (MIDI): do, sol, fa, re. Una tonalità per blocco. */
export const KEYS = [60, 55, 65, 62];
/** Gradi chiamati, in un ordine fisso: la prova è uguale ogni volta. */
export const DEGREES = [5, 3, 2, 6, 4, 7, 3, 5, 2, 4, 6, 7, 3, 2, 5, 4];
/** Un giro: nota (2 battiti), silenzio (4), ritorno alla tonica, respiro. In tutto 12 battiti. */
export const CYCLE = 12 * BEAT;

export const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

/**
 * Che cosa suona. Ogni blocco: cadenza, poi giri «nota, silenzio, ritorno alla tonica».
 * Una campanella a ogni minuto intero; alla fine tre note che salgono e una lunga.
 * Nessun suono attraversa il confine fra due blocchi.
 */
export function planTest(totalSec, blockSec) {
  const n = Math.max(1, Math.round(totalSec / blockSec));
  const blocks = [];
  let call = 0;
  for (let b = 0; b < n; b++) {
    const tonic = KEYS[b % KEYS.length];
    const events = [];
    const marks = [];
    CADENCE.forEach((c, i) => {
      const at = 0.3 + i * BEAT;
      events.push({ t: at, dur: BEAT * 0.95, hz: midiHz(tonic + c.bass), kind: 'tone', amp: 0.9 });
      for (const u of c.upper) events.push({ t: at, dur: BEAT * 0.95, hz: midiHz(tonic + u), kind: 'tone', amp: 0.7 });
    });
    marks.push({ t: 0.3, label: 'cadenza' });
    const last = b === n - 1;
    const end = blockSec - (last ? 6 : 1.5);
    let t = 0.3 + 5 * BEAT;
    while (t + CYCLE <= end) {
      const d = DEGREES[call % DEGREES.length];
      call++;
      const path = pathToTonic(d);
      events.push({ t, dur: 2 * BEAT, hz: midiHz(tonic + path[0]), kind: 'tone', amp: 1 });
      marks.push({ t, label: 'chiamata ' + d });
      path.forEach((semi, i) => {
        const fin = i === path.length - 1;
        events.push({ t: t + 6 * BEAT + i * 0.5, dur: fin ? 1.2 : 0.5, hz: midiHz(tonic + semi), kind: 'tone', amp: 0.9 });
      });
      t += CYCLE;
    }
    for (let m = 1; m * 60 < n * blockSec; m++) {
      const g = m * 60 - b * blockSec;
      if (g >= 0 && g <= blockSec - 1.5) {
        events.push({ t: g, dur: 1.2, hz: 1760, kind: 'bell', amp: 0.8 });
        marks.push({ t: g, label: 'minuto ' + m });
      }
    }
    if (last) {
      [0, 4, 7, 12].forEach((semi, i) => {
        events.push({ t: blockSec - 5 + i * 0.6, dur: i === 3 ? 2.2 : 0.9, hz: midiHz(tonic + semi), kind: 'tone', amp: 1 });
      });
      marks.push({ t: blockSec - 5, label: 'fine' });
    }
    blocks.push({ index: b, tonic, events, marks });
  }
  return { totalSec: n * blockSec, blockSec, blocks };
}

const PARTIALS = [[1, 1], [2, 0.5], [3, 0.25], [4, 0.12], [5, 0.06]];
const BELL = [[1, 1], [2.76, 0.45], [5.4, 0.2]];

/** Rende un blocco in campioni (da −0,8 a 0,8), con una coda di silenzio vero dopo la musica. */
export function renderBlock(block, blockSec, tailSec = 0) {
  const n = Math.round((blockSec + tailSec) * SR);
  const f = new Float32Array(n);
  const att = Math.round(0.008 * SR);
  const rel = Math.round(0.06 * SR);
  for (const e of block.events) {
    const i0 = Math.round(e.t * SR);
    const len = Math.min(Math.round(e.dur * SR), n - i0);
    if (len <= 0) continue;
    const bell = e.kind === 'bell';
    const dec = Math.exp(-1 / ((bell ? 0.35 : 0.9) * SR));
    for (const [mult, a] of bell ? BELL : PARTIALS) {
      const hz = e.hz * mult;
      if (hz > SR * 0.45) continue;
      const w = (2 * Math.PI * hz) / SR;
      const g = 0.16 * a * e.amp;
      let env = 1;
      for (let i = 0; i < len; i++) {
        let v = env;
        if (i < att) v *= i / att;
        if (i > len - rel) v *= (len - i) / rel;
        f[i0 + i] += g * v * Math.sin(w * i);
        env *= dec;
      }
    }
  }
  let peak = 0;
  for (let i = 0; i < n; i++) {
    const v = Math.abs(f[i]);
    if (v > peak) peak = v;
  }
  if (peak > 0) {
    const k = 0.8 / peak;
    for (let i = 0; i < n; i++) f[i] *= k;
  }
  return f;
}

/** File WAV a 16 bit, una voce, dai campioni. */
export function wavFromFloat(f, sr = SR) {
  const b = new ArrayBuffer(44 + f.length * 2);
  const v = new DataView(b);
  const s = (o, t) => {
    for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i));
  };
  s(0, 'RIFF');
  v.setUint32(4, 36 + f.length * 2, true);
  s(8, 'WAVE');
  s(12, 'fmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, sr, true);
  v.setUint32(28, sr * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  s(36, 'data');
  v.setUint32(40, f.length * 2, true);
  for (let i = 0; i < f.length; i++) v.setInt16(44 + i * 2, Math.round(Math.max(-1, Math.min(1, f[i])) * 32767), true);
  return new Uint8Array(b);
}
