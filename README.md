# Soundcheck – Dezibel-Messer

Einfache Web-App, die mit dem Handy-Mikrofon den Schallpegel misst und ihn bildlich einordnet (Blätterrauschen bis Flugzeugstart).

**Starten:** https://trees4sure.github.io/soundcheck/

## Als App installieren (PWA)

- **Android / Chrome:** Button „App installieren“ in der App oder Chrome-Menü → „App installieren“.
- **iPhone / Safari:** Teilen → „Zum Home-Bildschirm“.

Der Service Worker (`sw.js`) speichert nur die App-Dateien, damit sie auch offline startet.

## Datenschutz

- Das Mikrofon wird erst nach Tippen auf **Start** und der Freigabe im Browser genutzt.
- Beim Stoppen, Schließen, App-Wechsel oder Sperren des Bildschirms wird das Mikrofon sofort ausgeschaltet.
- Es wird nichts aufgenommen und nichts versendet. Der Ton wird nur im Browser zu einem Pegelwert verrechnet.
- Für den **Verlauf** wird je Messung ein Pegelwert pro Sekunde lokal im Browser gespeichert (localStorage), dazu der Kalibrierwert. Diese Daten verlassen das Gerät nie und lassen sich in der App einzeln oder komplett löschen.

## Verlauf

- Jede Messung ab 3 Sekunden wird automatisch gespeichert (alle 15 Sekunden zwischengesichert).
- Übersicht aller Messungen als Balken (Ø und Max), Detailansicht mit Kurve und Zeit über 85 dB.
- Export als CSV (Semikolon-getrennt, für Excel): einzelne Messung oder alle.
- Hinweis: Da das Mikrofon beim Sperren des Bildschirms ausgeht, muss der Bildschirm für lange Messungen an bleiben.

## Hinweis

Handy-Mikrofone sind nicht geeicht. Die Werte sind Richtwerte (ungewichtet); mit dem Kalibrier-Regler lassen sie sich an ein echtes Messgerät angleichen.
