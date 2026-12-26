// Auswählbare Touren. Reihenfolge der Stopps = Laufrichtung, Strecke und Etappen rechnet tour.js aus dem Wegenetz.
export const TOUREN = [
{ id: 'tikal-kurz', ort: 'tikal', name: 'Kurz und königlich', dauer: 'etwa 2 Stunden', stopps: ['ceiba', 'plaza', 't1', 't2', 'nord', 'zentral'],
  kurz: 'Das Herz von Tikal ohne Umwege: der große Platz mit den beiden berühmtesten Tempeln, die Gräber der Könige und ihr Palast. Ideal bei Hitze, mit wenig Zeit oder müden Beinen.' },
{ id: 'tikal-klassik', ort: 'tikal', name: 'Der Klassiker', dauer: 'etwa 3 Stunden', stopps: ['ceiba', 'plaza', 't1', 't2', 'nord', 't3', 't4', 'mundo'], empfohlen: true,
  kurz: 'Alles, was man in Tikal gesehen haben sollte: der große Platz, der Blick über den Dschungel von Tempel IV (die Star-Wars-Kulisse) und die uralte Pyramide von Mundo Perdido.' },
{ id: 'tikal-komplett', ort: 'tikal', name: 'Die ganze Stadt', dauer: 'etwa 4 bis 5 Stunden', stopps: ['ceiba', 'q', 'r', 'plaza', 't1', 't2', 'nord', 'zentral', 't3', 'n', 't4', 'mundo', 'sieben', 't5', 'g'],
  kurz: 'Die große Runde mit allen 15 Stopps. Dazu kommen Zwillingspyramiden, Ballspielplätze, Tempel V und der ruhige Palast der Rillen. Früh starten und viel Wasser mitnehmen.' },
{ id: 'yaxha-kurz', ort: 'yaxha', name: 'Kurz bis zum Sonnenuntergang', dauer: 'etwa 1½ Stunden', stopps: ['yc', 'yb', 'yball', 'yn', 'yf'], empfohlen: true,
  kurz: 'Die schönsten Plätze von Yaxhá und zum Schluss die Pyramide mit Blick über See und Wald. Starte etwa zwei Stunden vor Sonnenuntergang.' },
{ id: 'yaxha-komplett', ort: 'yaxha', name: 'Ganz Yaxhá mit See', dauer: 'etwa 2½ bis 3 Stunden', stopps: ['yc', 'yb', 'ya', 'yball', 'yn', 'ym', 'ysee', 'yf'],
  kurz: 'Alle acht Stopps: zusätzlich die Zwillingspyramiden, der stille Platz der Schatten und der alte Damm hinunter zum See mit den Krokodilen. Das Finale ist wieder der Sonnenuntergang.' },
];
// Was in der Übersicht zu jedem Stopp steht
export const SEHEN = {
  ceiba: 'Den heiligen Baum der Maya und den Auftakt der Geschichte', q: 'Eine restaurierte Zwillingspyramide und einen König ohne Gesicht', r: 'Pyramiden, die der Dschungel zurückgeholt hat', plaza: 'Den großen Platz, das Herz der Stadt', t1: 'Das Wahrzeichen von Tikal und die Geschichte eines versteckten Grabes', t2: 'Den Tempel für Frau Zwölf Papageienfedern', nord: 'Königsgräber und ein riesiges Maskengesicht', zentral: 'Den Palast mit seinen dunklen Räumen und Innenhöfen', t3: 'Einen Tempel, der aus dem Wald ragt, und das Ende der Stadt', n: 'Den Altar mit dem Knochenhaufen, oft auch Brüllaffen', t4: 'Den höchsten Tempel und den Blick aus Star Wars', mundo: 'Eine der ältesten Pyramiden und einen Kalender aus Stein', sieben: 'Sieben kleine Tempel und drei Ballspielplätze', t5: 'Die schönste Fassade mit dem kleinsten Raum', g: 'Ein ruhiges Luxuswohnhaus im Wald',
  yc: 'Die erste Pyramide, Teil eines Sonnenkalenders', yb: 'Den Krieger mit den runden Augen und den gesperrten Tempel 216 von unten', ya: 'Zwillingspyramiden, die nie ganz fertig wurden', yball: 'Das Ballspielfeld direkt am Palast', yn: 'Drei Pyramiden rund um einen engen Platz', ym: 'Den stillen Platz der Schatten', ysee: 'Den alten Hafendamm und den See', yf: 'Den besten offenen Aussichtspunkt für den Sonnenuntergang',
};
