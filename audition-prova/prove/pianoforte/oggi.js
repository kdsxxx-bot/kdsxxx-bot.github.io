/* Il pianoforte di oggi, come nell'app (src/audio.ts, src/platform/instruments.ts al 15 dic. 2026):
 * stessa libreria (Tone.js 15.1.22), stessi file (piano/salamander-intero/), stessi valori:
 * Sampler con rilascio di 1 s e volume −13 dB → Gain 1 → uscita con Limiter a −1 dB.
 * La forza cambia solo il volume (Tone moltiplica il campione per la velocity).
 * Prototipo d'ascolto: non è codice dell'app e non la tocca. */
(function (global) {
  'use strict';
  const TONE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const toneName = (m) => TONE_NAMES[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
  /** Come minorThirds(1, 6, true) in src/platform/instruments.ts. */
  function urls() {
    const out = {};
    for (let o = 1; o <= 6; o++) Object.assign(out, { ['C' + o]: `C${o}.mp3`, ['D#' + o]: `Ds${o}.mp3`, ['F#' + o]: `Fs${o}.mp3`, ['A' + o]: `A${o}.mp3` });
    out.C7 = 'C7.mp3';
    return out;
  }
  const VOLUME_DB = -13, LIMITER_DB = -1, RELEASE = 1;

  /** Costruisce la catena dell'app nel contesto corrente di Tone. `limiter: false` serve solo alle misure. */
  function build(Tone, baseUrl, opts) {
    const withLimiter = !opts || opts.limiter !== false;
    let limiter = null;
    if (withLimiter) {
      limiter = new Tone.Limiter(LIMITER_DB);
      Tone.getDestination().chain(limiter);
    }
    const pianoGain = new Tone.Gain(1).toDestination();
    let sampler;
    const ready = new Promise((resolve, reject) => {
      sampler = new Tone.Sampler({ urls: urls(), baseUrl, release: RELEASE, volume: VOLUME_DB, onload: () => resolve(), onerror: reject }).connect(pianoGain);
    });
    return { limiter, pianoGain, sampler, ready };
  }

  class PianoOggi {
    constructor(baseUrl) { this.baseUrl = baseUrl; this.loaded = false; }
    async load(onProgress) {
      const Tone = global.Tone;
      await Tone.start();
      // Avanzamento: Tone non lo dà; si contano i file che arrivano guardando i buffer del campionatore.
      const chain = build(Tone, this.baseUrl);
      Object.assign(this, chain);
      const timer = setInterval(() => {
        try {
          let n = 0;
          this.sampler._buffers._buffers.forEach((b) => { if (b.loaded) n++; });
          onProgress && onProgress(n / 25);
        } catch (e) { /* niente avanzamento */ }
      }, 100);
      await chain.ready;
      clearInterval(timer);
      const raw = Tone.getContext();
      this.pre = raw.createAnalyser();
      this.post = raw.createAnalyser();
      this.pre.fftSize = this.post.fftSize = 2048;
      Tone.connect(Tone.getDestination().input, this.pre);
      Tone.connect(this.limiter, this.post);
      this.loaded = true;
    }
    now() { return global.Tone.now(); }
    chord(midis, vel, when, dur) {
      const names = midis.map(toneName);
      if (dur == null) this.sampler.triggerAttack(names, when, vel);
      else this.sampler.triggerAttackRelease(names, dur, when, vel);
    }
    /** Una nota di un'esecuzione scritta: la forza del motore nuovo (0,65 = mf) portata sulla scala di oggi (0,7 = mf). */
    one(midi, vel, when, dur) { this.sampler.triggerAttackRelease(toneName(midi), dur, when, Math.min(1, (vel / 0.65) * 0.7)); }
    noteOn(midi, vel) { this.sampler.triggerAttack(toneName(midi), global.Tone.now(), vel); }
    noteOff(midi) { this.sampler.triggerRelease(toneName(midi), global.Tone.now()); }
    pedal() { /* il pianoforte di oggi non ha pedale */ }
    stopAll() { this.sampler.releaseAll(global.Tone.now()); }
    reduction() { return this.limiter ? this.limiter.reduction : 0; }
    /** Ritardo dell'attacco nei file decodificati (ms): quanto silenzio c'è prima del suono. */
    onsetMs() {
      const out = [];
      try {
        this.sampler._buffers._buffers.forEach((b) => {
          const x = b.getChannelData(0), n = Math.min(x.length, Math.floor(0.2 * b.sampleRate));
          let pk = 0;
          for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(x[i]));
          for (let i = 0; i < n; i++) if (Math.abs(x[i]) > 0.02 * pk) { out.push((i / b.sampleRate) * 1000); break; }
        });
      } catch (e) { /* niente misura */ }
      return out;
    }
  }
  global.PianoOggi = PianoOggi;
  global.PianoOggiUtil = { build, toneName, urls };
})(window);
