# Tikal Guide

GPS-Audioguide für Tikal als Web-App (PWA). Läuft nach dem ersten Laden komplett offline. Kein Build, der Browser lädt die Dateien direkt.

## Aufs iPhone bringen
1. Seite in Safari öffnen → Teilen → „Zum Home-Bildschirm“.
2. Die App vom Home-Bildschirm öffnen → „Vorbereiten“ → Gemini-Schlüssel eingeben → „Alle laden“. Der Ton wird auf dem Handy in MP3 umgewandelt und gespeichert.
3. Flugmodus an, App schließen, neu öffnen, einen Stopp abspielen.

Ohne Gemini-Ton liest die iPhone-Stimme vor. Der Schlüssel liegt nur auf dem Gerät.

## Aufbau
- `js/stopps.js` Texte, `js/karte.js` Karte und Route (erzeugt von `tools/karte.py`), `js/skizzen.js` Zeichnungen
- `js/standort.js` GPS und Kompass, `js/player.js` Ton, `js/gemini.js` Vertonung und MP3, `js/speicher.js` Speicher
- `sw.js` Offline-Cache. Bei Änderungen die Versionsnummer in `sw.js` **und** `dateien.json` hochzählen.

## Rechte
Kartendaten © OpenStreetMap-Mitwirkende, ODbL. MP3-Umwandlung mit LAME (lamejs, LGPL, `js/vendor/`).
