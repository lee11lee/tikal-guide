// Spielt einen Stopp ab: gespeicherte MP3, sonst die Vorlesestimme des iPhones. Merkt sich die Stelle.
import { holeTon, zustand, merke } from './speicher.js';
const audio = new Audio();
audio.preload = 'auto';
if (navigator.audioSession) try { navigator.audioSession.type = 'playback'; } catch {} // auch bei Stummschalter hörbar
const synth = window.speechSynthesis;
let melde = () => {}, stopp = null, art = null, url = null, saetze = [], satz = 0, spricht = false, lauf = 0, frei = false;

export const player = {
  get stopp() { return stopp; },
  get art() { return art; },
  get laeuft() { return art === 'mp3' ? !audio.paused : spricht; },
  get anteil() { return art === 'mp3' ? (audio.duration ? audio.currentTime / audio.duration : 0) : saetze.length ? satz / saetze.length : 0; },
  get zeit() { return art === 'mp3' ? [audio.currentTime, audio.duration || 0] : null; },
  beiAenderung(f) { melde = f; },

  // Muss einmal aus einem Tipp heraus laufen, danach darf GPS den Ton von selbst starten
  freischalten() {
    if (frei) return;
    frei = true;
    if (!audio.src) { audio.src = STILLE; audio.play().catch(() => { frei = false; }); }
    if (synth) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); }
  },
  async lade(neu, sekunde = 0) {
    const nr = ++lauf;
    this.pause();
    const ton = await holeTon(neu.id).catch(() => null);
    if (nr !== lauf) return false;
    stopp = neu;
    if (url) URL.revokeObjectURL(url);
    url = null;
    if (ton) {
      art = 'mp3';
      url = URL.createObjectURL(new Blob([ton.daten], { type: 'audio/mpeg' }));
      audio.src = url;
      audio.playbackRate = audio.defaultPlaybackRate = zustand.tempo;
      if (sekunde > 0) audio.addEventListener('loadedmetadata', () => { audio.currentTime = Math.min(sekunde, audio.duration - 1); }, { once: true });
    } else {
      art = 'stimme';
      saetze = neu.text.match(/[^.!?:]+[.!?:]+["“]?\s*/g) || [neu.text];
      satz = Math.min(Math.max(0, Math.round(sekunde)), saetze.length - 1);
    }
    merke({ aktuell: neu.id, sekunde });
    if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: neu.titel, artist: 'Tikal Guide', artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] });
    melde();
    return true;
  },
  async spiele() {
    if (!stopp) return false;
    if (art === 'mp3') {
      try { await audio.play(); } catch (e) { melde(); return e.name === 'AbortError'; }
    } else { spricht = true; sprich(); }
    melde();
    return true;
  },
  pause() {
    if (!audio.paused) audio.pause();
    if (spricht) { spricht = false; synth?.cancel(); }
    sichere(); melde();
  },
  springe(s) {
    if (art === 'mp3') audio.currentTime = Math.max(0, Math.min((audio.duration || 0) - 0.5, audio.currentTime + s));
    else { satz = Math.max(0, Math.min(saetze.length - 1, satz + (s > 0 ? 2 : -2))); if (spricht) sprich(); }
    sichere(); melde();
  },
  zu(anteil) {
    if (art === 'mp3' && audio.duration) audio.currentTime = anteil * (audio.duration - 0.5);
    else if (art === 'stimme') { satz = Math.floor(anteil * (saetze.length - 1)); if (spricht) sprich(); }
    sichere(); melde();
  },
  tempo(t) { merke({ tempo: t }); audio.playbackRate = audio.defaultPlaybackRate = t; if (spricht) sprich(); melde(); },
};
function sichere() { if (stopp) merke({ sekunde: art === 'mp3' ? audio.currentTime : satz }); }
function sprich() {
  if (!synth) { spricht = false; return melde(); }
  const nr = ++lauf;
  synth.cancel();
  const weiter = () => {
    if (nr !== lauf || !spricht) return;
    if (satz >= saetze.length) { spricht = false; satz = 0; merke({ sekunde: 0 }); melde('ende'); return; }
    const u = new SpeechSynthesisUtterance(saetze[satz].trim());
    u.lang = 'de-DE'; u.rate = zustand.tempo;
    const v = synth.getVoices().filter(x => x.lang.startsWith('de') && x.localService !== false);
    if (v[0]) u.voice = v.find(x => /premium|enhanced|erweitert/i.test(x.name + x.voiceURI)) || v[0];
    u.onend = () => { if (nr === lauf && spricht) { satz++; sichere(); melde(); weiter(); } };
    u.onerror = () => { if (nr === lauf) { spricht = false; melde(); } };
    synth.speak(u);
  };
  weiter();
}
let zuletzt = 0;
audio.addEventListener('timeupdate', () => { if (art !== 'mp3' || !stopp) return; if (Date.now() - zuletzt > 2000) { zuletzt = Date.now(); sichere(); } melde('zeit'); });
for (const e of ['play', 'pause', 'loadedmetadata']) audio.addEventListener(e, () => stopp && melde());
audio.addEventListener('ended', () => { if (stopp && art === 'mp3') { audio.currentTime = 0; merke({ sekunde: 0 }); melde('ende'); } });
if ('mediaSession' in navigator) {
  const m = (a, f) => { try { navigator.mediaSession.setActionHandler(a, f); } catch {} };
  m('play', () => player.spiele()); m('pause', () => player.pause()); m('seekbackward', () => player.springe(-15)); m('seekforward', () => player.springe(15));
}
addEventListener('pagehide', sichere);
document.addEventListener('visibilitychange', () => {
  sichere();
  // iOS bricht die Vorlesestimme im Hintergrund ab: beim Zurückkommen am selben Satz weitermachen
  if (!document.hidden && spricht) sprich();
});
// 0,1 s Stille als WAV
const STILLE = (() => { const n = 800, b = new Uint8Array(44 + n).fill(128), v = new DataView(b.buffer), t = (o, s) => [...s].forEach((c, i) => { b[o + i] = c.charCodeAt(0); }); t(0, 'RIFF'); v.setUint32(4, 36 + n, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); t(36, 'data'); v.setUint32(40, n, true); return 'data:audio/wav;base64,' + btoa(String.fromCharCode(...b)); })();
