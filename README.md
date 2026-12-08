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


## Build 0.2 – Fußballwelt und lokale Kaderpakete

- 20 reale Ligen, 396 Vereinsnamen, 11 Länder aus Startelf 1 (historischer Stand 2025/26 bzw. 2025). Zusätzlich bleibt die bisherige fiktive Alpenliga mit stabilen IDs 0–9 erhalten.
- Quellen: https://github.com/Startelf-game/startelf-game.github.io/blob/main/world-data.js und world-data-extra.js, rating-data.js (OpenFootball public domain); Vereinsstärken sind Schätzungen aus dem alten Weltmodell, keine EAFC-Ratings.
- Jedes neue Karriereprofil nutzt nur seine eigene Liga mit Hin- und Rückrunde. Auf-/Abstiege, Pokale und dynamische Kaderentwicklung der KI-Vereine folgen separat.
- Spieler-Datenpakete: im Karrierestart oder Einstellungen eine berechtigt nutzbare CSV/JSON lokal importieren. CSV-Beispiel: club_name,short_name,player_positions,overall,potential,age,sofifa_id,value_eur,wage_eur. JSON: Array von Spielerobjekten oder {"players":[...]}. Original-OVR und Potenzial werden übernommen; fehlende Potenziale bleiben beim OVR, fehlende Vertrags- und Finanzwerte werden geschätzt. Unvollständige Kader (<11, kein Torwart oder <10 Feldspieler) bleiben simuliert. Datenpaket bleibt im Browser; keine Serverübertragung, kein EA-/SoFIFA-Datensatz in GitHub. Ein neues Datenpaket ändert bestehende Karrieren nicht; die alte Paketdatei kann erneut importiert werden, aber bestehende Karriereverknüpfungen bleiben an ihre ursprüngliche Paket-ID gebunden. Importierte Startkader sind in der Ligatabelle anklickbar, für KI-Vereine nicht voll dynamisch simuliert. Transfermarkt nutzt geeignete importierte Spieler und bei Bedarf klar gekennzeichnete simulierte Spieler.
- SoFIFA API: https://sofifa.com/document (nichtkommerziell, weitere Anforderungen). EA-Daten und Vereinsrechte vor kommerzieller Nutzung klären.
- Tests: JavaScript-Kompilierung, 21 Ligaspielpläne, CSV-Zuordnung und Dubletten, importierter Testkader, vier komplette Saisonen (AT 22, ENG 46, ARG 58, Demo 18), Saisonwechsel und Speicherformat mittels JS-Testadapter. Keine echte Geräte-/Browser-Installation getestet.


## Build 0.3 – Wappen und Porträts

Alle 396 regulären Vereine nutzen die Wappenzuordnung aus Startelf 1, vier Reserveteams das Stammvereinswappen. Bilder werden extern geladen; Rechte sind vor kommerzieller Verwendung zu klären. Spielerimporte unterstützen player_face_url und zeigen kleine Fotos in Kader, Startelf, Bank, Wechseln und Transfers. Fehlende Bilder erhalten eine neutrale Silhouette. Optionales lokales FC26-Paket aus https://github.com/ismailoksuz/EAFC26-DataHub/blob/8724af5803a787c9c262eee2ac8f942651b0e4b9/data/players.csv (Rovnez/Kaggle; 19.09.2025; Community-Export, keine offizielle EA-Datei). Nicht im Repository enthalten; keine erneute Verteilung der Rohdaten durch Startelf. Generische brasilianische Kader aus dieser Quelle werden ausgelassen. Fehlende Kader bleiben simuliert, bestehende Karrieren unverändert. Datenpaket wird lokal per IndexedDB oder localStorage gespeichert. Foto-URLs sind keine Garantie für abrufbare oder kommerziell nutzbare Bilder. Tests: 396/396 crest mappings; crest HTML; safe photo URLs; source CSV sample mapped with photo URLs; photo preserved in imported career; lineup portrait rendering; competition crest rendering; save compatibility. Vollständiger Browserdownload und Darstellung auf Zielgeräten noch zu prüfen.


## Build 0.4 – Jugendakademie

Eigenständige Akademie je Karriere unter Verein. Zehn generierte Nachwuchstalente (15–17 Jahre) sofort und alle sechs simulierten Monate; 12 Monate pro vollständiger Ligaspielzeit. Ausgewählte Talente bleiben dauerhaft, nicht ausgewählte Kandidaten verfallen beim nächsten Intake. Monatliches Wachstum abhängig von Alter, Potenzial und Vereinsstärke; Teilattribute und individueller Trainingsfokus. Kostenlose dauerhafte Beförderung zwischen Profispielen in den Profikader mit 36-Monats-Vertrag, Identität und Fortschritt bleiben erhalten. Akademieverlauf, Entlassung und Absolventenliste. Bestehende Karrieren erhalten beim nächsten Öffnen die erste Talentsichtung. Generierte Spieler nutzen neutrale Silhouetten. Manager-XP einmalig bei Beförderung und bestehender 10-Einsätze-Meilenstein. Keine eigene Jugendspielsimulation, kein Ausbau-/Kostenmodell. Tests mit JS-DOM-Adapter, nicht auf echten Endgeräten: Initial ten prospects and next intake at month six; Unique plausible youth prospects; Recruitment and duplicate prevention; Rejection; academy separate from senior roster; Training focus; Academy UI; Intake UI; Detail UI; Exactly ten new prospects after six months; Monthly youth growth; signed players retained; Midseason save validation; Promotion preserves player identity and rating; reward once; Release academy player; Second six-month intake at end of season; No duplicate intake or birthday on season rollover; Season-two save validation; Separate careers; 38-round league clock; Existing career migration; Multi-career validation; Invalid duplicate academy ID rejected.


