// Verbindet alles: Tour, Auslösen per GPS, Oberfläche, Offline-Prüfung.
import { STOPPS } from './stopps.js';
import { TOUREN, SEHEN } from './touren.js';
import { T, ORTE, nach, nummer, waehle, berechne, weg, km } from './tour.js';
import { FOTOS } from './fotos.js';
import { packe, entpacke } from './paket.js';
import { VERSION, STAND } from './version.js';
import { zustand, merke, holeTon, setzeTon, loescheToene, summe } from './speicher.js';
import { player } from './player.js';
import { ort, beiOrt, startGps, startKompass, setzeTest, abstand, richtung, himmel, ortWechsel } from './standort.js';
import { kartenbild } from './kartenbild.js';
import { skizze } from './skizzen.js';
import { vertone, alsMp3, Kontingent, STIMMEN } from './gemini.js';

const $ = s => document.querySelector(s);
const sicher = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const minuten = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const INSTALLIERT = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const BILD = { play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>', pause: '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM14 5h4v14h-4z"/></svg>', pfeil: '<svg viewBox="0 0 24 24"><path d="M12 2l7 19-7-4-7 4z"/></svg>' };
const toene = {}; // id → { sekunden, aktuell }
let hinweis = null, probe = false, laedt = false, meldung = '', offline = null;

// ---------------------------------------------------------------- Tour
waehle(zustand.tourId);
const karte = kartenbild($('canvas'), (stopp, xy) => {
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
  if (!player.stopp) await player.lade(T.stopps.find(s => s.id === zustand.aktuell) || T.stopps[karte.naechster()] || T.stopps[0], zustand.sekunde);
  bereit = true;
  karte.zuMir(); zeige();
}
let bereit = false; // Ton nach diesem App-Start schon per Tipp freigegeben?
const drin = new Set();
function pruefeOrt() {
  if (!zustand.tour || !ort.xy) return;
  const puffer = Math.min(20, Math.max(0, (ort.genau || 0) - 10)); // bei schlechtem Signal etwas großzügiger
  const neu = [];
  for (const s of T.stopps) {
    const o = T.karte.orte[s.id], d = abstand(ort.xy, o.xy), r = o.radius * 1.15;
    if (d < r + puffer && ort.genau < 80) { if (!drin.has(s.id)) { drin.add(s.id); neu.push(s); } }
    else if (d > r + puffer + 25) drin.delete(s.id);
  }
  const offen = T.stopps.filter(s => drin.has(s.id) && !zustand.besucht.includes(s.id) && !(s.id === player.stopp?.id && (player.laeuft || zustand.sekunde > 0)));
  if (!offen.length) { if (hinweis?.id) { hinweis = null; zeigeHinweis(); } return; }
  const s = offen[0];
  // Automatisch nur beim Ankommen und nur, wenn gerade nichts läuft. Sonst anbieten.
  if (zustand.auto && bereit && !document.hidden && neu.includes(s) && !player.laeuft) spiele(s.id);
  else if (hinweis?.id !== s.id) { hinweis = { id: s.id }; zeigeHinweis(); }
}
// Hinweis zum nächsten Stopp: ausformuliert, wenn er zur vollständigen Runde passt, sonst berechnet
function weiter(id) {
  if (!T.stopps.some(s => s.id === id)) return nach(id).weg;
  const ganz = TOUREN.find(t => t.id === T.tour.ort + '-komplett').stopps, i = T.stopps.findIndex(s => s.id === id);
  const n = T.stopps.slice(i + 1).concat(T.stopps.slice(0, i)).find(s => !zustand.besucht.includes(s.id)); // nächster offener Stopp
  if (n?.id === ganz[ganz.indexOf(id) + 1]) return nach(id).weg;
  const p = weg(T.karte, T.karte.orte[id].xy, T.karte.orte[n?.id || 'eingang'].xy), a = p[0], b = p.find(q => abstand(a, q) > 60) || p.at(-1);
  const m = p.slice(1).reduce((s, q, k) => s + abstand(p[k], q), 0);
  return `${n ? 'Als Nächstes: ' + n.titel : 'Zurück zum Eingang'}, etwa ${Math.round(m / 10) * 10} Meter. Geh zuerst Richtung ${himmel(richtung(a, b))} und folge den Wegen auf der Karte.`;
}
function nimmTour(id) {
  const vorher = T.tour.ort;
  player.pause(); waehle(id); drin.clear(); hinweis = null;
  merke({ tourId: id, karte: null, ...(T.stopps.some(s => s.id === zustand.aktuell) ? {} : { aktuell: null, sekunde: 0 }) });
  if (vorher !== T.tour.ort) ortWechsel();
  seite('karte'); karte.passend(); zeige();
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
    if (!hinweis) { hinweis = { text: weiter(id) }; zeigeHinweis(); }
  }
  zeigePlayer(art === 'zeit');
});
beiOrt(art => { zeigeZiel(); art === 'kompass' ? karte.male() : karte.ortNeu(); if (art !== 'kompass') { pruefeOrt(); if (ort.fehler) zeigeZiel(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { bildschirmAn(); karte.male(); zeige(); } });

// ---------------------------------------------------------------- Anzeige
function zeigeZiel() {
  const s = T.stopps[karte.naechster()], z = T.karte.orte[s?.id || 'eingang'], h = $('#ziel');
  const name = s ? `${T.stopps.indexOf(s) + 1}. ${s.titel}` : 'Zurück zum Eingang';
  if (!zustand.tour) { h.innerHTML = `<div class="pfeil">${BILD.pfeil}</div><div><b>${sicher(ORTE[T.tour.ort])}: ${sicher(T.tour.name)}</b><small>${T.stopps.length} Stopps, ${km(T.meter)}, ${T.tour.dauer}</small></div><button data-tu="start">Starten</button>`; return; }
  let info = ort.fehler || 'Suche GPS-Signal …', dreh = 0;
  if (ort.xy) {
    const d = abstand(ort.xy, z.xy), g = richtung(ort.xy, z.xy);
    dreh = g - (ort.kompass || 0);
    info = d > 5000 ? `${Math.round(d / 1000)} km entfernt. Am Eingang von ${ORTE[T.tour.ort]} geht es los.` : d < 25 ? 'Du bist da' : `${Math.round(d / 5) * 5} m Luftlinie, Richtung ${himmel(g)}${ort.genau > 35 ? `, GPS ungenau (±${Math.round(ort.genau)} m)` : ''}`;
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
  const z = player.zeit, info = z ? `${minuten(z[0])} / ${minuten(z[1])}` : 'iPhone-Stimme';
  if (!nurZeit || !p.firstChild) p.innerHTML = `<div class="oben"><button class="titel" data-stopp="${s.id}"><b>${sicher(s.titel)}</b><small></small></button><button class="rund" data-tu="tempo" aria-label="Tempo">${String(zustand.tempo).replace('.', ',')}×</button><button class="rund" data-tu="zurueck" aria-label="15 Sekunden zurück">−15</button><button class="rund gross" data-tu="play" aria-label="${player.laeuft ? 'Pause' : 'Abspielen'}">${player.laeuft ? BILD.pause : BILD.play}</button><button class="rund" data-tu="vor" aria-label="15 Sekunden vor">+15</button></div><input type="range" min="0" max="1000" aria-label="Stelle im Audio">`;
  p.querySelector('small').textContent = info;
  if (!schiebt) p.querySelector('input').value = player.anteil * 1000;
}
function zeigeStopps() {
  $('#stopps').innerHTML = `<ol>${T.stopps.map((s, i) => `<li class="${zustand.besucht.includes(s.id) ? 'da' : ''}"><button data-stopp="${s.id}"><i class="nr" style="font-style:normal">${zustand.besucht.includes(s.id) ? '✓' : i + 1}</i>${FOTOS[s.id][0] ? `<img src="${FOTOS[s.id][0].datei}" alt="" loading="lazy">` : ''}<span><b>${sicher(s.titel)}</b><small>${sicher(s.unter)}</small></span><em>${toene[s.id] ? minuten(toene[s.id].sekunden) : 'iPhone-<br>Stimme'}</em></button></li>`).join('')}</ol>`;
}
function zeigeDetail(id) {
  const s = nach(id), z = skizze(id), d = $('#detail'), da = zustand.besucht.includes(id);
  d.innerHTML = `<div class="kopf"><div><h1>${sicher(s.titel)}</h1><small>${sicher(s.unter)}</small></div><button data-tu="zu">Schließen</button></div><div class="innen">${FOTOS[id].map(foto).join('') || '<p class="ohne">Für diesen Platz gibt es kein gesichertes freies Foto. Achte auf den bewaldeten Hügel mit der Holztreppe.</p>'}<div class="reihe"><button class="haupt" data-spiel="${id}">Anhören</button><button class="neben" data-zeig="${id}">Auf der Karte</button><button class="neben" data-besucht="${id}">${da ? 'Als offen markieren' : 'Als besucht markieren'}</button></div><h2>Worauf achten</h2><ul>${s.achten.map(a => `<li>${sicher(a)}</li>`).join('')}</ul>${z ? `<h2>Kurz erklärt</h2><figure>${z}</figure>` : ''}<h2>Zum Mitlesen</h2>${s.text.split('\n\n').map(a => `<p>${sicher(a)}</p>`).join('')}<h2>So geht es weiter</h2><p>${sicher(weiter(id))}</p></div>`;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
const foto = f => `<figure class="foto"><b>${sicher(f.art)}</b><img src="${f.datei}" alt="${sicher(f.text)}"><figcaption>${sicher(f.text)}<small>Foto: ${sicher(f.von)}, ${f.lizenz}</small></figcaption></figure>`;
function zeigeTouren() {
  $('#touren').innerHTML = Object.entries(ORTE).map(([ort, name]) => `<h2>${name}</h2>${ort === 'yaxha' ? '<p class="klein">Tempel 216 und die Ostakropolis sind seit Februar 2025 gesperrt. Die Touren sind darauf eingestellt.</p>' : ''}${TOUREN.filter(t => t.ort === ort).map(t => { const b = berechne(t.id), an = zustand.tourId === t.id; return `<article class="${an ? 'an' : ''}"><img src="${FOTOS[{ 'tikal-kurz': 't1', 'tikal-klassik': 't4', 'tikal-komplett': 't5', 'yaxha-kurz': 'yc', 'yaxha-komplett': 'ysee' }[t.id]].at(-1).datei}" alt=""><div><h3>${sicher(t.name)}</h3><p class="daten">${t.dauer} · ${km(b.meter)} · ${b.stopps.length} Stopps${t.empfohlen ? ' · Empfehlung' : ''}</p><p>${sicher(t.kurz)}</p><details><summary>Das wirst du sehen</summary><ol>${b.stopps.map(s => `<li><b>${sicher(s.titel)}:</b> ${sicher(SEHEN[s.id])}</li>`).join('')}</ol></details><button class="${an ? 'neben' : 'haupt'}" data-tour="${t.id}">${an ? 'Zur Karte' : 'Diese Tour wählen'}</button></div></article>`; }).join('')}`).join('') + '<p class="klein">Zeiten mit Audio, Schauen und kurzen Pausen. Du kannst jederzeit wechseln, besuchte Stopps bleiben abgehakt.</p>';
}
function seite(name) {
  for (const s of ['karte', 'stopps', 'touren', 'laden']) $('#' + s).hidden = s !== name;
  for (const b of document.querySelectorAll('nav button')) b.classList.toggle('an', b.dataset.seite === name);
  if (name === 'laden') zeigeLaden();
  if (name === 'touren') zeigeTouren();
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
  const da = STOPPS.filter(s => toene[s.id]), n = da.length, neu = T.stopps.filter(s => toene[s.id]?.aktuell).length, alt = da.filter(s => !toene[s.id].aktuell).length;
  const mb = da.reduce((a, s) => a + toene[s.id].bytes, 0) / 1e6, e = $('#laden');
  const punkt = (ok, t) => `<li class="${ok ? 'ok' : ''}"><i>${ok ? '✓' : '!'}</i><span>${t}</span></li>`;
  const tipp = document.activeElement?.id === 'schluessel' ? $('#schluessel').value : null;
  e.innerHTML = `<div class="version"><div><b>Version ${VERSION}</b><small>vom ${STAND}</small></div><button class="neben" data-tu="neu">Aktualisieren</button></div><p id="neumeldung" role="status">${neuMeldung}</p>
    <h2>Bereit für offline?</h2><ul class="liste">
    ${punkt(INSTALLIERT, INSTALLIERT ? 'App liegt auf dem Home-Bildschirm' : '<b>Zuerst:</b> in Safari auf Teilen tippen, dann „Zum Home-Bildschirm“. Danach die App dort öffnen und erst dann den Ton laden, sonst landet er am falschen Ort.')}
    ${punkt(offline, offline ? 'Karte, Texte und Skizzen sind gespeichert' : 'App-Dateien werden gespeichert. Mit Internet kurz offen lassen, dann neu öffnen.')}
    ${punkt(neu === T.stopps.length, `Ton für „${sicher(T.tour.name)}“: ${neu} von ${T.stopps.length}. Insgesamt ${n} von ${STOPPS.length} Stopps${n ? ` (${mb.toFixed(1).replace('.', ',')} MB)` : ''}.${neu < T.stopps.length ? ' Fehlende liest die iPhone-Stimme vor.' : ''}${alt ? ` ${alt} ${alt === 1 ? 'Datei hat' : 'Dateien haben'} noch den alten Text und ${alt === 1 ? 'wird' : 'werden'} beim Laden ersetzt.` : ''}`)}</ul>
    <p class="klein">Letzter Test: Flugmodus an, App ganz schließen, neu öffnen und einen Stopp abspielen.</p>
    <h2>Gemini-Stimme laden</h2><p>Erstelle auf aistudio.google.com einen API-Schlüssel und füge ihn hier ein. Er bleibt auf diesem Gerät und geht nur an Google.</p>
    <label for="schluessel">API-Schlüssel</label><input id="schluessel" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" value="${sicher(tipp ?? zustand.schluessel)}">
    <label for="stimme">Stimme</label><select id="stimme">${STIMMEN.map(([w, t]) => `<option value="${w}" ${w === zustand.stimme ? 'selected' : ''}>${t}</option>`).join('')}</select>
    <div class="reihe">${laedt ? '<button class="haupt" data-tu="halt">Anhalten</button>' : '<button class="haupt" data-tu="tourladen">Ton für diese Tour laden</button><button class="neben" data-tu="alleladen">Für alle Touren laden</button>'}</div>
    <progress max="${laedt?.length || 1}" value="${laedt ? laedt.filter(s => toene[s.id]?.aktuell).length : 0}" ${laedt ? '' : 'hidden'}></progress><p id="meldung" role="status">${sicher(meldung)}</p>
    <p class="klein">Zwischen den Stopps wartet die App kurz, weil Gemini im Gratis-Tarif nur wenige Anfragen pro Minute erlaubt. Ist das Tageslimit erreicht, lädst du am nächsten Tag die restlichen.</p>
    <h2>Mit anderen teilen</h2><p>Mit deinen Tondateien braucht die andere Person kein Gemini.</p>
    <ol class="schritte"><li>Schick zuerst den Link zur App. Die andere Person legt sie auf ihren Home-Bildschirm und öffnet sie dort.</li><li>Schick dann die Audiodatei, zum Beispiel per AirDrop oder WhatsApp. Die andere Person sichert sie in „Dateien“.</li><li>Sie öffnet in der App „Vorbereiten“, tippt auf „Audios importieren“ und wählt die Datei aus.</li></ol>
    <div class="reihe"><button class="neben" data-tu="link">App-Link teilen</button><button class="haupt" data-tu="paket" ${n ? '' : 'disabled'}>Audios exportieren${n ? ` (${mb.toFixed(0) || 1} MB)` : ''}</button><button class="neben" data-tu="import">Audios importieren</button><input id="dateien" type="file" accept=".zip,application/zip,audio/*,.mp3,.wav" multiple hidden></div><p id="teilmeldung" role="status"></p>
    <h2>Einstellungen</h2><label class="schalter"><input type="checkbox" id="auto" ${zustand.auto ? 'checked' : ''}>Ton beim Ankommen automatisch starten</label><label class="schalter"><input type="checkbox" id="probe" ${probe ? 'checked' : ''}>Probelauf: Standort per Tipp auf die Karte setzen</label>
    <div class="reihe"><button class="neben" data-tu="vonvorn">Alle Stopps wieder öffnen</button><button class="neben" data-tu="tonweg" ${n ? '' : 'disabled'}>Tondateien löschen</button></div>
    <h2>Gut zu wissen</h2><p>Lass die App im Vordergrund und den Bildschirm an, sonst schaltet iOS das GPS ab. Nimm eine Powerbank mit. Unter dichten Bäumen kann der Standort um 20 Meter und mehr danebenliegen. Schilder und Parkpersonal gehen immer vor.</p>
    <p class="klein">Kartendaten © OpenStreetMap-Mitwirkende (ODbL). MP3-Umwandlung: LAME über lamejs (LGPL). Quellen der Texte: Penn Museum (Expedition Magazine), Teobert Maler 1911, Mesoweb, Popol Vuh, Scientific Reports 2020, Wikipedia.</p><details><summary>Fotonachweise</summary><ul class="nachweis">${Object.values(FOTOS).flat().map(f => `<li><a href="${f.seite}" target="_blank" rel="noopener">${sicher(f.text)}</a>: ${sicher(f.von)}, ${f.lizenz}</li>`).join('')}</ul><p class="klein">Alle von Wikimedia Commons, verkleinert und zugeschnitten.</p></details>`;
}
const melden = t => { meldung = t; const m = $('#meldung'); if (m) m.textContent = t; };
let neuMeldung = '';
const neuMelden = t => { neuMeldung = t; const m = $('#neumeldung'); if (m) m.textContent = t; };
async function aktualisiere() {
  neuMelden('Suche nach einer neuen Version …');
  let online;
  try {
    const a = await fetch('dateien.json?t=' + Date.now(), { cache: 'no-store' });
    if (!a.ok) throw 0;
    online = Number(/\d+$/.exec((await a.json()).name)[0]);
  } catch { return neuMelden(`Keine Verbindung. Auf diesem Gerät läuft Version ${VERSION}.`); }
  if (online <= VERSION) return neuMelden(`Du hast die neueste Version (${VERSION}).`);
  if (laedt) return neuMelden(`Version ${online} ist da. Warte, bis der Ton fertig geladen ist, und tippe dann nochmal.`);
  neuMelden(`Version ${online} wird geladen …`);
  player.pause();
  navigator.serviceWorker?.addEventListener('controllerchange', () => location.reload());
  try { const r = await navigator.serviceWorker.getRegistration(); if (!r) throw 0; await r.update(); if (!r.installing && !r.waiting) location.reload(); } catch { return neuMelden('Das hat nicht geklappt. Bitte später nochmal versuchen.'); }
  setTimeout(() => neuMelden(`Version ${online} lädt noch. Falls nichts passiert, schließ die App und öffne sie neu.`), 45000);
}
const pause = ms => new Promise(r => setTimeout(r, ms));
async function ladeTon(welche) {
  if (laedt) return;
  const key = ($('#schluessel').value || '').trim();
  if (!key) return melden('Bitte zuerst den API-Schlüssel einfügen.');
  merke({ schluessel: key });
  navigator.storage?.persist?.().catch(() => {});
  await pruefeToene();
  const offen = welche.filter(s => !toene[s.id]?.aktuell);
  if (!offen.length) return melden('Alles ist schon geladen.');
  laedt = offen; bildschirmAn(); await zeigeLaden();
  let versuche = 0;
  for (let i = 0; i < offen.length && laedt;) {
    const s = offen[i];
    melden(`${i + 1} von ${offen.length}: ${s.titel} wird gesprochen …`);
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
  const fertig = !!laedt; laedt = false; await zeigeLaden(); melden(fertig ? 'Fertig, der Ton ist gespeichert.' : 'Angehalten.');
}
const dateiname = s => `${s.ort === 'yaxha' ? 'Yaxha' : 'Tikal'} ${String(nummer(s)).padStart(2, '0')} ${s.titel}.mp3`;
const teilMelden = t => { const m = $('#teilmeldung'); if (m) m.textContent = t; };
let paket = null; // fertig gepackt, falls iOS einen zweiten Tipp verlangt
async function exportiere() {
  if (!paket) {
    teilMelden('Datei wird gepackt …');
    const dateien = [], info = {};
    for (const s of STOPPS) { const t = await holeTon(s.id); if (t) { const name = dateiname(s); info[name] = { id: s.id, sekunden: t.sekunden, text: t.text }; dateien.push({ name, daten: new Uint8Array(t.daten) }); } }
    dateien.unshift({ name: 'inhalt.json', daten: new TextEncoder().encode(JSON.stringify(info)) });
    paket = new File([packe(dateien)], 'Maya-Guide-Audios.zip', { type: 'application/zip' });
  }
  if (navigator.canShare?.({ files: [paket] })) {
    try { await navigator.share({ files: [paket], title: 'Maya Guide Audios' }); paket = null; teilMelden('Datei weitergegeben.'); }
    catch (e) { if (e.name === 'AbortError') { paket = null; teilMelden(''); } else teilMelden('Die Datei ist fertig. Tippe nochmal auf „Audios exportieren“.'); }
    return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(paket); a.download = paket.name; a.click(); paket = null; teilMelden('Datei gesichert.');
}
async function teileLink() {
  const url = new URL('./', location.href).href;
  if (navigator.share) return navigator.share({ title: 'Maya Guide: Tikal und Yaxhá', url }).catch(() => {});
  await navigator.clipboard?.writeText(url); teilMelden('Link kopiert.');
}
// Stopp zu einem Dateinamen: „Tikal 05 …“, „Yaxha 02 …“ oder nur „05 …“ (dann Tikal)
function stoppZu(name) {
  const m = /(tikal|yaxh[aá])?\s*(\d{1,2})(?!\d)/i.exec(name.normalize('NFC')); if (!m) return null;
  const ort = /yaxh/i.test(m[1] || '') ? 'yaxha' : 'tikal';
  return STOPPS.find(s => s.ort === ort && nummer(s) === Number(m[2]));
}
async function leseEin(dateien) {
  let n = 0; const fehler = [], liste = [], info = {};
  teilMelden('Dateien werden eingelesen …');
  for (const f of dateien) {
    try {
      const b = new Uint8Array(await f.arrayBuffer());
      if (b[0] === 0x50 && b[1] === 0x4b) liste.push(...await entpacke(b.buffer)); else liste.push({ name: f.name, daten: b });
    } catch { fehler.push(f.name); }
  }
  for (const f of liste) if (f.name === 'inhalt.json') try { Object.assign(info, JSON.parse(new TextDecoder().decode(f.daten))); } catch {}
  for (const { name, daten: b } of liste) {
    if (name === 'inhalt.json') continue;
    const s = info[name] ? nach(info[name].id) : stoppZu(name);
    try {
      if (!s) throw 0;
      let daten = b.buffer.byteLength === b.length ? b.buffer : b.slice().buffer, sekunden = Number(info[name]?.sekunden);
      if (b[0] === 82 && b[1] === 73 && b[2] === 70) { let t = ''; for (let i = 0; i < b.length; i += 32766) t += btoa(String.fromCharCode(...b.subarray(i, i + 32766))); ({ daten, sekunden } = await alsMp3({ data: t })); }
      else if (!sekunden) sekunden = await new Promise((ok, nein) => { const a = new Audio(URL.createObjectURL(new Blob([daten], { type: 'audio/mpeg' }))); a.onloadedmetadata = () => ok(Math.round(a.duration)); a.onerror = nein; a.load(); });
      await setzeTon(s.id, { daten, sekunden, text: String(info[name]?.text || '') }); n++;
    } catch { fehler.push(name); }
  }
  paket = null;
  await zeigeLaden(); zeigeStopps();
  teilMelden(`${n} ${n === 1 ? 'Audio' : 'Audios'} importiert.${fehler.length ? ` Nicht erkannt: ${fehler.join(', ')}` : ''}`);
  if (player.stopp && !player.laeuft) player.lade(player.stopp, 0);
}

// ---------------------------------------------------------------- Bedienung
const TUN = {
  neu: aktualisiere,
  start: starteTour,
  ich: () => { startGps(); if (!karte.zuMir()) { hinweis = { text: ort.fehler || 'Standort wird gesucht.' }; zeigeHinweis(); hinweis = null; } },
  alles: () => karte.passend(),
  play: async () => { player.freischalten(); if (player.laeuft) player.pause(); else bereit = await player.spiele() || bereit; zeigeZiel(); },
  zurueck: () => player.springe(-15), vor: () => player.springe(15),
  tempo: () => { const t = [1, 1.2, 1.4, 0.8]; player.tempo(t[(t.indexOf(zustand.tempo) + 1) % t.length]); },
  zu: () => $('#detail').close(),
  tourladen: () => ladeTon(T.stopps), alleladen: () => ladeTon(STOPPS), halt: () => { laedt = false; melden('Hält nach dem aktuellen Stopp an …'); }, paket: exportiere, link: teileLink, import: () => $('#dateien').click(),
  vonvorn: () => { if (!confirm('Alle Stopps wieder als offen markieren?')) return; player.pause(); drin.clear(); merke({ besucht: [], tour: false, sekunde: 0, aktuell: null }); zeige(); karte.male(); teilMelden(''); },
  tonweg: async () => { if (!confirm('Alle Tondateien auf diesem Gerät löschen?')) return; player.pause(); await loescheToene(); await zeigeLaden(); zeigeStopps(); },
};
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.tu) TUN[d.tu]();
  else if (d.seite) seite(d.seite);
  else if (d.tour) zustand.tourId === d.tour ? seite('karte') : nimmTour(d.tour);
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
  if (t.id === 'dateien' && t.files.length) leseEin([...t.files]);
  if (t.id === 'probe') { probe = t.checked; if (!probe) setzeTest(null); zeigeHinweis(); }
  if (t.type === 'range') { schiebt = false; player.zu(t.value / 1000); }
});
document.addEventListener('input', e => { if (e.target.type === 'range') schiebt = true; });

// ---------------------------------------------------------------- Start: letzten Stand wiederherstellen
(async () => {
  if ('serviceWorker' in navigator) {
    const vorher = !!navigator.serviceWorker.controller; // neue Version geladen: einmal neu öffnen, wenn gerade nichts läuft
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (vorher && !player.laeuft && !laedt) location.reload(); });
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  navigator.storage?.persist?.().catch(() => {});
  zeige();
  await pruefeToene();
  if (T.stopps.some(s => s.id === zustand.aktuell)) await player.lade(nach(zustand.aktuell), zustand.sekunde);
  if (zustand.tour) { startGps(); bildschirmAn(); }
  zeige();
  if (!INSTALLIERT && /iPhone|iPad/.test(navigator.userAgent)) seite('laden');
  else if (!zustand.tourId) seite('touren');
})();
