// GPS und Kompass. Koordinaten in Metern wie in karte.js. Nach dem Zurückkehren in die App wird GPS neu gestartet.
import { T } from './tour.js';
import { zustand } from './speicher.js';
export const inMeter = (lat, lon) => [(lon - T.karte.lon0) * T.karte.mx, (lat - T.karte.lat0) * T.karte.my];
let zuletzt = null; // echte Koordinaten, damit ein Wechsel zwischen Tikal und Yaxhá sofort stimmt
export function ortWechsel() { if (zuletzt && !zustand.test) ort.xy = inMeter(...zuletzt); else if (!zustand.test) ort.xy = null; melde(); }
export const abstand = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const richtung = (a, b) => (Math.atan2(b[0] - a[0], b[1] - a[1]) * 180 / Math.PI + 360) % 360;
export const himmel = g => ['Norden', 'Nordosten', 'Osten', 'Südosten', 'Süden', 'Südwesten', 'Westen', 'Nordwesten'][Math.round(g / 45) % 8];
export const ort = { xy: null, genau: null, zeit: 0, kompass: null, fehler: null };
let id = null, an = false, melde = () => {};
export function beiOrt(f) { melde = f; }
export function startGps() {
  an = true;
  if (zustand.test) { setzeTest(zustand.test); return; }
  if (!navigator.geolocation) { ort.fehler = 'GPS wird nicht unterstützt'; return melde(); }
  if (id !== null) navigator.geolocation.clearWatch(id);
  id = navigator.geolocation.watchPosition(p => {
    if (zustand.test) return;
    zuletzt = [p.coords.latitude, p.coords.longitude];
    Object.assign(ort, { xy: inMeter(...zuletzt), genau: p.coords.accuracy, zeit: Date.now(), fehler: null });
    melde();
  }, e => {
    ort.fehler = e.code === 1 ? 'Standort nicht erlaubt. iPhone: Einstellungen → Datenschutz → Ortungsdienste → Safari-Websites → „Beim Verwenden“.' : 'Suche GPS-Signal …';
    melde();
  }, { enableHighAccuracy: true, maximumAge: 2000, timeout: 20000 });
}
export function setzeTest(xy) {
  zustand.test = xy;
  Object.assign(ort, xy ? { xy, genau: 5, zeit: Date.now(), fehler: null } : { xy: null, genau: null });
  if (!xy && an) startGps();
  melde();
}
let kompassAn = false;
export async function startKompass() { // iOS fragt nach, das geht nur aus einem Tipp heraus
  if (kompassAn) return;
  try { if (window.DeviceOrientationEvent?.requestPermission && await DeviceOrientationEvent.requestPermission() !== 'granted') return; } catch { return; }
  kompassAn = true;
  let t = 0;
  const h = e => {
    const g = e.webkitCompassHeading ?? (e.absolute && e.alpha != null ? 360 - e.alpha : null);
    if (g == null || Date.now() - t < 150) return;
    t = Date.now(); ort.kompass = g; melde('kompass');
  };
  addEventListener('ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation', h);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && an) startGps(); });
