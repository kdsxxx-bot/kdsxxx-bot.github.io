// Prova di tenuta: la pagina. Tre strade per far suonare dieci minuti a telefono bloccato, e un rapporto da copiare.
//   B  · blocchi composti in anticipo e accodati in un solo lettore audio (la strada che la modalità userebbe)
//   B1 · un solo file lungo (riserva: dice se il lettore regge quando non c'è da cambiare blocco)
//   A  · motore dal vivo (Web Audio con sessione di riproduzione), come suona oggi l'app
// Fuori dall'app: non usa il motore audio né il guardiano di src/. Vedi «proposta-iter», sezione 8.
import { SR, planTest, renderBlock, wavFromFloat } from './score.js?v=2';

const VERSIONE = '13 dic. 2026, 21:45';
const CODA = 20; // secondi di silenzio vero in fondo a ogni blocco: il lettore non arriva mai alla fine da solo
const CHIAVE = 'parnassum-tenuta-rapporto';
const $ = (id) => document.getElementById(id);
const attesa = (ms) => new Promise((r) => setTimeout(r, ms));
const param = new URLSearchParams(location.search);

let strada = 'B';
let minuti = 3;
let situazione = '';
let totale = 180;
let piano = null;
let audio = null;
let urls = [];
let idx = 0;
let cambio = false;
let ctx = null;
let ctxInizio = 0;
let onda = null;
let eventi = [];
let prossimo = 0;
let t0 = 0;
let inizio = null;
let log = [];
let finito = true;
let inPausa = false;
let battitoId = 0;
let ultimoTic = 0;
const conta = { cambiOk: 0, cambiKo: 0, pause: 0, ferme: 0, fermaMax: 0, tasti: 0, perse: 0 };
let sessione = 'non disponibile';
const risposte = { interruzioni: '', tasti: '', telefonata: '' };

const mmss = (sec) => {
  const s = Math.max(0, sec);
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + (s % 60).toFixed(1).padStart(4, '0');
};

/** Secondi di musica suonati dall'inizio della prova. */
function posizione() {
  if (strada === 'A') return ctx ? Math.max(0, ctx.currentTime - ctxInizio) : 0;
  return audio && piano ? idx * piano.blockSec + audio.currentTime : 0;
}

function ev(tipo, nota = '') {
  log.push({ t: t0 ? (Date.now() - t0) / 1000 : 0, tipo, nota, pos: +posizione().toFixed(1) });
  if (log.length > 400) log.splice(200, 1);
  if (t0) salva();
}

function salva() {
  try {
    localStorage.setItem(CHIAVE, testoRapporto());
  } catch (e) {
    /* archivio non disponibile: la prova continua */
  }
}

// ---------- strada B: un solo lettore, blocchi pronti prima di partire ----------

async function avviaB(unico) {
  audio = $('lettore');
  const muto = URL.createObjectURL(new Blob([wavFromFloat(new Float32Array(Math.round(SR / 10)))], { type: 'audio/wav' }));
  audio.src = muto; // sblocco dentro il tocco: da qui in poi il lettore può ripartire da solo
  try {
    await audio.play();
  } catch (e) {
    ev('errore', 'sblocco: ' + e.name);
  }
  const n = unico ? 1 : 4;
  piano = planTest(totale, totale / n);
  urls = [];
  for (let b = 0; b < n; b++) {
    $('avvia').textContent = 'Preparo il suono… ' + Math.round((100 * b) / n) + '%';
    await attesa(30);
    urls.push(URL.createObjectURL(new Blob([wavFromFloat(renderBlock(piano.blocks[b], piano.blockSec, CODA))], { type: 'audio/wav' })));
  }
  for (const nome of ['play', 'playing', 'pause', 'waiting', 'stalled', 'ended', 'error']) audio.addEventListener(nome, () => suLettore(nome));
  audio.addEventListener('timeupdate', controlla);
  idx = 0;
  parti();
  audio.src = urls[0];
  audio.play().catch((e) => ev('errore', 'avvio: ' + e.name));
}

