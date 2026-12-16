/* Pagina d'ascolto «Il pianoforte dell'app» (Sandro, 15 dic. 2026). Esempi, comandi e misure. Non è codice dell'app. */
(function () {
  'use strict';
  const U = window.PianoNuovoUtil;
  const $ = (s) => document.querySelector(s);
  const NOTES = [];
  for (let m = 24; m <= 96; m += 3) NOTES.push(m);
  const HERE = 'pianoforte/';

  // ---------- I pianoforti a confronto ----------
  const PIANOS = {
    A: { id: 'A', name: 'Oggi', what: 'Il pianoforte dell’app com’è ora: uno strato, limitatore.', kind: 'oggi', base: '../piano/salamander-intero/' },
    B: { id: 'B', name: 'Oggi, catena nuova', what: 'Gli stessi campioni di oggi; cambia solo la catena.', kind: 'nuovo',
      cfg: { base: '../piano/salamander-intero/', file: (n) => n + '.mp3', layers: [9], notes: NOTES, noises: false, headroomDb: -6 }, stages: [[9]] },
    C: { id: 'C', name: 'Quattro strati', what: 'pp, p, mf, f sfumati; smorzatori, pedale, sala. Campioni mono, stereo costruito.', kind: 'nuovo',
      cfg: { base: HERE + 'strati-mono/', layers: [3, 6, 9, 12], notes: NOTES, noises: true, noiseBase: HERE + 'rumori/', headroomDb: -6 }, stages: [[9], [6, 3, 12]] },
    D: { id: 'D', name: 'Quattro strati, stereo vero', what: 'Come C, con i due microfoni dell’incisione.', kind: 'nuovo',
      cfg: { base: HERE + 'strati-stereo/', layers: [3, 6, 9, 12], notes: NOTES, stereo: true, noises: true, noiseBase: HERE + 'rumori/', headroomDb: -6 }, stages: [[9], [6, 3, 12]] },
    // Pianoteq registrato (decisione di Sandro, 15 dic. 2026, 22:24, sotto la sua responsabilità): i file arrivano dal passo
    // «campioni» del motore di notte (public/piano/pianoteq-hb/); prima di allora il pulsante dice che non ci sono.
    // Solo tastiera sullo schermo: mai con una tastiera fisica (22:28).
    E: { id: 'E', name: 'Pianoteq registrato', what: 'HB Steinway D Prelude, quattro strati da pp a f, mono, ogni terza minore come C.', kind: 'nuovo',
      cfg: { base: '../piano/pianoteq-hb/mono/', layers: [3, 6, 9, 12], notes: NOTES, noises: true, noiseBase: '../piano/pianoteq-hb/rumori/', headroomDb: -6 }, stages: [[9], [6, 3, 12]] },
    F: { id: 'F', name: 'Pianoteq registrato, stereo', what: 'Come E, stereo di Pianoteq.', kind: 'nuovo',
      cfg: { base: '../piano/pianoteq-hb/stereo/', layers: [3, 6, 9, 12], notes: NOTES, stereo: true, noises: true, noiseBase: '../piano/pianoteq-hb/rumori/', headroomDb: -6 }, stages: [[9], [6, 3, 12]] },
    // Altri pianoforti liberi (Sandro, 15 dic., 22:28: «un pianoforte con migliori livelli del Salamander»;
    // scripts/repertorio/pianoforte_liberi.py). Stessa catena di C e D, stereo vero, livelli pareggiati sulla cadenza mf
    // di oggi. Rumori: quelli della raccolta; I non li ha e usa quelli del Salamander. Corde libere col pedale: la stessa
    // risposta scritta da noi per tutti. noiseDb e pedalNoiseDb tengono il rapporto fra rumore e nota della prova C
    // (livello dello strato mf e picco dei rumori, misurati sui file della pagina rispetto a C). Si possono suonare anche con una tastiera MIDI: le licenze lo permettono.
    G: { id: 'G', name: 'Accurate-Salamander', what: 'Lo stesso Yamaha C5 del Salamander, rimasterizzato (versione 6.3, 9 dic. 2026): accordatura, rumore e livelli fra gli strati corretti. Quattro dei sedici strati, stereo vero. CC BY.', kind: 'nuovo', manifest: 'strati-G.json',
      cfg: { base: HERE + 'strati-G/', layers: [3, 6, 9, 12], notes: NOTES, stereo: true, noises: true, noiseBase: HERE + 'rumori-G/', stringsBase: HERE + 'rumori/', noiseDb: 11.0, pedalNoiseDb: -8.0, headroomDb: -6 }, stages: [[9], [6, 3, 12]] },
    H: { id: 'H', name: 'Steinway D (bitKlavier)', what: 'Steinway D nuovo, Princeton 2021, coppia ORTF sopra il coperchio aperto. Quattro dei sedici strati, stereo vero. CC BY 4.0.', kind: 'nuovo', manifest: 'strati-H.json',
      cfg: { base: HERE + 'strati-H/', layers: [3, 6, 9, 12], notes: NOTES, stereo: true, noises: true, noiseBase: HERE + 'rumori-H/', stringsBase: HERE + 'rumori/', noiseDb: 16.5, pedalNoiseDb: 10.9, headroomDb: -6 }, stages: [[9], [6, 3, 12]] },
    I: { id: 'I', name: 'Yamaha C3 (Headroom)', what: 'Yamaha C3, microfoni vicini. Tutti e cinque gli strati dell’autore, stereo vero. Rumori del tasto e del pedale presi dal Salamander. CC BY 4.0.', kind: 'nuovo', manifest: 'strati-I.json',
      cfg: { base: HERE + 'strati-I/', layers: [1, 2, 3, 4, 5], ref: 2, centers: { 1: 0.24, 2: 0.59, 3: 0.77, 4: 0.89, 5: 0.97 }, notes: NOTES, stereo: true, noises: true, noiseBase: HERE + 'rumori/', noiseDb: -5.8, pedalNoiseDb: -5.8, headroomDb: -6 }, stages: [[2, 3], [1, 4, 5]] },
  };
  const VEL = { nuovo: { pp: 0.25, mf: 0.65, f: 0.88 }, oggi: { pp: 0.25, mf: 0.7, f: 1 } };

  // ---------- Gli esempi: gli stessi per ogni pianoforte ----------
  const CAD = [[48, 64, 67, 72], [53, 65, 69, 72], [43, 62, 67, 71], [48, 64, 67, 72]]; // I–IV–V–I dell'app, in do
  const SCALE = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83, 84];
  const DEMOS = [
    { id: 'cadenza', label: 'Cadenza I–IV–V–I', ev: () => CAD.map((c, i) => ({ t: i * 0.6, notes: c, dur: i === 3 ? 0.9 : 0.57 })), len: 4.6 },
    { id: 'bicordo', label: 'Bicordo', ev: () => [{ t: 0, notes: [64, 72], dur: 1.6 }], len: 3 },
    { id: 'triade', label: 'Triade', ev: () => [{ t: 0, notes: [60, 64, 67], dur: 1.6 }], len: 3 },
    { id: 'cinque', label: '5 note, larga', ev: () => [{ t: 0, notes: [36, 43, 52, 59, 62], dur: 2.2 }], len: 3.8 },
    { id: 'sette', label: '7 note, larga', ev: () => [{ t: 0, notes: [36, 43, 52, 59, 62, 66, 69], dur: 2.2 }], len: 3.8 },
    { id: 'scala', label: 'Scala veloce', ev: () => SCALE.map((m, i) => ({ t: i * 0.09, notes: [m], dur: i === SCALE.length - 1 ? 0.7 : 0.085 })), len: 3 },
    { id: 'pedale', label: 'Nota tenuta, pedale', ev: (kind) => (kind === 'oggi' ? [{ t: 0.05, notes: [48], dur: 4.45 }] : [{ pedal: true, t: 0 }, { t: 0.05, notes: [48], dur: 0.8 }, { pedal: false, t: 4.5 }]), len: 6.5 },
  ];
  // Decifrare i suoni insieme (Sandro, 15 dic., 21:06: «si distinguono meglio, ma sono difficili da decifrare. Non so se
  // dipende dal suono, dall'esercizio o dal mio orecchio»; 21:28, decisione provvisoria: niente 7 note, si resta su 4 voci,
  // 5 al massimo, e si risponde in ordine dal basso). Lo stesso accordo, una causa per volta.
  const FOUR = [48, 55, 64, 71], FIVE = [48, 55, 64, 71, 74], SEVEN = [36, 43, 52, 59, 62, 66, 69];
  const GAPS = [0.22, 0.11, 0.055, 0.025, 0];              // arpeggio dal basso che si stringe fino al blocco
  const tighten = (ch) => GAPS.flatMap((g, k) => ch.map((m, i) => ({ t: k * 3.2 + i * g, one: m, n: ch.length, dur: 2.4 - i * g })));
  const lead = (ch) => [{ t: 0, one: ch[ch.length - 1], n: ch.length, dur: 2.43 }, ...ch.slice(0, -1).map((m) => ({ t: 0.03, one: m, n: ch.length, dur: 2.4 }))];
  const DEMOS2 = [
    { id: 'd-4', label: '4 note, blocco', ev: () => [{ t: 0, notes: FOUR, dur: 2.4 }], len: 4 },
    { id: 'd-5', label: '5 note, blocco', ev: () => [{ t: 0, notes: FIVE, dur: 2.4 }], len: 4 },
    { id: 'd-stringe4', label: 'Arpeggio che si stringe · 4', ev: () => tighten(FOUR), len: 17 },
    { id: 'd-stringe5', label: 'Arpeggio che si stringe · 5', ev: () => tighten(FIVE), len: 17 },
    { id: 'd-acuta4', label: 'Acuta 30 ms prima · 4', ev: () => lead(FOUR), len: 4 },
    { id: 'd-acuta5', label: 'Acuta 30 ms prima · 5', ev: () => lead(FIVE), len: 4 },
    { id: 'd-una', label: 'Dal basso una per volta, poi blocco · 4', ev: () => [...FOUR.map((m, i) => ({ t: i * 0.7, one: m, n: 4, dur: 0.62 })), { t: 3.4, notes: FOUR, dur: 2.4 }], len: 7.5 },
    { id: 'd-45', label: '4 note, poi 5', ev: () => [{ t: 0, notes: FOUR, dur: 2.4 }, { t: 3.2, notes: FIVE, dur: 2.4 }], len: 7.5 },
    { id: 'd-47', label: '4 note, poi 7 (solo per il suono)', ev: () => [{ t: 0, notes: FOUR, dur: 2.4 }, { t: 3.2, notes: SEVEN, dur: 2.4 }], len: 7.5 },
  ];
  let CHORALE = null;
  fetch(HERE + 'corale/nun-komm.json').then((r) => r.json()).then((c) => { CHORALE = c; }).catch(() => {});
  const DEMOS3 = [{ id: 'corale', label: 'Corale di Bach', own: true, ev: () => (CHORALE ? CHORALE.note.map((x) => ({ t: x.t, one: x.m, vel: x.v, n: x.n, dur: x.d })) : []), len: 36 }];
  const ALL = [...DEMOS, ...DEMOS2, ...DEMOS3];
  window.PIANOFORTE = { PIANOS, DEMOS, DEMOS2, VEL };

  /** Programma un esempio su un pianoforte (vero o di misura) a partire da t0. */
  function schedule(piano, kind, demo, dyn, t0) {
    const vel = VEL[kind][dyn];
    for (const e of demo.ev(kind)) {
      if ('pedal' in e) piano.pedal(e.pedal, t0 + e.t);
      else if ('one' in e) piano.one(e.one, e.vel == null ? (kind === 'oggi' ? 0.65 * vel / 0.7 : vel) : e.vel, t0 + e.t, e.dur, e.n || 1);
      else piano.chord(e.notes, vel, t0 + e.t, e.dur);
    }
  }

  // ---------- Misure fuori tempo reale (le stesse catene, rese in un OfflineAudioContext) ----------
  const SR = 48000;
  function stats(L, R) {
    let pk = 0, e = 0, over = 0;
    for (let i = 0; i < L.length; i++) { const a = Math.max(Math.abs(L[i]), Math.abs(R[i])); if (a > pk) pk = a; if (a > 1) over++; e += (L[i] * L[i] + R[i] * R[i]) / 2; }
    // Quota di energia sopra 2,5 kHz (passa-alto ripido, 36 dB per ottava): dice quanto è brillante il suono.
    const w = (2 * Math.PI * 2500) / SR, al = Math.sin(w) / (2 * 0.707), c = Math.cos(w), a0 = 1 + al;
    const b0 = (1 + c) / 2 / a0, b1 = -(1 + c) / a0, b2 = b0, a1 = (-2 * c) / a0, a2 = (1 - al) / a0;
    let h = new Float32Array(L.length), em = 0, eh = 0;
    for (let i = 0; i < L.length; i++) { h[i] = (L[i] + R[i]) / 2; em += h[i] * h[i]; }
    for (let pass = 0; pass < 3; pass++) {
      let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
      for (let i = 0; i < h.length; i++) { const x = h[i]; const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; h[i] = y; }
    }
    for (let i = 0; i < h.length; i++) eh += h[i] * h[i];
    return { picco: U.lin2db(pk), rms: U.lin2db(Math.sqrt(e / L.length)), oltre: over, acuti: 10 * Math.log10(Math.max(1e-12, eh / Math.max(1e-12, em))) };
  }
  /** Riduzione del guadagno fra due rese (prima e dopo il limitatore), a finestre di 50 ms: minimo e massimo in dB. */
  function gainChange(pre, post) {
    const n = Math.floor(0.05 * SR);
    let lo = 0, hi = 0;
    for (let i = 0; i + n <= pre.length; i += n) {
      let a = 0, b = 0;
      for (let k = i; k < i + n; k++) { a += pre[k] * pre[k]; b += post[k] * post[k]; }
      if (a / n < 1e-4) continue; // sotto −40 dB non si misura
      const d = 10 * Math.log10(b / a);
      lo = Math.min(lo, d); hi = Math.max(hi, d);
    }
    return { giu: lo, su: hi };
  }
  /** Quanto suono resta dopo il rilascio del tasto (dB rispetto ai 100 ms prima del rilascio), a 0,15 · 0,3 · 0,6 s. */
  function tail(L, off) {
    const e = (a, b) => { let s = 0; for (let i = Math.floor(a * SR); i < Math.floor(b * SR); i++) s += L[i] * L[i]; return s / ((b - a) * SR); };
    const ref = e(off - 0.1, off);
    return [0.15, 0.3, 0.6].map((d) => 10 * Math.log10(Math.max(1e-12, e(off + d - 0.025, off + d + 0.025) / ref)));
  }
  /** Prova del limitatore dell'app da solo: una sinusoide a 220 Hz che entra a `db` dBFS; restituisce il picco in uscita. */
  window.provaLimitatore = async (db) => {
    const buf = await Tone.Offline(() => {
      const lim = new Tone.Limiter(-1);
      Tone.getDestination().chain(lim);
      new Tone.Oscillator(220, 'sine').set({ volume: db }).toDestination().start(0);
    }, 1, 1, SR);
    const x = buf.getChannelData(0);
    let pk = 0;
    for (let i = Math.floor(0.5 * SR); i < x.length; i++) pk = Math.max(pk, Math.abs(x[i]));
    return U.lin2db(pk);
  };
  const CASES = [['cadenza', 'pp'], ['cadenza', 'mf'], ['cadenza', 'f'], ['bicordo', 'mf'], ['triade', 'mf'], ['d-4', 'mf'], ['d-5', 'mf'], ['d-5', 'f'], ['cinque', 'mf'], ['sette', 'mf'], ['sette', 'f'], ['scala', 'mf'], ['pedale', 'mf']];

  async function measureNuovo(id, over) {
    const P = PIANOS[id], out = {};
    let bytes = 0, ram = 0, corr = null, lv = null;
    for (const [d, dyn] of CASES) {
      const demo = ALL.find((x) => x.id === d);
      const ctx = new OfflineAudioContext(2, Math.ceil(demo.len * SR), SR);
      const piano = new PianoNuovo(ctx, Object.assign({}, P.cfg, MANIFEST_CFG(P), { safety: false }, over || {}));
      await piano.load(P.cfg.layers);
      bytes = piano.bytes; ram = piano.ram;
      schedule(piano, 'nuovo', demo, dyn, 0.02);
      const b = await ctx.startRendering();
      const L = b.getChannelData(0), R = b.getChannelData(1);
      const pre = stats(L, R);
      const L2 = L.map(U.safe), R2 = R.map(U.safe);
      const post = stats(L2, R2);
      out[d + '-' + dyn] = { prima: pre, dopo: post, interviene: pre.picco > U.lin2db(U.SAFE), guadagno: gainChange(L, L2) };
      if (d === 'triade') out[d + '-' + dyn].coda = tail(L, 0.02 + 1.6);
    }
    return { id, casi: out, byte: bytes, ram };
  }
  async function measureOggi() {
    const out = {};
    const render = async (demo, dyn, limiter) => {
      const buf = await Tone.Offline(async () => {
        const c = PianoOggiUtil.build(Tone, PIANOS.A.base, { limiter });
        await c.ready;
        schedule({ chord: (m, v, t, dur) => c.sampler.triggerAttackRelease(m.map(PianoOggiUtil.toneName), dur, t, v), pedal() {} }, 'oggi', demo, dyn, 0.02);
      }, demo.len, 2, SR);
      return [buf.getChannelData(0), buf.getChannelData(1)];
    };
    for (const [d, dyn] of CASES) {
      const demo = ALL.find((x) => x.id === d);
      const [L, R] = await render(demo, dyn, false);
      const [L2, R2] = await render(demo, dyn, true);
      out[d + '-' + dyn] = { prima: stats(L, R), dopo: stats(L2, R2), guadagno: gainChange(L, L2) };
      if (d === 'triade') out[d + '-' + dyn].coda = tail(L, 0.02 + 1.6);
    }
    return { id: 'A', casi: out };
  }
  window.misura = (id, over) => (id === 'A' ? measureOggi() : measureNuovo(id, over));

  // ---------- Manifesto degli strati (livelli e coerenza misurati dallo script) ----------
  let MANIFEST0 = null;
  const MANIFESTS = {}; // manifesti propri delle raccolte G, H, I
  function MANIFEST_CFG(P) {
    const MANIFEST = P.manifest ? MANIFESTS[P.id] : MANIFEST0;
    if (!MANIFEST || P.cfg.layers.length < 2) return {};
    const corr = {};
    for (const k in MANIFEST.campioni) { const c = MANIFEST.campioni[k]; corr[c.midi + '|' + c.strato] = c.correlazione_con_mf; }
    const lv = {};
    for (const k in MANIFEST.livello_strato_db) lv[k] = MANIFEST.livello_strato_db[k];
    return { layerLevelDb: lv, corr };
  }
  window.pronto = Promise.all([
    fetch(HERE + 'strati.json').then((r) => r.json()).then((m) => { MANIFEST0 = m; }).catch(() => {}),
    ...Object.values(PIANOS).filter((P) => P.manifest).map((P) => fetch(HERE + P.manifest).then((r) => r.json()).then((m) => { MANIFESTS[P.id] = m; }).catch(() => {})),
  ]);
  if (!document.getElementById('pianos')) return; // solo misure

  // ---------- Pagina ----------
  let MIS = null;
  fetch(HERE + 'misure.json').then((r) => r.json()).then((m) => { MIS = m; paintCard(); }).catch(() => {});
  const state = { piano: null, dyn: 'mf', last: null, room: -21, chords: true, xfade: true, width: 0.35 };
  const live = {}; // id → { engine, ctx }
  let ctx = null;
  const fmt = (x, d = 1) => (Number.isFinite(x) ? x.toFixed(d).replace('.', ',').replace('-', '−') : '—');
  const mb = (b) => fmt(b / 1048576, 1) + ' MB';

  function session() {
    // Come nell'app: sessione «playback», così l'interruttore silenzioso non zittisce la pagina (iOS 17+).
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* niente */ }
  }
  function context() {
    if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; ctx = new AC({ latencyHint: 'interactive' }); }
    if (ctx.state !== 'running') ctx.resume();
    return ctx;
  }
  function options(P) {
    return Object.assign({}, P.cfg, MANIFEST_CFG(P), { headroomDb: (MIS && MIS.margine && MIS.margine[P.id]) ?? P.cfg.headroomDb, roomDb: state.room, crossfade: state.xfade, width: state.width,
      chordVel: state.chords ? 0.12 : 0, chordGain: state.chords ? 0.25 : 0 });
  }

  /** Regola delle attese: l'avanzamento sta nel pulsante appena toccato. */
  function bar(btn, f, text) {
    btn.style.setProperty('--f', Math.round(f * 100) + '%');
    btn.classList.toggle('loading', f < 1);
    btn.querySelector('small').textContent = text;
  }
  async function choose(id) {
    session();
    const P = PIANOS[id], btn = document.querySelector(`[data-piano="${id}"]`);
    stopAll();
    state.piano = id;
    document.querySelectorAll('[data-piano]').forEach((b) => b.classList.toggle('on', b === btn));
    paintCard();
    if (!live[id]) {
      const t0 = performance.now();
      const slot = (live[id] = { ready: false });
      try {
        if (P.kind === 'oggi') {
          if (!window.__toneCtx) { window.__toneCtx = new Tone.Context({ latencyHint: 'interactive' }); Tone.setContext(window.__toneCtx); }
          const e = new PianoOggi(P.base);
          bar(btn, 0, '0 %');
          await e.load((f) => bar(btn, Math.min(0.99, f), Math.round(f * 100) + ' %'));
          slot.engine = e;
        } else {
          const e = new PianoNuovo(context(), options(P));
          e.preAn = ctx.createAnalyser(); e.preAn.fftSize = 2048; e.pre.connect(e.preAn);
          slot.engine = e;
          const all = P.stages.reduce((n, s) => n + s.length, 0);
          let done = 0;
          for (const stage of P.stages) {
            const base = done / all, part = stage.length / all;
            bar(btn, Math.max(0.01, base), slot.ready ? 'pronto · altri strati ' + Math.round(base * 100) + ' %' : Math.round(base * 100) + ' %');
            await e.load(stage, (f) => bar(btn, Math.min(0.99, base + f * part), (slot.ready ? 'pronto · altri strati ' : '') + Math.round((base + f * part) * 100) + ' %'));
            done += stage.length;
            if (!slot.ready) { slot.ready = true; slot.firstMs = performance.now() - t0; if (state.piano === id && state.last) play(state.last); }
          }
        }
        slot.ready = true;
        slot.ms = performance.now() - t0;
        bar(btn, 1, P.name);
      } catch (err) {
        delete live[id];
        bar(btn, 1, 'Non è arrivato: tocca di nuovo');
        return;
      }
      paintCard();
      if (P.kind === 'oggi' && state.piano === id && state.last) play(state.last);
      return;
    }
    if (live[id].ready && state.last) play(state.last);
  }

  function stopAll() {
    for (const id in live) { try { live[id].engine && live[id].engine.stopAll(); } catch (e) { /* */ } }
  }
  const meter = { pre: 0, post: 0, red: 0, on: false };
  function play(demoId) {
    state.last = demoId;
    const id = state.piano, slot = live[id];
    document.querySelectorAll('[data-demo]').forEach((b) => b.classList.toggle('on', b.dataset.demo === demoId));
    if (!slot || !slot.ready) return;
    stopAll();
    const P = PIANOS[id], e = slot.engine, demo = ALL.find((d) => d.id === demoId);
    meter.pre = meter.post = 0; meter.red = 0; meter.on = true;
    if (P.kind === 'oggi') { if (window.__toneCtx.state !== 'running') window.__toneCtx.resume(); schedule(e, 'oggi', demo, state.dyn, e.now() + 0.12); }
    else { context(); Object.assign(e.o, { crossfade: state.xfade, width: state.width, chordVel: state.chords ? 0.12 : 0, chordGain: state.chords ? 0.25 : 0 }); e.setRoom(state.room); schedule(e, 'nuovo', demo, state.dyn, ctx.currentTime + 0.12); }
  }

  // Misuratore dal vivo: picco prima e dopo la protezione, e quanto lavora il limitatore.
  const tmp = new Float32Array(2048);
  function peakOf(an) { an.getFloatTimeDomainData(tmp); let p = 0; for (let i = 0; i < tmp.length; i++) { const a = Math.abs(tmp[i]); if (a > p) p = a; } return p; }
  function loop() {
    requestAnimationFrame(loop);
    const slot = live[state.piano];
    if (!slot || !slot.ready || !meter.on) return;
    const e = slot.engine, el = $('#live');
    try {
      if (PIANOS[state.piano].kind === 'oggi') {
        meter.pre = Math.max(meter.pre, peakOf(e.pre)); meter.post = Math.max(meter.post, peakOf(e.post));
        const cut = U.lin2db(meter.pre) - U.lin2db(meter.post);
        el.innerHTML = `Ora, su questo apparecchio (circa): picco <b>${fmt(U.lin2db(meter.pre))} dB</b> prima del limitatore, <b>${fmt(U.lin2db(meter.post))} dB</b> dopo: il limitatore <b>${cut > 0.5 ? 'toglie ' + fmt(cut) + ' dB' : 'non lavora'}</b>${meter.post > 1 ? ' · <b class="bad">l’uscita supera il massimo</b>' : ''}.`;
      } else {
        meter.pre = Math.max(meter.pre, peakOf(e.preAn));
        el.innerHTML = `Ora, su questo apparecchio (circa): picco <b>${fmt(U.lin2db(meter.pre))} dB</b>; protezione <b>${meter.pre > U.SAFE ? 'intervenuta' : 'mai intervenuta'}</b>.`;
      }
    } catch (err) { /* misuratore non disponibile */ }
  }
  requestAnimationFrame(loop);

  function paintCard() {
    const id = state.piano, box = $('#card');
    if (!id) { box.innerHTML = '<p class="muted">Tocca un pianoforte: si scarica nel pulsante.</p>'; return; }
    const P = PIANOS[id], m = MIS && MIS.pianoforti && MIS.pianoforti[id], slot = live[id];
    let h = `<p><b>${id} · ${P.name}.</b> ${P.what}</p>`;
    if (m) {
      h += `<table><tr><th></th><th>picco</th><th>${id === 'A' ? 'limitatore' : 'protezione'}</th><th>acuti</th></tr>`;
      for (const [k, label] of [['cadenza-pp', 'Cadenza pp'], ['cadenza-mf', 'Cadenza mf'], ['cadenza-f', 'Cadenza f'], ['bicordo-mf', 'Bicordo mf'], ['triade-mf', 'Triade mf'], ['d-4-mf', '4 note mf'], ['d-5-mf', '5 note mf'], ['d-5-f', '5 note f'], ['scala-mf', 'Scala mf'], ['pedale-mf', 'Pedale mf'], ['sette-f', '7 note f']]) {
        const c = m.casi[k];
        if (!c) continue;
        const cut = Math.max(c.prima.picco - c.dopo.picco, c.prima.rms - c.dopo.rms);
        const lim = id === 'A' ? (cut > 0.5 ? 'toglie ' + fmt(cut) + ' dB' : 'fermo') + (c.dopo.oltre ? ', <b class="bad">uscita oltre il massimo</b>' : '') : c.interviene ? 'interviene' : 'mai';
        h += `<tr><td>${label}</td><td>${fmt(c.prima.picco)} dB</td><td>${lim}</td><td>${fmt(c.prima.acuti)} dB</td></tr>`;
      }
      h += `</table><p class="muted">Misure fatte in laboratorio (Chromium, 48 kHz). «Acuti»: energia sopra 2,5 kHz rispetto al totale; se non cambia fra pp e f, la forza cambia solo il volume.</p>`;
      const st = MIS.strati && MIS.strati[id];
      if (st) h += `<p>Acuti di ogni strato, note singole dal do3 al do6, dal più piano al più forte: <b>${st.acuti.map((x) => fmt(x)).join(' → ')} dB</b> (escursione ${fmt(st.acuti[st.acuti.length - 1] - st.acuti[0])} dB). Più è larga, più il timbro cambia con la forza.</p>`;
      h += `<p>Da scaricare: <b>${mb(m.byte)}</b>${m.primo ? ` (si suona dopo i primi <b>${mb(m.primo)}</b>)` : ''} · in memoria circa <b>${Math.round(m.ram / 1048576)} MB</b>.</p>`;
    }
    if (slot && slot.ready) {
      const e = slot.engine, on = P.kind === 'oggi' ? e.onsetMs() : e.onsetMs;
      const avg = on.length ? on.reduce((a, b) => a + b, 0) / on.length : NaN;
      const c = P.kind === 'oggi' ? window.__toneCtx.rawContext : ctx;
      h += `<p class="muted">Su questo apparecchio: pronto in ${fmt((slot.firstMs || slot.ms) / 1000)} s${slot.firstMs && slot.ms ? ', completo in ' + fmt(slot.ms / 1000) + ' s' : ''} · ${c.sampleRate} Hz · ritardo dell’uscita ${fmt(((c.baseLatency || 0) + (c.outputLatency || 0)) * 1000, 0)} ms · silenzio prima dell’attacco nei file ${fmt(avg, 0)} ms${P.kind === 'oggi' ? ' (si sente come ritardo)' : ' (saltato)'}.</p>`;
    }
    h += '<p id="live" class="live"></p>';
    box.innerHTML = h;
  }

  // ---------- Costruzione della pagina ----------
  const pianos = $('#pianos');
  for (const id in PIANOS) {
    const b = document.createElement('button');
    b.dataset.piano = id; b.className = 'piano';
    b.innerHTML = `<b>${id}</b><small>${PIANOS[id].name}</small>`;
    b.addEventListener('click', () => choose(id));
    pianos.append(b);
  }
  const dyn = $('#dyn');
  for (const d of ['pp', 'mf', 'f']) {
    const b = document.createElement('button');
    b.textContent = d; b.dataset.dyn = d; b.classList.toggle('on', d === state.dyn);
    b.addEventListener('click', () => { state.dyn = d; dyn.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); if (state.last) play(state.last); });
    dyn.append(b);
  }
  const demos = $('#demos');
  for (const d of DEMOS) {
    const b = document.createElement('button');
    b.textContent = '▶ ' + d.label; b.dataset.demo = d.id;
    b.addEventListener('click', () => { if (!state.piano) return choose('A').then(() => play(d.id)); play(d.id); });
    demos.append(b);
  }
  for (const [host, list] of [['#demos2', DEMOS2], ['#demos3', DEMOS3]]) {
    for (const d of list) {
      const b = document.createElement('button');
      b.textContent = '▶ ' + d.label; b.dataset.demo = d.id;
      b.addEventListener('click', () => { if (!state.piano) return choose(host === '#demos3' ? 'C' : 'A').then(() => play(d.id)); play(d.id); });
      $(host).append(b);
    }
  }
  document.querySelectorAll('.stop').forEach((b) => b.addEventListener('click', () => $('#stop').click()));
  $('#stop').addEventListener('click', () => { stopAll(); state.last = null; document.querySelectorAll('[data-demo]').forEach((b) => b.classList.remove('on')); });

  // Tastiera: due ottave, più dita insieme. La forza è quella scelta sopra.
  const kb = $('#kb');
  const whites = [];
  for (let m = 48; m <= 72; m++) if (![1, 3, 6, 8, 10].includes(m % 12)) whites.push(m);
  const w = 100 / whites.length;
  for (let m = 48; m <= 72; m++) {
    const black = [1, 3, 6, 8, 10].includes(m % 12);
    const k = document.createElement('button');
    k.className = 'key ' + (black ? 'black' : 'white');
    const wi = whites.filter((x) => x < m).length;
    k.style.left = black ? `calc(${wi * w}% - ${w * 0.3}%)` : wi * w + '%';
    k.style.width = (black ? w * 0.6 : w) + '%';
    const down = (ev) => {
      ev.preventDefault();
      const slot = live[state.piano];
      if (!slot || !slot.ready) return;
      k.setPointerCapture && k.setPointerCapture(ev.pointerId);
      k.classList.add('down'); meter.on = true;
      const P = PIANOS[state.piano];
      if (P.kind === 'oggi') slot.engine.noteOn(m, VEL.oggi[state.dyn]); else { context(); slot.engine.noteOn(m, VEL.nuovo[state.dyn]); }
    };
    const up = () => { if (!k.classList.contains('down')) return; k.classList.remove('down'); const slot = live[state.piano]; if (slot && slot.ready) slot.engine.noteOff(m); };
    k.addEventListener('pointerdown', down);
    for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) k.addEventListener(ev, up);
    kb.append(k);
  }
  const ped = $('#ped');
  ped.addEventListener('click', () => {
    const on = !ped.classList.contains('on');
    ped.classList.toggle('on', on);
    ped.textContent = on ? 'Pedale: giù' : 'Pedale: su';
    for (const id in live) if (live[id].ready) live[id].engine.pedal(on);
  });

  // Regolazioni del fonico: valgono per B, C e D.
  const seg = (host, items, get, set) => {
    for (const [label, value] of items) {
      const b = document.createElement('button');
      b.textContent = label; b.classList.toggle('on', get() === value);
      b.addEventListener('click', () => { set(value); host.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); if (state.last) play(state.last); });
      host.append(b);
    }
  };
  seg($('#room'), [['spenta', -Infinity], ['leggera', -21], ['media', -15]], () => state.room, (v) => (state.room = v));
  seg($('#chords'), [['sì', true], ['no', false]], () => state.chords, (v) => (state.chords = v));
  seg($('#xfade'), [['sfumati', true], ['a scatti', false]], () => state.xfade, (v) => (state.xfade = v));
  seg($('#width'), [['centro', 0], ['stretto', 0.35], ['largo', 0.7]], () => state.width, (v) => (state.width = v));
  paintCard();
})();
