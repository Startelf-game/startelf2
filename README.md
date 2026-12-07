# STARTELF 2 – Manager Legacy / Build 0.1

Eigenständiger Browser-Prototyp mit lokalem Managerprofil und mehreren Karrieren. Keine Verbindung zu Startelf 1 oder zu einem Backend. Keine echten Käufe.

## Start

- Für den lokalen Desktop-Test die separate HTML-Datei öffnen; falls der Browser lokale Speicherung blockiert, über einen lokalen HTTP-Server starten.
- Für diese PWA-Version alle Dateien unverändert in das Stammverzeichnis eines neuen statischen Webprojekts legen und über HTTPS ausliefern. Beispiel: separates GitHub-Repository mit eigenem Pages-Projekt. Die PWA nutzt relative Pfade.
- Für lokale Entwicklung: `python -m http.server 8080` in diesem Ordner und im Browser `http://localhost:8080` aufrufen.
- Smartphone: HTTPS-Adresse öffnen und über den Browser zum Startbildschirm hinzufügen, sofern unterstützt.

## Umfang

- Responsives Hauptmenü und Manager-Hub, permanente lokale XP/Coins, Sammlungen und Karrierearchiv.
- Fiktive Alpenliga (10 Teams, 18 Spieltage pro Saison), Spielerentwicklung, Teamaufstellung, Transfermarkt, kurze Ereignisse, statischer taktischer 2D-Ticker, Spielgeschwindigkeit, Wechsel und sofortige Simulation.
- Lokale Datenspeicherung unter `startelf2.manager.v1`, JSON-Export/Import.
- Shop nur mit erspielten Coins; visuelle Stilvarianten als Platzhalter für späteren vollwertigen Charaktereditor.

## Grenzen

Kein echtes Online-Konto, keine Cloud-Synchronisierung, keine Servervalidierung, keine realen Lizenzen, keine kommerzielle Infrastruktur. Eine Testliga, vereinfachte Simulation, keine Auf-/Abstiege oder internationalen Wettbewerbe. Speicherung und Offline-Installierbarkeit hängen vom Browser und Hosting ab.

## Tests

JS-Syntax sowie Chromium-UI- und Simulationsfluss (18 Spieltage, zweite Karriere, Entscheidungen, Wechsel, Taktik, Coins/Shop, Wiederherstellung aus serialisierten Daten, Desktop- und Mobilansicht). Die Testumgebung blockierte direkte Datei-/localhost-Navigation; der Browsertest verwendete eingebettetes HTML mit einem localStorage-Testadapter. PWA-Installation und echter lokaler Speicher sind noch auf Zielgeräten zu prüfen.

## GitHub Pages

Das Repository bleibt privat. Wenn das GitHub-Abo Pages aus privaten Repositories erlaubt, kann ein berechtigter Nutzer unter Settings > Pages > Deploy from a branch > main / (root) aktivieren. Vor Freigabe prüfen, ob die Spielseite öffentlich sein darf. Die Spielstände sind lokal; keine sensiblen Daten im Quellcode speichern. Kein Echtgeldbetrieb.