function suLettore(nome) {
  if (finito) return;
  if (nome === 'pause') {
    if (cambio || inPausa) return;
    conta.pause++;
    ev('pausa non chiesta', 'il telefono ha fermato il suono');
  } else if (nome === 'ended') {
    // Non dovrebbe mai succedere: vuol dire che la pagina dormiva al momento del cambio.
    ev('fine del file', 'blocco ' + (idx + 1));
    if (idx < urls.length - 1) cambiaBlocco();
    else fine('fine del file');
  } else if (nome === 'error') {
    ev('errore', 'lettore: ' + (audio.error ? audio.error.code : '?'));
  } else if (nome !== 'play') {
    ev('lettore', nome);
  }
  disegna();
}

function cambiaBlocco() {
  if (cambio || finito) return;
  cambio = true;
  idx++;
  audio.src = urls[idx];
  audio
    .play()
    .then(() => {
      conta.cambiOk++;
      ev('cambio blocco', 'riuscito: blocco ' + (idx + 1));
    })
    .catch((e) => {
      conta.cambiKo++;
      ev('cambio blocco', 'FALLITO: ' + e.name);
    })
    .finally(() => {
      cambio = false;
    });
}

// ---------- strada A: motore dal vivo ----------

async function avviaA() {
  const AC = window.AudioContext || window.webkitAudioContext;
  ctx = new AC();
  await ctx.resume();
  ctx.onstatechange = () => {
    if (!finito) ev('motore', ctx.state);
  };
  onda = ctx.createPeriodicWave(new Float32Array(6), new Float32Array([0, 1, 0.5, 0.25, 0.12, 0.06]));
  piano = planTest(totale, totale / 4);
  eventi = piano.blocks.flatMap((b) => b.events.map((e) => ({ ...e, at: b.index * piano.blockSec + e.t }))).sort((x, y) => x.at - y.at);
  prossimo = 0;
  ctxInizio = ctx.currentTime + 0.3;
  parti();
  programma();
}

/** Mette in coda i suoni dei prossimi 12 secondi. Se la pagina dorme più a lungo, le note arrivano tardi e si perdono. */
function programma() {
  const ora = ctx.currentTime;
  const fino = ora - ctxInizio + 12;
  while (prossimo < eventi.length && eventi[prossimo].at < fino) {
    const e = eventi[prossimo++];
    const quando = ctxInizio + e.at;
    if (quando < ora - 0.05) {
      conta.perse++;
      continue;
    }
    const g = ctx.createGain();
    g.connect(ctx.destination);
    g.gain.setValueAtTime(0, quando);
    g.gain.linearRampToValueAtTime(0.2 * e.amp, quando + 0.008);
    g.gain.setTargetAtTime(0, quando + 0.01, e.kind === 'bell' ? 0.35 : 0.9);
    g.gain.setTargetAtTime(0, quando + e.dur, 0.02);
    const parti = e.kind === 'bell' ? [[1, 1], [2.76, 0.45], [5.4, 0.2]] : [[1, 1]];
    for (const [mult, a] of parti) {
      const o = ctx.createOscillator();
      if (e.kind !== 'bell') o.setPeriodicWave(onda);
      o.frequency.value = e.hz * mult;
      const gg = ctx.createGain();
      gg.gain.value = a;
      o.connect(gg).connect(g);
      o.start(quando);
      o.stop(quando + e.dur + 0.2);
    }
  }
}

// ---------- comune ----------

function parti() {
  t0 = Date.now();
  inizio = new Date();
  log = [];
  finito = false;
  inPausa = false;
  Object.keys(conta).forEach((k) => (conta[k] = 0));
  ev('avvio', 'strada ' + strada);
  comandi();
  ultimoTic = Date.now();
  battitoId = setInterval(battito, 500);
  $('scelta').hidden = true;
  $('corsa').hidden = false;
  disegna();
}

function battito() {
  const ora = Date.now();
  const buco = (ora - ultimoTic) / 1000;
  ultimoTic = ora;
  if (buco > 3) {
    conta.ferme++;
    conta.fermaMax = Math.max(conta.fermaMax, buco);
    ev('pagina ferma', buco.toFixed(1) + ' s');
  }
  controlla();
  disegna();
}

