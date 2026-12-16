/* Pianoforte dell'app, catena nuova · prototipo d'ascolto (Sandro, 15 dic. 2026, 20:02–20:10). Non è codice dell'app.
 * Solo Web Audio, nessuna libreria. Gira su un AudioContext vero o su un OfflineAudioContext (misure).
 *
 * Catena: campione (strato di dinamica, sfumato nel vicino) → inviluppo e smorzatore → posto nello stereo →
 *         bus del pianoforte → [corde libere col pedale] → [sala] → margine → protezione (lineare fino a −3 dB) → uscita.
 * Nessun compressore: il margine è nel guadagno; la protezione tocca solo ciò che supera −3 dB e lo dice.
 */
(function (global) {
  'use strict';
  const NAMES = ['C', 'Cs', 'D', 'Ds', 'E', 'F', 'Fs', 'G', 'Gs', 'A', 'As', 'B'];
  const noteName = (m) => NAMES[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
  const db2lin = (d) => Math.pow(10, d / 20);
  const lin2db = (x) => 20 * Math.log10(Math.max(1e-9, x));
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const interp = (x, xs, ys) => {
    if (x <= xs[0]) return ys[0];
    for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i - 1] + ((ys[i] - ys[i - 1]) * (x - xs[i - 1])) / (xs[i] - xs[i - 1]);
    return ys[ys.length - 1];
  };

  /** Forza (0–1) al centro di ogni strato del Salamander: v3 pp, v6 p, v9 mf, v12 f. */
  const CENTERS = { 3: 0.25, 6: 0.45, 9: 0.65, 12: 0.88 };
  /** Livello voluto a una data forza, in dB rispetto al mezzoforte (0,65): poco più largo dei livelli incisi. */
  const levelDb = (vel) => 26 * Math.log10(clamp(vel, 0.05, 1) / 0.65);
  /** Smorzatore: costante di tempo in secondi; dal fa6 in su il pianoforte non ha smorzatori. */
  const damperTau = (midi) => (midi >= 89 ? 0 : interp(midi, [21, 48, 72, 88], [0.16, 0.1, 0.06, 0.045]));
  /** Soglia della protezione: sotto, il segnale passa intatto. */
  const SAFE = 0.7;

  const DEFAULTS = {
    /** Cartella dei campioni e come si chiama il file di una nota in uno strato. */
    base: '', file: (name, layer) => `${name}v${layer}.mp3`,
    layers: [9], stereo: false, notes: null, layerLevelDb: null, corr: null,
    /** Forza al centro di ogni strato e strato di riferimento (mf) dei livelli: di serie quelli del Salamander (C, D);
     *  le altre raccolte (G, H, I, 15 dic. 22:28) portano i loro. `stringsBase`: dove sta la risposta delle corde libere. */
    centers: null, ref: 9, stringsBase: null,
    /** Rumori del tasto e del pedale: correzione (dB) per tenere fra rumore e nota il rapporto della prova C (G, H, I). */
    noiseDb: 0, pedalNoiseDb: 0,
    /** Guadagno del bus (dB): il margine. Si tara con le misure. */
    headroomDb: -6,
    /** Accordi: ogni nota più leggera (forza × n^−a) e più piano (guadagno × n^−b). */
    chordVel: 0.12, chordGain: 0.25,
    /** Sala: livello del riverbero rispetto al suono diretto (dB); −Infinity = spenta. */
    roomDb: -21, roomSec: 0.7,
    /** Larghezza dello stereo costruito per i campioni mono (0 = centro; 1 = da tutto a sinistra a tutto a destra). */
    width: 0.35,
    /** Corde libere col pedale: livello (dB rispetto al diretto). */
    stringsDb: -20,
    noises: true, noiseBase: '', safety: true, crossfade: true,
  };

  class PianoNuovo {
    constructor(ctx, options) {
      this.ctx = ctx;
      this.o = Object.assign({}, DEFAULTS, options);
      this.buf = new Map(); // «nota|strato» → { buffer, at (s dell'attacco nel file decodificato) }
      this.noise = new Map();
      this.voices = new Map(); // midi → voci che suonano
      this.held = new Set(); // note con il tasto su ma tenute dal pedale
      this.pedalDown = false;
      this.bytes = 0;
      this.ram = 0;
      this.onsetMs = [];
      this.overs = 0;
      const o = this.o;
      this.bus = ctx.createGain();
      this.dry = ctx.createGain();
      this.bus.connect(this.dry);
      this.master = ctx.createGain();
      this.master.gain.value = db2lin(o.headroomDb);
      this.dry.connect(this.master);
      // Sala: una risposta scritta qui (prime riflessioni e coda che si scurisce), nessun file di terzi.
      this.roomGain = ctx.createGain();
      this.roomGain.gain.value = Number.isFinite(o.roomDb) ? db2lin(o.roomDb) : 0;
      this.room = ctx.createConvolver();
      this.room.normalize = false;
      this.room.buffer = roomResponse(ctx, o.roomSec);
      this.bus.connect(this.room);
      this.room.connect(this.roomGain);
      this.roomGain.connect(this.master);
      // Corde libere: entrano solo con il pedale giù.
      this.stringsSend = ctx.createGain();
      this.stringsSend.gain.value = 0;
      this.strings = ctx.createConvolver();
      this.strings.normalize = false;
      this.stringsGain = ctx.createGain();
      this.stringsGain.gain.value = 0;
      this.bus.connect(this.stringsSend);
      this.stringsSend.connect(this.strings);
      this.strings.connect(this.stringsGain);
      this.stringsGain.connect(this.master);
      this.stringsGain.connect(this.room);
      // Protezione: lineare fino a SAFE, poi piega dolce verso 1. Il misuratore «pre» dice se è intervenuta.
      this.pre = this.master;
      this.out = ctx.createGain();
      if (o.safety) {
        const half = ctx.createGain();
        half.gain.value = 0.5; // la curva copre da −2 a +2
        const shaper = ctx.createWaveShaper();
        shaper.curve = safetyCurve();
        this.master.connect(half);
        half.connect(shaper);
        shaper.connect(this.out);
      } else this.master.connect(this.out);
      this.out.connect(ctx.destination);
    }

    key(center, layer) { return center + '|' + layer; }

    /** Scarica e decodifica gli strati chiesti (quelli già presenti non si riscaricano). `onProgress(0–1)`. */
    async load(layers, onProgress) {
      const o = this.o;
      const notes = o.notes;
      const jobs = [];
      for (const L of layers) for (const m of notes) if (!this.buf.has(this.key(m, L))) jobs.push({ m, L, url: o.base + o.file(noteName(m), L) });
      const extra = [];
      if (o.noises && !this.noise.size) {
        for (const m of notes) extra.push({ id: 'rel' + m, url: o.noiseBase + 'rel-' + noteName(m) + '.mp3' });
        extra.push({ id: 'pedalD', url: o.noiseBase + 'pedalD1.mp3' }, { id: 'pedalU', url: o.noiseBase + 'pedalU1.mp3' }, { id: 'corde', url: (o.stringsBase || o.noiseBase) + 'corde.mp3' });
      }
      let done = 0;
      const total = jobs.length + extra.length;
      const tick = () => onProgress && onProgress(++done / Math.max(1, total));
      const get = async (url) => {
        const r = await fetch(url);
        if (!r.ok) throw new Error('Non arriva ' + url);
        const ab = await r.arrayBuffer(); // solo così i suoni arrivano anche nel visore (registro tecnico, 9 dic.)
        this.bytes += ab.byteLength;
        const b = await decode(this.ctx, ab);
        this.ram += b.length * b.numberOfChannels * 4;
        return b;
      };
      // Sei alla volta: troppe decodifiche insieme fanno chiudere la pagina sull'iPhone (WebKit 227636).
      const queue = [...jobs.map((j) => async () => {
        const b = await get(j.url);
        const at = onsetOf(b);
        this.onsetMs.push(at * 1000);
        this.buf.set(this.key(j.m, j.L), { buffer: b, at });
        tick();
      }), ...extra.map((j) => async () => {
        const b = await get(j.url);
        this.noise.set(j.id, b);
        if (j.id === 'corde') { this.strings.buffer = b; this.stringsScale = 1 / Math.sqrt(energy(b)); }
        tick();
      })];
      const run = async () => { while (queue.length) await queue.shift()(); };
      await Promise.all(Array.from({ length: 6 }, run));
      this.loaded = [...new Set([...(this.loaded || []), ...layers])].sort((a, b) => a - b);
    }

    /** Strati e pesi per una forza: due strati vicini sfumati (somma coerente: pesi lineari), oppure uno solo. */
    mix(center, vel) {
      const o = this.o;
      const have = (this.loaded || []).filter((L) => this.buf.has(this.key(center, L)));
      if (!have.length) return [];
      const CENTER = o.centers || CENTERS;
      const lv = (L) => (o.layerLevelDb ? o.layerLevelDb[L] - o.layerLevelDb[o.ref] : 0);
      const target = levelDb(vel);
      const one = (L) => [{ L, gain: db2lin(target - lv(L)) }];
      if (have.length === 1) return one(have[0]);
      let lo = have[0], hi = have[have.length - 1];
      for (const L of have) { if (CENTER[L] <= vel) lo = L; }
      for (const L of [...have].reverse()) { if (CENTER[L] >= vel) hi = L; }
      if (vel <= CENTER[have[0]]) return one(have[0]);
      if (vel >= CENTER[hi] && hi === lo) return one(hi);
      if (lo === hi) return one(lo);
      const w = (vel - CENTER[lo]) / (CENTER[hi] - CENTER[lo]);
      const coherent = !o.corr || (o.corr[center + '|' + lo] >= 0.9 && o.corr[center + '|' + hi] >= 0.9);
      if (!o.crossfade || !coherent) return one(w < 0.5 ? lo : hi);
      return [{ L: lo, gain: (1 - w) * db2lin(target - lv(lo)) }, { L: hi, gain: w * db2lin(target - lv(hi)) }].filter((x) => x.gain > 1e-4);
    }

    /** Una nota. `chord`: quante note partono insieme (per il guadagno degli accordi). */
    noteOn(midi, vel, when, chord) {
      const ctx = this.ctx, o = this.o;
      const t = Math.max(when == null ? ctx.currentTime : when, ctx.currentTime);
      const n = Math.max(1, chord || 1);
      const v = clamp(vel * Math.pow(n, -o.chordVel), 0.05, 1);
      const g = Math.pow(n, -o.chordGain);
      const center = o.notes.reduce((a, b) => (Math.abs(b - midi) < Math.abs(a - midi) ? b : a));
      const parts = this.mix(center, v);
      if (!parts.length) return;
      const env = ctx.createGain();
      env.gain.value = g;
      let tail = env;
      if (!o.stereo && o.width > 0 && ctx.createStereoPanner) {
        const pan = ctx.createStereoPanner();
        pan.pan.value = clamp(((midi - 64) / 44) * o.width, -1, 1); // gravi a sinistra, come li sente chi suona
        env.connect(pan);
        tail = pan;
      }
      tail.connect(this.bus);
      const sources = [];
      for (const p of parts) {
        const s = this.buf.get(this.key(center, p.L));
        const src = ctx.createBufferSource();
        src.buffer = s.buffer;
        src.playbackRate.value = Math.pow(2, (midi - center) / 12);
        const pg = ctx.createGain();
        pg.gain.value = p.gain;
        src.connect(pg);
        pg.connect(env);
        src.start(t, Math.max(0, s.at - 0.002)); // parte dall'attacco vero: il ritardo dell'mp3 non conta
        sources.push(src);
      }
      const voice = { midi, env, sources, t, vel: v, off: false };
      sources[0].onended = () => { try { tail.disconnect(); } catch (e) { /* già staccata */ } this.forget(voice); };
      if (!this.voices.has(midi)) this.voices.set(midi, []);
      this.voices.get(midi).push(voice);
      this.held.delete(midi);
      return voice;
    }

    forget(voice) {
      const list = this.voices.get(voice.midi);
      if (!list) return;
      const i = list.indexOf(voice);
      if (i >= 0) list.splice(i, 1);
    }

    /** Il tasto torna su: lo smorzatore spegne la corda (se il pedale è su). */
    noteOff(midi, when) {
      const t = Math.max(when == null ? this.ctx.currentTime : when, this.ctx.currentTime);
      if (this.pedalDown && (this.pedalAt == null || this.pedalAt <= t) && (this.pedalUpAt == null || this.pedalUpAt > t)) { this.held.add(midi); return; }
      this.damp(midi, t, true);
    }

    damp(midi, t, withNoise) {
      const list = this.voices.get(midi);
      if (!list) return;
      const tau = damperTau(midi);
      for (const v of list) {
        if (v.off || v.t > t) continue;
        v.off = true;
        if (!tau) continue; // senza smorzatore la nota si spegne da sola
        v.env.gain.setTargetAtTime(0, t, tau);
        for (const s of v.sources) { try { s.stop(t + 8 * tau); } catch (e) { /* già ferma */ } }
        if (withNoise && this.o.noises && t - v.t > 0.08) this.playNoise('rel' + this.o.notes.reduce((a, b) => (Math.abs(b - midi) < Math.abs(a - midi) ? b : a)), t, -34 + 0.82 * 40 * Math.log10(v.vel) - 2 * Math.min(6, t - v.t));   // come nel file SFZ dell'autore: −37 dB, meno con la forza e con il tempo
      }
    }

    playNoise(id, t, dbv) {
      const b = this.noise.get(id);
      if (!b) return;
      const src = this.ctx.createBufferSource();
      src.buffer = b;
      const g = this.ctx.createGain();
      g.gain.value = db2lin(dbv + ((id.startsWith('pedal') ? this.o.pedalNoiseDb : this.o.noiseDb) || 0));
      src.connect(g);
      g.connect(this.bus);
      src.start(t);
    }

    /** Pedale di risonanza: giù tiene le note e apre le corde libere; su le smorza tutte. */
    pedal(down, when) {
      const t = Math.max(when == null ? this.ctx.currentTime : when, this.ctx.currentTime);
      const o = this.o;
      const live = t <= this.ctx.currentTime + 0.01;
      const apply = () => {
        this.pedalDown = down;
        if (!down) { for (const m of this.held) this.damp(m, Math.max(t, this.ctx.currentTime), false); this.held.clear(); }
      };
      if (down) { this.pedalAt = t; this.pedalUpAt = null; } else this.pedalUpAt = t;
      if (live || !global.setTimeout || this.ctx.constructor.name === 'OfflineAudioContext') apply();
      else global.setTimeout(apply, (t - this.ctx.currentTime) * 1000);
      if (this.strings.buffer) {
        this.stringsGain.gain.value = db2lin(o.stringsDb) * (this.stringsScale || 1);
        this.stringsSend.gain.setTargetAtTime(down ? 1 : 0, t, down ? 0.03 : 0.08);
      }
      if (o.noises) this.playNoise(down ? 'pedalD' : 'pedalU', t, -22);
    }

    /** Un accordo: tutte le note insieme, con il guadagno degli accordi. */
    chord(midis, vel, when, dur) {
      const t = when == null ? this.ctx.currentTime : when;
      for (const m of midis) { this.noteOn(m, vel, t, midis.length); if (dur != null) this.scheduleOff(m, t + dur); }
    }

    note(midi, vel, when, dur) { this.chord([midi], vel, when, dur); }

    /** Una nota di un'esecuzione scritta nota per nota: forza e durata sue; `n` = quante note partono con lei. */
    one(midi, vel, when, dur, n) { this.noteOn(midi, vel, when, n); this.scheduleOff(midi, when + dur); }

    /** Rilascio programmato: l'inviluppo si scrive subito (serve alle misure e alle note lanciate in anticipo). */
    scheduleOff(midi, t) {
      const list = this.voices.get(midi);
      if (!list) return;
      const held = this.pedalAt != null && this.pedalAt <= t && (this.pedalUpAt == null || this.pedalUpAt > t);
      const at = held ? (this.pedalUpAt == null ? null : this.pedalUpAt) : t;
      if (at == null) { this.held.add(midi); return; }
      this.damp(midi, at, !held);
    }

    stopAll() {
      const t = this.ctx.currentTime;
      for (const list of this.voices.values()) for (const v of list) { v.env.gain.cancelScheduledValues(t); v.env.gain.setTargetAtTime(0, t, 0.03); for (const s of v.sources) { try { s.stop(t + 0.3); } catch (e) { /* */ } } }
      this.held.clear();
      this.pedalDown = false; this.pedalAt = null; this.pedalUpAt = null;
      this.stringsSend.gain.setTargetAtTime(0, t, 0.05);
    }

    setRoom(dbv) { this.o.roomDb = dbv; this.roomGain.gain.setTargetAtTime(Number.isFinite(dbv) ? db2lin(dbv) : 0, this.ctx.currentTime, 0.02); }
  }

  /** Decodifica con promessa o con richiamo (Safari vecchi). */
  function decode(ctx, ab) {
    return new Promise((res, rej) => { const p = ctx.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); });
  }
  /** Attacco nel file decodificato (s): il primo campione oltre il 2 % del picco dei primi 200 ms. */
  function onsetOf(b) {
    const x = b.getChannelData(0), n = Math.min(x.length, Math.floor(0.2 * b.sampleRate));
    let pk = 0;
    for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(x[i]));
    const thr = 0.02 * pk;
    for (let i = 0; i < n; i++) if (Math.abs(x[i]) > thr) return i / b.sampleRate;
    return 0;
  }
  function energy(b) {
    let e = 0;
    for (let c = 0; c < b.numberOfChannels; c++) { const x = b.getChannelData(c); for (let i = 0; i < x.length; i++) e += x[i] * x[i]; }
    return e / b.numberOfChannels;
  }
  /** Numeri a caso ripetibili: la sala è la stessa a ogni apertura. */
  function rng(seed) { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }
  /** Sala piccola: sei prime riflessioni (5–38 ms) e una coda che perde gli acuti prima dei gravi. Energia totale 1. */
  function roomResponse(ctx, sec) {
    const sr = ctx.sampleRate, n = Math.floor((sec + 0.05) * sr);
    const b = ctx.createBuffer(2, n, sr);
    const r = rng(11);
    const early = [[0.0052, 0.5, 0], [0.0091, 0.42, 1], [0.0143, 0.36, 0], [0.0197, 0.3, 1], [0.0271, 0.24, 1], [0.0379, 0.2, 0]];
    let e = 0;
    for (let c = 0; c < 2; c++) {
      const x = b.getChannelData(c);
      let lp = 0;
      const start = Math.floor(0.012 * sr);
      for (let i = start; i < n; i++) {
        const t = (i - start) / sr;
        const a = 0.25 + 0.7 * Math.min(1, t / sec); // il filtro si chiude col tempo
        lp += (1 - a) * ((r() * 2 - 1) - lp);
        x[i] = lp * Math.exp((-6.9 * t) / sec) * Math.min(1, t / 0.02) * 0.6;
      }
      for (const [t, g, side] of early) x[Math.floor(t * sr)] += g * (side === c ? 1 : 0.45);
      for (let i = 0; i < n; i++) e += x[i] * x[i];
    }
    const k = 1 / Math.sqrt(e / 2);
    for (let c = 0; c < 2; c++) { const x = b.getChannelData(c); for (let i = 0; i < n; i++) x[i] *= k; }
    return b;
  }
  /** Protezione: y = x fino a SAFE, poi una piega dolce che non supera 1. Ingresso della curva: da −2 a +2. */
  function safe(x) {
    const a = Math.abs(x);
    if (a <= SAFE) return x;
    return Math.sign(x) * (SAFE + (1 - SAFE) * Math.tanh((a - SAFE) / (1 - SAFE)));
  }
  function safetyCurve() {
    const n = 8001, c = new Float32Array(n);
    for (let i = 0; i < n; i++) c[i] = safe(((i / (n - 1)) * 2 - 1) * 2);
    return c;
  }

  global.PianoNuovo = PianoNuovo;
  global.PianoNuovoUtil = { noteName, db2lin, lin2db, levelDb, damperTau, safe, SAFE, CENTER: CENTERS };
})(typeof window !== 'undefined' ? window : globalThis);
