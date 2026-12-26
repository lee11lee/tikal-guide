// Dauerhafter Speicher: Zustand im localStorage, Tondateien (MP3) in IndexedDB. Beides bleibt ohne Internet erhalten.
const ZUSTAND = 'tikal-zustand';
const START = { aktuell: null, sekunde: 0, besucht: [], tour: false, tourId: null, auto: true, tempo: 1, stimme: 'Charon', schluessel: '', test: null, karte: null };
export const zustand = { ...START, ...lies(), test: null }; // Probelauf gilt nur bis zum Schließen
function lies() { try { return JSON.parse(localStorage.getItem(ZUSTAND)) || {}; } catch { return {}; } }
export function merke(neu = {}) {
  Object.assign(zustand, neu);
  try { localStorage.setItem(ZUSTAND, JSON.stringify(zustand)); } catch {}
}

let db;
const oeffne = () => (db ||= new Promise((ok, fehler) => {
  const a = indexedDB.open('tikal-ton', 1);
  a.onupgradeneeded = () => a.result.createObjectStore('mp3');
  a.onsuccess = () => {
    a.result.onclose = () => { db = null; }; // iOS trennt die Datenbank manchmal im Hintergrund
    ok(a.result);
  };
  a.onerror = () => { db = null; fehler(a.error); };
}));
async function tue(art, arbeit, nochmal = true) {
  try {
    const d = await oeffne();
    return await new Promise((ok, fehler) => {
      const t = d.transaction('mp3', art);
      const a = arbeit(t.objectStore('mp3'));
      t.oncomplete = () => ok(a.result);
      t.onerror = t.onabort = () => fehler(t.error);
    });
  } catch (e) {
    db = null;
    if (nochmal) return tue(art, arbeit, false);
    throw e;
  }
}
// Eintrag: { daten: ArrayBuffer, text: Prüfsumme des Texts, sekunden }
export const holeTon = id => tue('readonly', s => s.get(id));
export const setzeTon = (id, eintrag) => tue('readwrite', s => s.put(eintrag, id));
export const loescheToene = () => tue('readwrite', s => s.clear());
export const tonIds = () => tue('readonly', s => s.getAllKeys());

// Kurze Prüfsumme, um geänderte Texte zu erkennen
export const summe = text => { let h = 5381; for (const c of text) h = ((h * 33) ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
