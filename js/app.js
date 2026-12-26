// Verbindet alles: Tour, Auslösen per GPS, Oberfläche, Offline-Prüfung.
import { STOPPS } from './stopps.js';
import { KARTE } from './karte.js';
import { zustand, merke, holeTon, setzeTon, loescheToene, summe } from './speicher.js';
import { player } from './player.js';
import { ort, beiOrt, startGps, startKompass, setzeTest, abstand, richtung, himmel } from './standort.js';
import { kartenbild } from './kartenbild.js';
import { skizze } from './skizzen.js';
import { vertone, alsMp3, Kontingent, STIMMEN } from './gemini.js';

const $ = s => document.querySelector(s);
const sicher = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const minuten = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const nach = id => STOPPS.find(s => s.id === id);
const INSTALLIERT = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const BILD = { play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>', pause: '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM14 5h4v14h-4z"/></svg>', pfeil: '<svg viewBox="0 0 24 24"><path d="M12 2l7 19-7-4-7 4z"/></svg>' };
const toene = {}; // id → { sekunden, aktuell }
let hinweis = null, probe = false, laedt = false, meldung = '', offline = null;

// ---------------------------------------------------------------- Tour
const karte = kartenbild($('canvas'), STOPPS, (stopp, xy) => {
  if (stopp) return zeigeDetail(stopp.id);
  if (probe) setzeTest(xy);
});
let wach = null;
async function bildschirmAn() {
  if (document.hidden || wach || !(zustand.tour || laedt)) return;
  try { wach = await navigator.wakeLock?.request('screen'); wach?.addEventListener('release', () => { wach = null; }); } catch {}
}
async function starteTour() {
  player.freischalten();
  startKompass();
  merke({ tour: true });
  startGps(); bildschirmAn();
  if (!player.stopp) await player.lade(nach(zustand.aktuell) || STOPPS[0], zustand.sekunde);
  bereit = true;
  karte.zuMir(); zeige();
}
let bereit = false; // Ton nach diesem App-Start schon per Tipp freigegeben?
const drin = new Set();
function pruefeOrt() {
  if (!zustand.tour || !ort.xy) return;
  const puffer = Math.min(20, Math.max(0, (ort.genau || 0) - 10)); // bei schlechtem Signal etwas großzügiger
  const neu = [];
  for (const s of STOPPS) {
    const o = KARTE.orte[s.id], d = abstand(ort.xy, o.xy), r = o.radius * 1.15;
    if (d < r + puffer && ort.genau < 80) { if (!drin.has(s.id)) { drin.add(s.id); neu.push(s); } }
    else if (d > r + puffer + 25) drin.delete(s.id);
  }
  const offen = STOPPS.filter(s => drin.has(s.id) && !zustand.besucht.includes(s.id) && !(s.id === player.stopp?.id && (player.laeuft || zustand.sekunde > 0)));
  if (!offen.length) { if (hinweis?.id) { hinweis = null; zeigeHinweis(); } return; }
  const s = offen[0];
  // Automatisch nur beim Ankommen und nur, wenn gerade nichts läuft. Sonst anbieten.
  if (zustand.auto && bereit && !document.hidden && neu.includes(s) && !player.laeuft) spiele(s.id);
  else if (hinweis?.id !== s.id) { hinweis = { id: s.id }; zeigeHinweis(); }
}
async function spiele(id, sekunde = 0) {
  hinweis = null; zeigeHinweis();
  if (!await player.lade(nach(id), sekunde)) return;
  bereit = await player.spiele();
  if (!bereit) { hinweis = { id, text: 'Tippe zum Abspielen' }; zeigeHinweis(); }
  karte.male();
}
player.beiAenderung(art => {
  if (art === 'ende') {
    const id = player.stopp.id;
    if (!zustand.besucht.includes(id)) merke({ besucht: [...zustand.besucht, id] });
    karte.male(); zeigeStopps(); zeigeZiel(); pruefeOrt();
    if (!hinweis) { hinweis = { text: nach(id).weg }; zeigeHinweis(); }
  }
  zeigePlayer(art === 'zeit');
});
beiOrt(art => { zeigeZiel(); art === 'kompass' ? karte.male() : karte.ortNeu(); if (art !== 'kompass') { pruefeOrt(); if (ort.fehler) zeigeZiel(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { bildschirmAn(); karte.male(); zeige(); } });

// ---------------------------------------------------------------- Anzeige
function zeigeZiel() {
  const s = STOPPS[karte.naechster()], z = KARTE.orte[s?.id || 'eingang'], h = $('#ziel');
  const name = s ? `${STOPPS.indexOf(s) + 1}. ${s.titel}` : 'Zurück zum Eingang';
  if (!zustand.tour) { h.innerHTML = `<div class="pfeil">${BILD.pfeil}</div><div><b>Tikal Guide</b><small>15 Stopps, rund ${(KARTE.etappen.reduce((a, e) => a + e.meter, 0) / 1000).toFixed(1).replace('.', ',')} km, 4 bis 5 Stunden</small></div><button data-tu="start">Starten</button>`; return; }
  let info = ort.fehler || 'Suche GPS-Signal …', dreh = 0;
  if (ort.xy) {
    const d = abstand(ort.xy, z.xy), g = richtung(ort.xy, z.xy);
    dreh = g - (ort.kompass || 0);
    info = d > 5000 ? `${Math.round(d / 1000)} km entfernt. In Tikal geht es los.` : d < 25 ? 'Du bist da' : `${Math.round(d / 5) * 5} m Luftlinie, Richtung ${himmel(g)}${ort.genau > 35 ? `, GPS ungenau (±${Math.round(ort.genau)} m)` : ''}`;
  }
  h.innerHTML = `<div class="pfeil">${BILD.pfeil}</div><div><b>${sicher(name)}</b><small>${sicher(info)}</small></div>${bereit ? '' : '<button data-tu="start">Weiter</button>'}`;
  h.querySelector('.pfeil svg').style.transform = `rotate(${dreh}deg)`;
}
function zeigeHinweis() {
  const h = $('#hinweis');
  if (!hinweis) { h.innerHTML = probe ? '<div>Probelauf: Tippe auf die Karte, um deinen Standort zu setzen.</div>' : ''; return; }
  h.innerHTML = hinweis.id ? `<div><b>${sicher(nach(hinweis.id).titel)}</b> ${sicher(hinweis.text || 'ist gleich hier.')}<button class="haupt" data-spiel="${hinweis.id}">Anhören</button></div>` : `<div><b>So geht es weiter:</b> ${sicher(hinweis.text)}</div>`;
}
let schiebt = false;
function zeigePlayer(nurZeit) {
  const s = player.stopp, p = $('#player');
  p.hidden = !s;
  if (!s) return;
  const z = player.zeit, info = z ? `${minuten(z[0])} / ${minuten(z[1])}` : 'iPhone-Stimme (kein Gemini-Ton geladen)';
  if (!nurZeit || !p.firstChild) p.innerHTML = `<div class="oben"><button class="titel" data-stopp="${s.id}"><b>${STOPPS.indexOf(s) + 1}. ${sicher(s.titel)}</b><small></small></button><button class="rund" data-tu="tempo" aria-label="Tempo">${String(zustand.tempo).replace('.', ',')}×</button><button class="rund" data-tu="zurueck" aria-label="15 Sekunden zurück">−15</button><button class="rund gross" data-tu="play" aria-label="${player.laeuft ? 'Pause' : 'Abspielen'}">${player.laeuft ? BILD.pause : BILD.play}</button><button class="rund" data-tu="vor" aria-label="15 Sekunden vor">+15</button></div><input type="range" min="0" max="1000" aria-label="Stelle im Audio">`;
  p.querySelector('small').textContent = info;
  if (!schiebt) p.querySelector('input').value = player.anteil * 1000;
}
function zeigeStopps() {
  $('#stopps').innerHTML = `<ol>${STOPPS.map((s, i) => `<li class="${zustand.besucht.includes(s.id) ? 'da' : ''}"><button data-stopp="${s.id}"><i class="nr" style="font-style:normal">${zustand.besucht.includes(s.id) ? '✓' : i + 1}</i><span><b>${sicher(s.titel)}</b><small>${sicher(s.unter)}</small></span><em>${toene[s.id] ? minuten(toene[s.id].sekunden) : 'iPhone-<br>Stimme'}</em></button></li>`).join('')}</ol>`;
}
function zeigeDetail(id) {
  const s = nach(id), i = STOPPS.indexOf(s), d = $('#detail'), da = zustand.besucht.includes(id);
  d.innerHTML = `<div class="kopf"><div><h1>${i + 1}. ${sicher(s.titel)}</h1><small>${sicher(s.unter)}</small></div><button data-tu="zu">Schließen</button></div><div class="innen"><figure>${skizze(id)}</figure><div class="reihe"><button class="haupt" data-spiel="${id}">Anhören</button><button class="neben" data-zeig="${id}">Auf der Karte</button><button class="neben" data-besucht="${id}">${da ? 'Als offen markieren' : 'Als besucht markieren'}</button></div><h2>Worauf achten</h2><ul>${s.achten.map(a => `<li>${sicher(a)}</li>`).join('')}</ul><h2>Zum Mitlesen</h2>${s.text.split('\n\n').map(a => `<p>${sicher(a)}</p>`).join('')}<h2>So geht es weiter</h2><p>${sicher(s.weg)}</p></div>`;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
function seite(name) {
  for (const s of ['karte', 'stopps', 'laden']) $('#' + s).hidden = s !== name;
  for (const b of document.querySelectorAll('nav button')) b.classList.toggle('an', b.dataset.seite === name);
  if (name === 'laden') zeigeLaden();
  if (name === 'karte') karte.male();
}
function zeige() { zeigeZiel(); zeigeHinweis(); zeigePlayer(); zeigeStopps(); }

// ---------------------------------------------------------------- Vorbereiten
async function pruefeOffline() {
  try {
    const { dateien, name } = await (await fetch('dateien.json')).json(), c = await caches.open(name);
    const da = await Promise.all(dateien.map(d => c.match(new URL(d, location.href).href)));
    offline = !!navigator.serviceWorker?.controller && da.every(Boolean);
  } catch { offline = false; }
}
async function pruefeToene() {
  for (const s of STOPPS) {
    const t = await holeTon(s.id).catch(() => null);
    if (t) toene[s.id] = { sekunden: t.sekunden, aktuell: !t.text || t.text === summe(s.text), bytes: t.daten.byteLength }; else delete toene[s.id];
  }
}
async function zeigeLaden() {
  await Promise.all([pruefeOffline(), pruefeToene()]);
  const n = Object.keys(toene).length, mb = Object.values(toene).reduce((a, t) => a + (t.bytes || 0), 0) / 1e6, e = $('#laden');
  const punkt = (ok, t) => `<li class="${ok ? 'ok' : ''}"><i>${ok ? '✓' : '!'}</i><span>${t}</span></li>`;
  const tipp = document.activeElement?.id === 'schluessel' ? $('#schluessel').value : null;
  e.innerHTML = `<h2>Bereit für offline?</h2><ul class="liste">
    ${punkt(INSTALLIERT, INSTALLIERT ? 'App liegt auf dem Home-Bildschirm' : '<b>Zuerst:</b> in Safari auf Teilen tippen, dann „Zum Home-Bildschirm“. Danach die App dort öffnen und erst dann den Ton laden, sonst landet er am falschen Ort.')}
    ${punkt(offline, offline ? 'Karte, Texte und Skizzen sind gespeichert' : 'App-Dateien werden gespeichert. Mit Internet kurz offen lassen, dann neu öffnen.')}
    ${punkt(n === STOPPS.length, `${n} von ${STOPPS.length} Tondateien gespeichert${n ? ` (${mb.toFixed(1).replace('.', ',')} MB)` : ''}. ${n < STOPPS.length ? 'Fehlende liest die iPhone-Stimme vor.' : ''}`)}</ul>
    <p class="klein">Letzter Test: Flugmodus an, App ganz schließen, neu öffnen und einen Stopp abspielen.</p>
    <h2>Gemini-Stimme laden</h2><p>Erstelle auf aistudio.google.com einen API-Schlüssel und füge ihn hier ein. Er bleibt auf diesem Gerät und geht nur an Google.</p>
    <label for="schluessel">API-Schlüssel</label><input id="schluessel" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" value="${sicher(tipp ?? zustand.schluessel)}">
    <label for="stimme">Stimme</label><select id="stimme">${STIMMEN.map(([w, t]) => `<option value="${w}" ${w === zustand.stimme ? 'selected' : ''}>${t}</option>`).join('')}</select>
    <div class="reihe"><button class="haupt" data-tu="alleladen">${laedt ? 'Anhalten' : n && n < STOPPS.length ? 'Fehlende laden' : n ? 'Geänderte laden' : 'Alle laden'}</button></div>
    <progress max="${STOPPS.length}" value="${n}" ${laedt ? '' : 'hidden'}></progress><p id="meldung" role="status">${sicher(meldung)}</p>
    <p class="klein">Zwischen den Stopps wartet die App kurz, weil Gemini im Gratis-Tarif nur wenige Anfragen pro Minute erlaubt. Ist das Tageslimit erreicht, lädst du am nächsten Tag die restlichen.</p>
    <h2>MP3-Dateien</h2><p>Sichere die Dateien in der Dateien-App oder lade eigene MP3s. Der Dateiname muss mit der Nummer des Stopps beginnen, zum Beispiel „05 Tempel I.mp3“.</p>
    <div class="reihe"><button class="neben" data-tu="sichern" ${n ? '' : 'disabled'}>MP3s sichern</button><button class="neben" data-tu="import">MP3s einlesen</button><input id="dateien" type="file" accept="audio/*,.mp3,.wav" multiple hidden></div>
    <h2>Einstellungen</h2><label class="schalter"><input type="checkbox" id="auto" ${zustand.auto ? 'checked' : ''}>Ton beim Ankommen automatisch starten</label><label class="schalter"><input type="checkbox" id="probe" ${probe ? 'checked' : ''}>Probelauf: Standort per Tipp auf die Karte setzen</label>
    <div class="reihe"><button class="neben" data-tu="vonvorn">Tour von vorn beginnen</button><button class="neben" data-tu="tonweg" ${n ? '' : 'disabled'}>Tondateien löschen</button></div>
    <h2>Gut zu wissen</h2><p>Lass die App im Vordergrund und den Bildschirm an, sonst schaltet iOS das GPS ab. Nimm eine Powerbank mit. Unter dichten Bäumen kann der Standort um 20 Meter und mehr danebenliegen. Schilder und Parkpersonal gehen immer vor.</p>
    <p class="klein">Kartendaten © OpenStreetMap-Mitwirkende (ODbL). MP3-Umwandlung: LAME über lamejs (LGPL). Quellen der Texte: Wikipedia, Penn Museum, Mesoweb, Scientific Reports 2020.</p>`;
}
const melden = t => { meldung = t; const m = $('#meldung'); if (m) m.textContent = t; };
const pause = ms => new Promise(r => setTimeout(r, ms));
async function ladeAlle() {
  if (laedt) { laedt = false; return melden('Hält nach dem aktuellen Stopp an …'); }
  const key = ($('#schluessel').value || '').trim();
  if (!key) return melden('Bitte zuerst den API-Schlüssel einfügen.');
  merke({ schluessel: key });
  navigator.storage?.persist?.().catch(() => {});
  await pruefeToene();
  const offen = STOPPS.filter(s => !toene[s.id]?.aktuell);
  if (!offen.length) return melden('Alles ist schon geladen.');
  laedt = true; bildschirmAn(); await zeigeLaden();
  let versuche = 0;
  for (let i = 0; i < offen.length && laedt;) {
    const s = offen[i];
    melden(`Stopp ${STOPPS.indexOf(s) + 1}: ${s.titel} wird gesprochen …`);
    const start = Date.now();
    try {
      const ton = await vertone(s.text, zustand.stimme, key);
      await setzeTon(s.id, { ...ton, text: summe(s.text) });
      i++; versuche = 0; await zeigeLaden(); zeigeStopps();
    } catch (e) {
      if (!(e instanceof Kontingent)) { laedt = false; await zeigeLaden(); melden(e.message); return; }
      if (++versuche > 2) { laedt = false; await zeigeLaden(); melden('Tageslimit von Gemini erreicht. Das Geladene bleibt gespeichert, morgen geht es hier weiter.'); return; }
      melden('Gemini braucht eine Pause, neuer Versuch in einer Minute …'); await pause(61000); continue;
    }
    if (i < offen.length && laedt) { melden('Kurze Pause für das Gemini-Limit …'); await pause(Math.max(0, 21000 - (Date.now() - start))); }
  }
  const fertig = laedt; laedt = false; await zeigeLaden(); melden(fertig ? 'Fertig, alle Stopps sind gespeichert.' : 'Angehalten.');
}
const dateiname = s => `${String(STOPPS.indexOf(s) + 1).padStart(2, '0')} ${s.titel}.mp3`;
async function sichere() {
  const dateien = [];
  for (const s of STOPPS) { const t = await holeTon(s.id); if (t) dateien.push(new File([t.daten], dateiname(s), { type: 'audio/mpeg' })); }
  if (navigator.canShare?.({ files: dateien })) return navigator.share({ files: dateien }).catch(e => { if (e.name !== 'AbortError') melden('Teilen hat nicht geklappt. Tippe nochmal auf „MP3s sichern“.'); });
  for (const f of dateien) { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); await pause(300); }
}
async function leseEin(dateien) {
  let n = 0; const fehler = [];
  for (const f of dateien) {
    const s = STOPPS[Number(/^\s*(\d+)/.exec(f.name)?.[1]) - 1];
    if (!s) { fehler.push(f.name); continue; }
    try {
      let daten = await f.arrayBuffer(), sekunden;
      const b = new Uint8Array(daten);
      if (b[0] === 82 && b[1] === 73 && b[2] === 70) { let t = ''; for (let i = 0; i < b.length; i += 32766) t += btoa(String.fromCharCode(...b.subarray(i, i + 32766))); ({ daten, sekunden } = await alsMp3({ data: t })); }
      else sekunden = await new Promise((ok, nein) => { const a = new Audio(URL.createObjectURL(new Blob([daten], { type: 'audio/mpeg' }))); a.onloadedmetadata = () => ok(Math.round(a.duration)); a.onerror = nein; a.load(); });
      await setzeTon(s.id, { daten, sekunden, text: '' }); n++;
    } catch { fehler.push(f.name); }
  }
  await zeigeLaden(); zeigeStopps(); melden(`${n} Dateien eingelesen.${fehler.length ? ` Nicht erkannt: ${fehler.join(', ')}` : ''}`);
}

// ---------------------------------------------------------------- Bedienung
const TUN = {
  start: starteTour,
  ich: () => { startGps(); if (!karte.zuMir()) { hinweis = { text: ort.fehler || 'Standort wird gesucht.' }; zeigeHinweis(); hinweis = null; } },
  alles: () => karte.passend(),
  play: async () => { player.freischalten(); if (player.laeuft) player.pause(); else bereit = await player.spiele() || bereit; zeigeZiel(); },
  zurueck: () => player.springe(-15), vor: () => player.springe(15),
  tempo: () => { const t = [1, 1.2, 1.4, 0.8]; player.tempo(t[(t.indexOf(zustand.tempo) + 1) % t.length]); },
  zu: () => $('#detail').close(),
  alleladen: ladeAlle, sichern: sichere, import: () => $('#dateien').click(),
  vonvorn: () => { if (!confirm('Alle Stopps wieder als offen markieren?')) return; player.pause(); drin.clear(); merke({ besucht: [], tour: false, sekunde: 0, aktuell: null }); zeige(); karte.male(); melden('Die Tour beginnt wieder am ersten Stopp.'); },
  tonweg: async () => { if (!confirm('Alle Tondateien auf diesem Gerät löschen?')) return; player.pause(); await loescheToene(); await zeigeLaden(); zeigeStopps(); },
};
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.tu) TUN[d.tu]();
  else if (d.seite) seite(d.seite);
  else if (d.stopp) zeigeDetail(d.stopp);
  else if (d.spiel) { player.freischalten(); $('#detail').close(); spiele(d.spiel, player.stopp?.id === d.spiel ? zustand.sekunde : 0).then(zeigeZiel); }
  else if (d.zeig) { $('#detail').close(); seite('karte'); karte.zu(d.zeig); }
  else if (d.besucht) { const da = zustand.besucht.includes(d.besucht); merke({ besucht: da ? zustand.besucht.filter(x => x !== d.besucht) : [...zustand.besucht, d.besucht] }); zeigeDetail(d.besucht); zeige(); karte.male(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'auto') merke({ auto: t.checked });
  if (t.id === 'schluessel') merke({ schluessel: t.value.trim() });
  if (t.id === 'stimme') merke({ stimme: t.value });
  if (t.id === 'dateien') leseEin([...t.files]);
  if (t.id === 'probe') { probe = t.checked; if (!probe) setzeTest(null); zeigeHinweis(); }
  if (t.type === 'range') { schiebt = false; player.zu(t.value / 1000); }
});
document.addEventListener('input', e => { if (e.target.type === 'range') schiebt = true; });

// ---------------------------------------------------------------- Start: letzten Stand wiederherstellen
(async () => {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.storage?.persist?.().catch(() => {});
  zeige();
  await pruefeToene();
  if (zustand.aktuell && nach(zustand.aktuell)) await player.lade(nach(zustand.aktuell), zustand.sekunde);
  if (zustand.tour) { startGps(); bildschirmAn(); }
  zeige();
  if (!INSTALLIERT && /iPhone|iPad/.test(navigator.userAgent)) seite('laden');
})();
