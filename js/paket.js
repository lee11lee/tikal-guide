// Alle Tondateien in einer einzigen ZIP-Datei, zum Weitergeben an andere. Ohne Kompression, MP3 ist schon klein.
const TAB = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = TAB[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
export function packe(dateien) { // [{ name, daten: Uint8Array }] → Blob
  const teile = [], liste = []; let ort = 0;
  for (const { name, daten } of dateien) {
    const n = new TextEncoder().encode(name), c = crc(daten);
    const kopf = (zentral) => { const v = new DataView(new ArrayBuffer(zentral ? 46 : 30)), o = zentral ? 2 : 0; v.setUint32(0, zentral ? 0x02014b50 : 0x04034b50, true); if (zentral) v.setUint16(4, 20, true); v.setUint16(4 + o, 20, true); v.setUint16(6 + o, 0x800, true); v.setUint16(12 + o, 0x5c21, true); v.setUint32(14 + o, c, true); v.setUint32(18 + o, daten.length, true); v.setUint32(22 + o, daten.length, true); v.setUint16(26 + o, n.length, true); if (zentral) v.setUint32(42, ort, true); return v.buffer; };
    teile.push(kopf(false), n, daten); liste.push(kopf(true), n);
    ort += 30 + n.length + daten.length;
  }
  const lang = liste.reduce((s, x) => s + x.byteLength, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, dateien.length, true); e.setUint16(10, dateien.length, true); e.setUint32(12, lang, true); e.setUint32(16, ort, true);
  return new Blob([...teile, ...liste, e.buffer], { type: 'application/zip' });
}
export async function entpacke(puffer) { // auch für ZIPs, die iOS oder ein Computer neu gepackt hat
  const b = new Uint8Array(puffer), v = new DataView(puffer), aus = [];
  let e = b.length - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('Das ist keine vollständige ZIP-Datei.');
  for (let i = v.getUint16(e + 10, true), p = v.getUint32(e + 16, true); i > 0; i--) {
    const art = v.getUint16(p + 10, true), n = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), ex = v.getUint16(p + 30, true), ko = v.getUint16(p + 32, true), o = v.getUint32(p + 42, true);
    const name = new TextDecoder().decode(b.subarray(p + 46, p + 46 + nl)), von = o + 30 + v.getUint16(o + 26, true) + v.getUint16(o + 28, true);
    let daten = b.slice(von, von + n);
    if (art === 8) daten = new Uint8Array(await new Response(new Blob([daten]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    if (!name.endsWith('/') && !name.startsWith('__MACOSX')) aus.push({ name: name.split('/').pop(), daten });
    p += 46 + nl + ex + ko;
  }
  return aus;
}
