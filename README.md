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
- Es wird nichts aufgenommen, gespeichert oder versendet. Der Ton wird nur im Browser zu einem Pegelwert verrechnet.
- Lokal im Browser gespeichert wird nur der Kalibrierwert.

## Hinweis

Handy-Mikrofone sind nicht geeicht. Die Werte sind Richtwerte (ungewichtet); mit dem Kalibrier-Regler lassen sie sich an ein echtes Messgerät angleichen.
