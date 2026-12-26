// Fotos zum Wiedererkennen. Alle von Wikimedia Commons, frei lizenziert, verkleinert und zugeschnitten.
const C = { sb3: ['Simon Burchell', 'CC BY-SA 3.0'], sb4: ['Simon Burchell', 'CC BY-SA 4.0'], gw: ['Greg Willis', 'CC BY-SA 2.0'], aj: ['Adam Jones', 'CC BY-SA 2.0'], gt: ['Gary Todd', 'CC0'], lp: ['Leon petrosyan', 'CC BY-SA 4.0'] };
const f = (datei, text, quelle, name, art = 'Hier stehst du richtig') => ({ datei: `fotos/${datei}.jpg`, text, von: quelle[0], lizenz: quelle[1], seite: 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(name.replace(/ /g, '_')), art });
export const FOTOS = {
  ceiba: [f('ceiba', 'Die Ceiba von unten: weit ausladende Äste, dicht mit Pflanzen bewachsen', C.gt, 'Tikal Ceiba Tree National Tree of Guatemala & Axis Mundi of Maya (9791188286).jpg')],
  q: [f('q', 'Glatte Stelen mit runden Altären, rechts die Stufen der Pyramide', C.sb3, 'Tikal Complex Q stelae.jpg')],
  r: [f('r', 'Schild „Complejo R“, Steine im Wald und bewachsene Hügel', C.sb4, 'Tikal Group R, 2022, 01.jpg')],
  plaza: [f('plaza', 'Tempel I vom kleinen Ballspielplatz aus, am Rand des großen Platzes', C.aj, 'Gran Plaza with Temple I - Tikal Archaeological Site - Peten - Guatemala (15684347430).jpg')],
  t1: [f('t1', 'Tempel I: schmal, steil, eine Treppe in der Mitte', C.gw, 'Grand Plaza - Temple I (3266805223).jpg')],
  t2: [f('t2', 'Tempel II: breiter und niedriger, mit drei großen Stufen', C.aj, 'Temple II - Gran Plaza - Tikal Archaeological Site - Peten - Guatemala (15871470705).jpg')],
  nord: [f('nord', 'Blick von Tempel II: viele Bauten auf einer Terrasse, davor Stelen', C.gt, 'Tikal North Acropolis from Temple II (9791197705).jpg'), f('nord2', 'Diese Maske findest du unter einem Schutzdach', ['Tikalphotos', 'CC0'], 'Tikal Mask Temple 33.jpg', 'Danach suchen')],
  zentral: [f('zentral', 'Höfe, Treppen und Mauern des Palasts (Infrarotfoto, deshalb schwarz-weiß)', C.gw, 'Central Acropolis - Court 6 (3267624004).jpg')],
  t3: [f('t3', 'Vom Weg aus siehst du nur den hellen Dachkamm über den Bäumen', C.sb3, 'Tikal Temple III roof comb 1.jpg')],
  n: [f('n', 'Bewachsener Pyramidenhügel mit Stele und Altar am Weg', C.sb3, 'Tikal Group N east pyramid.jpg'), f('n2', 'Altar 5: der runde Stein mit den zwei Männern', C.gt, 'Tikal Altar V (9791248374).jpg', 'Danach suchen')],
  t4: [f('t4', 'Tempel IV von unten: breite Stufen, dann Wald, ganz oben der Kamm', C.sb4, 'Tikal Temple IV, 2022 01.jpg'), f('t4b', 'Der Blick von oben: links Tempel I, rechts Tempel II', C.gw, 'Temples I & II from Temple IV (3267626478).jpg', 'Von oben')],
  mundo: [f('mundo', 'Die breite, oben flache Pyramide von Mundo Perdido', C.sb3, 'Mundo Perdido pyramid 5C-54, Tikal.jpg')],
  sieben: [f('sieben', 'Kleine Tempel in einer Reihe hinter Bäumen (Aufnahme während der Restaurierung)', C.sb3, 'Tikal Plaza of the Seven Temples.jpg')],
  t5: [f('t5', 'Tempel V mit seiner riesigen Treppe. Die Holzleiter links ist heute geschlossen', ['mtsrs', 'CC BY 2.0'], 'Tikal Temple V.jpg')],
  g: [f('g', 'Mauern und Räume des Palasts mitten im Wald', C.gt, 'Tikal Group G (9791142055).jpg')],
  yc: [f('yc', 'Die erste Pyramide, kurz nach dem Eingang', ['Lucía García González', 'CC0'], 'Complejo de Yaxhá.jpg')],
  yb: [f('yb', 'Hang an der Plaza B mit Ruinen unter Schutzdächern', C.lp, 'Ruins on the Plaza B (Plaza de las Columnas).jpg'), f('yb2', 'Tempel 216, zurzeit gesperrt (Aufnahme von 2002)', C.gt, 'Yaxha Great Temple (9791398744).jpg', 'Oben auf dem Hügel')],
  ya: [f('ya', 'So sehen Pyramiden in Yaxhá aus, die nicht ausgegraben sind (Beispiel, nicht genau dieser Platz)', C.aj, 'Overgrown Pyramid - Yaxha - Peten - Guatemala (15258059954).jpg', 'Zum Vergleich')],
  yball: [f('yball', 'Zwei schräge Mauern, dahinter der Palast mit seinen Türen', C.aj, 'Panorama of Palace Ball Court - Yaxha - Peten - Guatemala (15693009020).jpg')],
  yn: [f('yn', 'Eine der drei Pyramiden der Nordakropolis', C.aj, 'Northern Acropolis - Yaxha - Peten - Guatemala (15878345941).jpg')],
  ym: [f('ym', 'Der Platz der Schatten mit seinen drei Pyramiden', C.aj, 'Panorama of Plaza of the Shadows - Yaxha - Peten - Guatemala (15693003680).jpg')],
  ysee: [f('ysee', 'Das Ufer der Laguna Yaxhá', C.aj, 'Shore of Yaxha Lagoon - Yaxha - Peten - Guatemala (15694285169).jpg')],
  yf: [],
};
