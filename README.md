# Maya Guide: Tikal und Yaxhá

GPS-Audioguide mit fünf Touren als Web-App (PWA). Läuft nach dem ersten Laden komplett offline. Kein Build, der Browser lädt die Dateien direkt.

## Aufs iPhone bringen
1. Seite in Safari öffnen → Teilen → „Zum Home-Bildschirm“.
2. Die App vom Home-Bildschirm öffnen → „Vorbereiten“ → Gemini-Schlüssel eingeben → „Ton für diese Tour laden“. Der Ton wird auf dem Handy in MP3 umgewandelt und gespeichert.
3. Flugmodus an, App schließen, neu öffnen, einen Stopp abspielen.

Ohne Gemini-Ton liest die iPhone-Stimme vor. Der Schlüssel liegt nur auf dem Gerät.

## Aufbau
- `js/stopps.js` Texte, `js/touren.js` Touren, `js/tour.js` Wegsuche, `js/fotos.js` Fotos mit Nachweis, `js/paket.js` ZIP zum Teilen
- `js/karte.js` Karte und Wegenetz (erzeugt von `tools/karte.py`), `js/skizzen.js` Zeichnungen
- `js/standort.js` GPS und Kompass, `js/player.js` Ton, `js/gemini.js` Vertonung und MP3, `js/speicher.js` Speicher
- `sw.js` Offline-Cache. Vor jedem Hochladen `python3 tools/version.py` aufrufen, sonst bekommen installierte Apps die Änderung nicht.

## Audios teilen
„Vorbereiten“ → „Audios exportieren“ erzeugt eine ZIP-Datei. Andere öffnen die App und wählen dort „Audios importieren“. Ein Gemini-Konto ist dafür nicht nötig.

## Rechte
Fotos von Wikimedia Commons unter CC0, CC BY oder CC BY-SA, verkleinert und zugeschnitten. Urheber, Lizenz und Quelle stehen in `js/fotos.js` und in der App.
Kartendaten © OpenStreetMap-Mitwirkende, ODbL. MP3-Umwandlung mit LAME (lamejs, LGPL, `js/vendor/`).