## Build 0.5 – Ligawechsel

Neun Übergänge zwischen bestehenden Ligen, saisonale Simulation anderer Ligen, persistente Vereinsmitgliedschaft und neuer Spielplan nach Auf-/Abstieg. Play-offs simuliert, österreichische Reservevereine nicht aufstiegsberechtigt, Lizenzvergabe vereinfacht; keine Wechsel zu fehlenden Spielklassen. Tests: second league; promotion; real schedule and membership change; save validation; relegation; relegated league membership.


## Build 0.5.1 – Pokalwelt

Elf nationale Pokale, EFL Cup, UEFA Champions League/Europa League/Conference League (36 Teams, 8/8/6 Ligaphasenspiele, Play-offs, K.-o.-Hin-/Rückspiele und Finale), Libertadores/Sudamericana (32 Teams, Gruppenphase und K.-o.), CONCACAF Champions Cup sowie ab Folgesaison nationale Supercups, UEFA Super Cup, Recopa, FIFA Intercontinental Cup und vierjährliche FIFA Club World Cup. Termine orientieren sich an Ligafortschritt; Auslosung, Qualifikationskontingente, nationale Teilnehmerfelder, globale Champions und einige Spezialformate vereinfacht, keine exakten offiziellen Teilnehmer/Termine, kein vollständiger Nationalmannschaftsmodus. Extra internationale Gegner aus Startelf 1 und zusätzliche südamerikanische Vereine, nicht als Liga auswählbar. Externe Trophäenbilder aus Startelf 1 mit ursprünglicher Wikimedia-Quellen- und Lizenzangabe; einzelne fehlende Liga-Trophäen haben neutralen Ersatz. Keine neuen Marken-/Bildrechte garantiert. Tests: all eleven domestic cups; 36-team UEFA fields; no overlapping UEFA participants; 32-team South American fields; ucl balanced unique fixtures; uel balanced unique fixtures; uecl balanced unique fixtures; competition trophy and table UI; complete season with playable cups and isolated league results; all tournaments finish; season archive; save validation; next season qualifiers and supercups; next-season save validation.

## Build 0.6 – Spielerporträts und Akademieausbau

- Importierte Spieler verwenden ihre hinterlegte Foto-Adresse. SoFIFA-Adressen werden bei numerischer Spieler-ID auf Übereinstimmung geprüft. Beim FC-26-Import kann eine fehlende Adresse aus der Spieler-ID und der mitgelieferten Ausgabe abgeleitet werden. Scheitert der Abruf bei SoFIFA, versucht die App das FC-26-Porträt derselben Spieler-ID bei FUTBIN. Für nicht verfügbare Bilder bleibt eine Silhouette sichtbar.
- Simulierte und Jugendspieler erhalten ein individuelles Porträt. Der Browser kombiniert generierte Fotovorlagen mit Merkmalen, die von der dauerhaften Spieler-ID abhängen. Die vergrößerte Ansicht rendert mit 768 × 768 Pixeln. Startelf 2 lädt die Vorlagen über den lokalen HTTP-Server oder die veröffentlichte HTTPS-Adresse. Die installierte PWA hält die Vorlagen offline bereit.
- Unter **Jugendakademie → Ausbau** gibt es jeweils vier Stufen für Scouting und Trainingsanlage. Käufe werden aus dem Vereinsbudget bezahlt. Scouting wirkt auf die nächste halbjährliche Sichtung, die Trainingsanlage ab dem nächsten Spielmonat. Bestehende Karrieren starten auf Stufe 0.

## Build 0.7 – Teamstärke und Simulation

- Die Teamstärke ergibt sich aus der positionsgerechten besten Elf der verfügbaren Formationen. Ohne vollständigen Importkader erhalten KI-Vereine eine reproduzierbare Schätzung aus einem simulierten Kader. Für ältere Karrieren ohne ihr ursprüngliches Datenpaket gelten die gespeicherten Importwerte.
- Die Spielsimulation nutzt die tatsächlich gewählte Elf, ihre Positionen, Fitness und taktischen Einstellungen. Liga, Pokal, Sofortsimulation und KI-Spiele verwenden dasselbe Modell für Torerwartungen. Große Stärkeunterschiede erhöhen die Chance auf einen klaren Sieg, Überraschungen bleiben möglich.
