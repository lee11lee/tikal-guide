// Zeichnet die Karte auf ein Canvas. Ein Finger schiebt, zwei Finger zoomen.
import { T } from './tour.js';
import { ort } from './standort.js';
import { zustand, merke } from './speicher.js';
const F = { wald: '#cfdcc0', wasser: '#a9cbd6', platz: '#e9ecd2', pfad: '#a58f6c', strasse: '#fffaf0', strasseRand: '#c7b893', bau: '#c3b8a3', pyramide: '#a99d87', rand: '#6f6553', route: '#b5361f', fertig: '#8d9a80', ich: '#1769c2', tinte: '#1d2a21' };
export function kartenbild(canvas, beiTipp) {
  const c = canvas.getContext('2d');
  let s = zustand.karte || null, folge = true, heran = false, geplant = false, B = 0, H = 0;
  const auf = p => [(p[0] - s.x) * s.z + B / 2, H / 2 - (p[1] - s.y) * s.z];
  const zurueck = (x, y) => [(x - B / 2) / s.z + s.x, s.y - (y - H / 2) / s.z];
  function passend(punkte = T.etappen.flatMap(e => e.punkte), rand = 40) {
    const x = punkte.map(p => p[0]), y = punkte.map(p => p[1]), l = Math.min(...x), r = Math.max(...x), u = Math.min(...y), o = Math.max(...y);
    s = { x: (l + r) / 2, y: (u + o) / 2, z: Math.min(4, Math.max(0.12, Math.min((B - 2 * rand) / (r - l || 1), (H - 2 * rand) / (o - u || 1)))) };
    male();
  }
  function linie(p, zu) { c.beginPath(); p.forEach((q, i) => { const [x, y] = auf(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (zu) c.closePath(); }
  function male() { if (!geplant) { geplant = true; requestAnimationFrame(() => { geplant = false; zeichne(); }); } }
  function zeichne() {
    if (!B || !s) return;
    const d = devicePixelRatio || 1;
    c.setTransform(d, 0, 0, d, 0, 0);
    c.fillStyle = F.wald; c.fillRect(0, 0, B, H);
    c.lineJoin = c.lineCap = 'round';
    const KARTE = T.karte, stopps = T.stopps;
    c.fillStyle = F.wasser; for (const p of KARTE.wasser) { linie(p, true); c.fill(); }
    c.fillStyle = F.platz; for (const p of KARTE.plaetze) { linie(p, true); c.fill(); }
    c.setLineDash([]); c.strokeStyle = F.pfad; c.lineWidth = Math.max(1, 1.8 * s.z);
    for (const p of KARTE.wege) { linie(p); c.stroke(); }
    for (const [f, w] of [[F.strasseRand, 8], [F.strasse, 5.5]]) { c.strokeStyle = f; c.lineWidth = Math.max(f === F.strasse ? 2 : 3.5, w * s.z); for (const p of KARTE.strassen) { linie(p); c.stroke(); } }
    c.lineWidth = 1; c.strokeStyle = F.rand;
    c.fillStyle = F.bau; for (const p of KARTE.gebaeude) { linie(p, true); c.fill(); c.stroke(); }
    for (const p of KARTE.pyramiden) {
      c.fillStyle = F.pyramide; linie(p, true); c.fill(); c.stroke();
      if (s.z > 0.5) { const m = [0, 1].map(i => p.reduce((a, q) => a + q[i], 0) / p.length); for (const k of [0.7, 0.4]) { linie(p.map(q => q.map((v, i) => m[i] + (v - m[i]) * k)), true); c.stroke(); } }
    }
    // Route: erledigte Etappen blass, nächste kräftig
    const n = naechster();
    T.etappen.forEach((e, i) => {
      const ziel = i < stopps.length ? stopps[i].id : 'ende', fertig = zustand.besucht.includes(ziel), jetzt = i === n;
      c.setLineDash(jetzt ? [] : [2, 7]); c.strokeStyle = fertig ? F.fertig : F.route; c.lineWidth = jetzt ? 5 : 3; c.globalAlpha = jetzt ? 0.9 : 0.75; linie(e.punkte); c.stroke();
    });
    c.setLineDash([]); c.globalAlpha = 1;
    // Nummern
    c.textAlign = 'center'; c.textBaseline = 'middle';
    const gross = s.z > 0.75;
    const e = auf(KARTE.orte.eingang.xy); marke(e, 'E', F.tinte, 11);
    stopps.forEach((st, i) => {
      const p = auf(KARTE.orte[st.id].xy), da = zustand.besucht.includes(st.id), akt = zustand.aktuell === st.id;
      marke(p, String(i + 1), da ? '#5f7358' : F.route, akt ? 15 : gross ? 13 : 10, akt);
      if (s.z > 1.1 || akt) { c.font = '600 13px -apple-system, system-ui, sans-serif'; c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.9)'; c.strokeText(st.titel, p[0], p[1] + 25); c.fillStyle = F.tinte; c.fillText(st.titel, p[0], p[1] + 25); }
    });
    if (T.tour.ort === 'yaxha' && s.z > 0.6) { const [x, y] = auf([418, -492]); c.font = '600 12px -apple-system, system-ui, sans-serif'; c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.9)'; c.strokeText('Tempel 216: gesperrt', x, y); c.fillStyle = '#8c1d0b'; c.fillText('Tempel 216: gesperrt', x, y); }
    if (ort.xy) {
      const [x, y] = auf(ort.xy);
      c.fillStyle = 'rgba(23,105,194,.14)'; c.beginPath(); c.arc(x, y, Math.min(400, (ort.genau || 0) * s.z), 0, 7); c.fill();
      if (ort.kompass != null) { c.save(); c.translate(x, y); c.rotate(ort.kompass * Math.PI / 180); c.fillStyle = 'rgba(23,105,194,.4)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 34, -2.05, -1.09); c.closePath(); c.fill(); c.restore(); }
      c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 10, 0, 7); c.fill(); c.fillStyle = F.ich; c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill();
    }
    // Maßstab
    const m = [10, 20, 50, 100, 200, 500].find(v => v * s.z > 45) || 1000;
    c.fillStyle = F.tinte; c.fillRect(14, H - 22, m * s.z, 3); c.font = '12px -apple-system, system-ui, sans-serif'; c.textAlign = 'left'; c.fillText(m + ' m', 14, H - 32);
    c.textAlign = 'right'; c.font = '10px -apple-system, system-ui, sans-serif'; c.fillText('© OpenStreetMap-Mitwirkende', B - 8, H - 12);
  }
  function marke([x, y], t, f, r, ring) {
    if (ring) { c.fillStyle = 'rgba(181,54,31,.25)'; c.beginPath(); c.arc(x, y, r + 7, 0, 7); c.fill(); }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r + 2, 0, 7); c.fill(); c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.font = `700 ${Math.round(r * 1.1)}px -apple-system, system-ui, sans-serif`; c.fillText(t, x, y + 0.5);
  }
  const naechster = () => { const stopps = T.stopps, i = stopps.findIndex(x => !zustand.besucht.includes(x.id)); return i < 0 ? stopps.length : i; };
  // Gesten
  const finger = new Map(); let bewegt = 0, vorher = null;
  const lage = () => { const p = [...finger.values()], m = [p.reduce((a, q) => a + q[0], 0) / p.length, p.reduce((a, q) => a + q[1], 0) / p.length]; return { m, d: p.length > 1 ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) : 0 }; };
  const xy = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  canvas.addEventListener('pointerdown', e => { if (!finger.size) bewegt = 0; canvas.setPointerCapture(e.pointerId); finger.set(e.pointerId, xy(e)); vorher = lage(); });
  canvas.addEventListener('pointermove', e => {
    if (!finger.has(e.pointerId)) return;
    finger.set(e.pointerId, xy(e));
    const j = lage(); bewegt += Math.hypot(j.m[0] - vorher.m[0], j.m[1] - vorher.m[1]) + Math.abs(j.d - vorher.d);
    if (bewegt > 8) { folge = false; const w = zurueck(...vorher.m); if (j.d && vorher.d) s.z = Math.min(8, Math.max(0.12, s.z * j.d / vorher.d)); s.x = w[0] - (j.m[0] - B / 2) / s.z; s.y = w[1] + (j.m[1] - H / 2) / s.z; male(); }
    vorher = j;
  });
  const ende = e => {
    if (!finger.has(e.pointerId)) return;
    const p = finger.get(e.pointerId); finger.delete(e.pointerId);
    if (finger.size) vorher = lage();
    else if (bewegt <= 8 && e.type === 'pointerup') {
      const t = T.stopps.map(st => [st, Math.hypot(...auf(T.karte.orte[st.id].xy).map((v, i) => v - p[i]))]).sort((a, b) => a[1] - b[1])[0];
      beiTipp(t[1] < 24 ? t[0] : null, zurueck(...p));
    } else merke({ karte: s });
  };
  canvas.addEventListener('pointerup', ende); canvas.addEventListener('pointercancel', ende);
  canvas.addEventListener('wheel', e => { e.preventDefault(); const p = xy(e), w = zurueck(...p); s.z = Math.min(8, Math.max(0.12, s.z * Math.exp(-e.deltaY / 400))); s.x = w[0] - (p[0] - B / 2) / s.z; s.y = w[1] + (p[1] - H / 2) / s.z; folge = false; male(); }, { passive: false });
  new ResizeObserver(() => { const r = canvas.getBoundingClientRect(), d = devicePixelRatio || 1; if (!r.width) return; B = r.width; H = r.height; canvas.width = B * d; canvas.height = H * d; s ? male() : passend(); }).observe(canvas);
  return {
    male, passend, naechster,
    ortNeu() { if (folge && ort.xy && s && Math.hypot(...ort.xy) < 3000) { if (heran) { heran = false; s.z = Math.max(1.4, s.z); } s.x = ort.xy[0]; s.y = ort.xy[1]; } male(); },
    zuMir() { if (!ort.xy) { folge = heran = true; return false; } if (Math.hypot(...ort.xy) > 3000) { passend(); return true; } folge = true; s = { x: ort.xy[0], y: ort.xy[1], z: Math.max(1.4, s?.z || 0) }; male(); return true; },
    zu(id) { folge = false; const p = T.karte.orte[id].xy; s = { x: p[0], y: p[1], z: Math.max(1.6, s?.z || 0) }; male(); },
  };
}
