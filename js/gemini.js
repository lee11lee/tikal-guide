// Vertont Texte mit Gemini (Anfrage wie in der Fitness-App) und wandelt das Ergebnis auf dem Handy in MP3 um.
const API = 'https://generativelanguage.googleapis.com/v1beta';
const WEGE = [
  { api: 'interactions', model: 'gemini-3.8-flash-tts' },
  { api: 'interactions', model: 'gemini-3.8-flash-lite-tts' },
  { api: 'generate', model: 'gemini-3.1-flash-tts-preview' },
];
export const STIMMEN = [['Charon', 'Charon – männlich, ruhig'], ['Orus', 'Orus – männlich, fest'], ['Puck', 'Puck – männlich, munter'], ['Kore', 'Kore – weiblich, klar'], ['Aoede', 'Aoede – weiblich, locker'], ['Leda', 'Leda – weiblich, jung']];

function anfrage({ api, model }, text, stimme) {
  if (api === 'interactions') return { url: `${API}/interactions`, body: { model, input: [{ type: 'user_input', content: [{ type: 'text', text }] }], response_format: { type: 'audio' }, generation_config: { speech_config: [{ voice: stimme }] } } };
  return { url: `${API}/models/${model}:generateContent`, body: { contents: [{ parts: [{ text }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: stimme } } } } } };
}

export class Kontingent extends Error {}
// Liefert { daten: ArrayBuffer (MP3), sekunden }. Ist ein Modell für heute aufgebraucht, kommt das nächste dran.
export async function vertone(text, stimme, schluessel) {
  let fehler;
  for (const weg of WEGE) {
    const { url, body } = anfrage(weg, text, stimme);
    let antwort, json;
    try {
      antwort = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': schluessel }, body: JSON.stringify(body) });
      json = await antwort.json().catch(() => null);
    } catch { throw new Error('Keine Verbindung. Bitte im WLAN nochmal versuchen.'); }
    const meldung = json?.error?.message || '';
    if ([401, 403].includes(antwort.status) || /API key/i.test(meldung)) throw new Error('Gemini nimmt den Schlüssel nicht an. Bitte prüfen.');
    if (antwort.status === 429) { fehler = new Kontingent('Gemini-Limit erreicht'); continue; }
    if (!antwort.ok) { fehler = new Error(`Gemini meldet Fehler ${antwort.status}`); continue; }
    const ton = findeTon(json);
    if (ton) return alsMp3(ton);
    fehler = new Error('Gemini hat keinen Ton geliefert');
  }
  throw fehler;
}

const typ = x => x.mimeType || x.mime_type || '';
function findeTon(x) {
  if (!x || typeof x !== 'object') return null;
  const passt = typeof x.data === 'string' && x.data.length > 200 && (/audio/i.test(typ(x) || x.type) || x.data.startsWith('UklGR'));
  return passt ? x : Object.values(x).map(findeTon).filter(Boolean).pop() || null;
}

// WAV oder rohe Tonwerte (16 Bit, mono) → Int16Array und Abtastrate
export function tonwerte({ data, ...rest }) {
  const b = Uint8Array.from(atob(data), c => c.charCodeAt(0));
  let rate = Number(/rate=(\d+)/.exec(typ(rest))?.[1]) || 24000, von = 0, bis = b.length;
  if (data.startsWith('UklGR')) {
    const v = new DataView(b.buffer);
    for (let o = 12; o + 8 <= b.length;) {
      const id = String.fromCharCode(...b.subarray(o, o + 4)), n = v.getUint32(o + 4, true);
      if (id === 'fmt ') rate = v.getUint32(o + 12, true);
      if (id === 'data') { von = o + 8; bis = Math.min(b.length, von + n); break; }
      o += 8 + n + (n & 1);
    }
  }
  return { werte: new Int16Array(b.slice(von, bis - ((bis - von) & 1)).buffer), rate };
}

export async function alsMp3(ton) {
  const { werte, rate } = tonwerte(ton);
  const { Mp3Encoder } = await import('./vendor/lamejs.js');
  let spitze = 1;
  for (const w of werte) spitze = Math.max(spitze, Math.abs(w));
  const lauter = Math.min(4, 31000 / spitze);
  for (let i = 0; i < werte.length; i++) werte[i] = werte[i] * lauter;
  const enc = new Mp3Encoder(1, rate, 64), teile = [];
  for (let i = 0; i < werte.length; i += 1152) {
    const t = enc.encodeBuffer(werte.subarray(i, i + 1152));
    if (t.length) teile.push(new Uint8Array(t));
    if (i % (1152 * 200) === 0) await new Promise(r => setTimeout(r)); // Oberfläche bleibt bedienbar
  }
  teile.push(new Uint8Array(enc.flush()));
  return { daten: await new Blob(teile).arrayBuffer(), sekunden: Math.round(werte.length / rate) };
}