function controlla() {
  if (finito) return;
  if (strada === 'A') {
    programma();
    if (ctx.currentTime - ctxInizio >= totale) fine('fine naturale');
    return;
  }
  if (cambio || !audio) return;
  if (audio.currentTime >= piano.blockSec - 0.03) {
    if (idx < urls.length - 1) cambiaBlocco();
    else fine('fine naturale');
  }
}

function pausa(chi) {
  if (finito || inPausa) return;
  inPausa = true;
  ev('pausa', chi);
  if (strada === 'A') ctx.suspend();
  else audio.pause();
  disegna();
}

function riprendi(chi) {
  if (finito) return;
  ev('ripresa', chi);
  inPausa = false;
  if (strada === 'A') ctx.resume();
  else audio.play().catch((e) => ev('errore', 'ripresa: ' + e.name));
  disegna();
}

function salta(sec, chi) {
  ev('salto', chi + ' ' + (sec > 0 ? '+' : '') + sec + ' s');
  if (strada !== 'A' && audio) audio.currentTime = Math.max(0, Math.min(piano.blockSec - 1, audio.currentTime + sec));
}

/** Comandi a schermo bloccato: cuffie, volante, schermata di blocco. */
function comandi() {
  if (!('mediaSession' in navigator)) {
    ev('nota', 'comandi a schermo bloccato non disponibili');
    return;
  }
  try {
    navigator.mediaSession.metadata = new MediaMetadata({ title: 'Prova di tenuta', artist: 'Parnassum M∂ster', album: 'Laboratorio' });
  } catch (e) {
    /* senza titolo */
  }
  const metti = (azione, f) => {
    try {
      navigator.mediaSession.setActionHandler(azione, () => {
        conta.tasti++;
        f();
      });
    } catch (e) {
      /* azione non prevista da questo browser */
    }
  };
  metti('play', () => riprendi('tasto'));
  metti('pause', () => pausa('tasto'));
  metti('nexttrack', () => salta(9, 'tasto avanti'));
  metti('previoustrack', () => salta(-9, 'tasto indietro'));
}

function fine(motivo) {
  if (finito) return;
  ev('fine', motivo);
  finito = true;
  clearInterval(battitoId);
  if (audio) audio.pause();
  if (ctx) ctx.suspend();
  $('corsa').hidden = true;
  $('esito').hidden = false;
  if (navigator.share) $('condividi').hidden = false;
  aggiornaRapporto();
}

const NOMI = { B: 'B · blocchi accodati', B1: 'B1 · un file solo', A: 'A · motore dal vivo' };

function testoRapporto() {
  const orologio = t0 ? (Date.now() - t0) / 1000 : 0;
  const ultimo = log.length ? log[log.length - 1] : { t: 0, pos: 0 };
  const durata = finito ? ultimo.t : orologio;
  const musica = finito ? ultimo.pos : posizione();
  const righe = [
    'Prova di tenuta · Parnassum M∂ster (versione ' + VERSIONE + ')',
    'Strada: ' + NOMI[strada] + ' · durata prevista ' + mmss(totale) + ' · situazione: ' + (situazione || 'non detta'),
    'Inizio: ' + (inizio ? inizio.toLocaleString('it-IT') : '—') + ' · sulla schermata Home: ' + (matchMedia('(display-mode: standalone)').matches || navigator.standalone ? 'sì' : 'no') + ' · sessione audio: ' + sessione,
    'Apparecchio: ' + navigator.userAgent,
    'Musica suonata: ' + mmss(musica) + ' in ' + mmss(durata) + ' di orologio (differenza ' + (durata - musica).toFixed(1) + ' s)',
    'Cambi di blocco: ' + conta.cambiOk + ' riusciti, ' + conta.cambiKo + ' falliti · pause non chieste: ' + conta.pause + ' · pagina ferma più di 3 s: ' + conta.ferme + ' volte' + (conta.ferme ? ' (la più lunga ' + conta.fermaMax.toFixed(0) + ' s)' : '') + ' · tasti ricevuti: ' + conta.tasti + (strada === 'A' ? ' · note perse: ' + conta.perse : ''),
    'Interruzioni sentite: ' + (risposte.interruzioni || '—') + ' · tasti di cuffie o volante: ' + (risposte.tasti || '—') + ' · dopo telefonata o navigatore: ' + (risposte.telefonata || '—'),
    'Eventi (orologio · che cosa · [secondi di musica]):',
    ...log.map((e) => mmss(e.t) + ' · ' + e.tipo + (e.nota ? ' · ' + e.nota : '') + ' [' + e.pos + ']'),
  ];
  return righe.join('\n');
}

