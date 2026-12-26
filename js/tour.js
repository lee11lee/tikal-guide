// Aktuelle Tour: Karte, Stopps und Etappen. Der kürzeste Weg wird im Wegenetz gesucht (Dijkstra).
import { KARTEN } from './karte.js';
import { STOPPS } from './stopps.js';
import { TOUREN } from './touren.js';
export const nach = id => STOPPS.find(s => s.id === id);
export const ORTE = { tikal: 'Tikal', yaxha: 'Yaxhá' };
export const nummer = s => STOPPS.filter(x => x.ort === s.ort).indexOf(s) + 1; // feste Nummer am Ort, für Dateinamen
export const T = { tour: null, karte: null, stopps: [], etappen: [], meter: 0 };
const weit = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

function andocken(netz, p) { // nächster Punkt auf irgendeinem Wegstück
  let best = null;
  for (const [i, j] of netz.kanten) {
    const a = netz.punkte[i], b = netz.punkte[j], l = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1;
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / l)), q = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])], d = weit(p, q);
    if (!best || d < best.d) best = { d, q, i, j };
  }
  return best;
}
export function weg(karte, von, bis) {
  const n = karte.netz, a = andocken(n, von), b = andocken(n, bis);
  if ((a.i === b.i && a.j === b.j)) return [von, a.q, b.q, bis];
  const nb = n.nachbarn ||= n.kanten.reduce((m, [i, j]) => { const d = weit(n.punkte[i], n.punkte[j]); (m[i] ||= []).push([j, d]); (m[j] ||= []).push([i, d]); return m; }, []);
  const D = new Array(n.punkte.length).fill(Infinity), V = [], offen = new Set();
  for (const k of [a.i, a.j]) { D[k] = weit(a.q, n.punkte[k]); offen.add(k); }
  while (offen.size) {
    let k = null; for (const x of offen) if (k === null || D[x] < D[k]) k = x;
    offen.delete(k);
    for (const [m, d] of nb[k]) if (D[k] + d < D[m]) { D[m] = D[k] + d; V[m] = k; offen.add(m); }
  }
  let k = D[b.i] + weit(n.punkte[b.i], b.q) < D[b.j] + weit(n.punkte[b.j], b.q) ? b.i : b.j;
  const r = [b.q, bis]; for (; k !== undefined; k = V[k]) r.unshift(n.punkte[k]);
  return [von, a.q, ...r];
}
const laenge = p => p.slice(1).reduce((s, q, i) => s + weit(p[i], q), 0);
const fertig = {};
export function berechne(id) {
  if (fertig[id]) return fertig[id];
  const tour = TOUREN.find(t => t.id === id), karte = KARTEN[tour.ort], ids = ['eingang', ...tour.stopps, 'eingang'];
  const etappen = ids.slice(1).map((n, i) => { const punkte = weg(karte, karte.orte[ids[i]].xy, karte.orte[n].xy); return { punkte, meter: Math.round(laenge(punkte)) }; });
  return fertig[id] = { tour, karte, stopps: tour.stopps.map(nach), etappen, meter: etappen.reduce((s, e) => s + e.meter, 0) };
}
export const waehle = id => Object.assign(T, berechne(TOUREN.some(t => t.id === id) ? id : 'tikal-klassik'));
export const km = m => (m / 1000).toFixed(1).replace('.', ',') + ' km';