function aggiornaRapporto() {
  $('rapporto').value = testoRapporto();
  salva();
}

function disegna() {
  if (finito) return;
  $('tempo').textContent = mmss(posizione()).slice(0, 5) + ' di ' + mmss(totale).slice(0, 5);
  $('stato').textContent = inPausa ? 'In pausa' : 'Suona. Blocca il telefono e mettilo in tasca.';
  $('pausa').textContent = inPausa ? '▶ Riprendi' : 'Pausa';
}

function scegli(gruppo, valore) {
  document.querySelectorAll('[data-' + gruppo + ']').forEach((b) => b.classList.toggle('pieno', b.dataset[gruppo] === valore));
}

function prepara() {
  $('versione').textContent = 'Versione del ' + VERSIONE;
  document.querySelectorAll('[data-strada]').forEach((b) => (b.onclick = () => scegli('strada', (strada = b.dataset.strada))));
  document.querySelectorAll('[data-minuti]').forEach((b) => (b.onclick = () => scegli('minuti', String((minuti = +b.dataset.minuti)))));
  document.querySelectorAll('[data-situazione]').forEach((b) => (b.onclick = () => scegli('situazione', (situazione = b.dataset.situazione))));
  document.querySelectorAll('[data-domanda]').forEach(
    (b) =>
      (b.onclick = () => {
        risposte[b.dataset.domanda] = b.textContent;
        document.querySelectorAll('[data-domanda="' + b.dataset.domanda + '"]').forEach((x) => x.classList.toggle('pieno', x === b));
        aggiornaRapporto();
      }),
  );
  $('avvia').onclick = async () => {
    $('avvia').disabled = true;
    totale = param.has('sec') ? +param.get('sec') : minuti * 60;
    const s = navigator.audioSession;
    if (s) {
      try {
        s.type = 'playback';
        sessione = 'playback';
        s.onstatechange = () => {
          if (!finito) ev('sessione audio', s.state);
        };
      } catch (e) {
        sessione = 'errore ' + e.name;
      }
    }
    try {
      if (strada === 'A') await avviaA();
      else await avviaB(strada === 'B1');
    } catch (e) {
      $('avvia').disabled = false;
      $('avvia').textContent = 'Non è partita (' + e.name + '). Tocca per riprovare';
    }
  };
  $('pausa').onclick = () => (inPausa ? riprendi('schermo') : pausa('schermo'));
  $('ferma').onclick = () => fine('fermata a mano');
  $('copia').onclick = () => {
    const t = $('rapporto');
    navigator.clipboard.writeText(t.value).then(
      () => ($('copiato').textContent = 'Copiato.'),
      () => {
        t.focus();
        t.select();
        $('copiato').textContent = 'Seleziona il testo e copialo a mano.';
      },
    );
  };
  $('condividi').onclick = () => navigator.share({ title: 'Prova di tenuta', text: $('rapporto').value }).catch(() => {});
  $('rifai').onclick = () => location.reload();
  for (const nome of ['visibilitychange', 'freeze', 'resume']) {
    document.addEventListener(nome, () => {
      if (!finito) ev('schermo', nome === 'visibilitychange' ? (document.hidden ? 'pagina nascosta' : 'pagina visibile') : nome);
    });
  }
  for (const nome of ['pagehide', 'pageshow']) {
    window.addEventListener(nome, () => {
      if (!finito) ev('schermo', nome);
    });
  }
  let vecchio = null;
  try {
    vecchio = localStorage.getItem(CHIAVE);
  } catch (e) {
    /* archivio non disponibile */
  }
  if (vecchio) {
    $('ultimo').hidden = false;
    $('ultimo').onclick = () => {
      $('scelta').hidden = true;
      $('esito').hidden = false;
      $('rapporto').value = vecchio;
    };
  }
}

prepara();
